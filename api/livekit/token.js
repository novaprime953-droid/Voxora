const { admin, db, handler, livekitToken, requireString } = require('../_lib/backend');

module.exports = (req, res) => handler(req, res, async ({ uid, body }) => {
  const roomId = requireString(body.roomId, 'roomId', 120);
  const roomRef = db().collection('rooms').doc(roomId);
  const roomSnap = await roomRef.get();
  if (!roomSnap.exists) {
    const error = new Error('Room not found.');
    error.status = 404;
    throw error;
  }

  const room = roomSnap.data();
  if (room.endedAt) {
    const error = new Error('Room has ended.');
    error.status = 409;
    throw error;
  }

  if (room.type === 'private' && room.hostId !== uid) {
    const participant = await db()
      .collection('roomParticipants')
      .doc(roomId)
      .collection('items')
      .doc(uid)
      .get();
    if (!participant.exists) {
      const error = new Error('Invite required.');
      error.status = 403;
      throw error;
    }
  }

  const canPublish = room.hostId === uid || (room.activeSpeakers || []).includes(uid);
  const tokenResult = livekitToken({
    identity: uid,
    roomName: room.livekitRoomName,
    canPublish,
  });

  await db().runTransaction(async (tx) => {
    const participantRef = db()
      .collection('roomParticipants')
      .doc(roomId)
      .collection('items')
      .doc(uid);
    const participantSnap = await tx.get(participantRef);
    tx.set(participantRef, {
      uid,
      role: canPublish ? (room.hostId === uid ? 'host' : 'speaker') : 'audience',
      muted: !canPublish,
      joinedAt: participantSnap.exists
        ? participantSnap.data().joinedAt || admin.firestore.FieldValue.serverTimestamp()
        : admin.firestore.FieldValue.serverTimestamp(),
      leftAt: admin.firestore.FieldValue.delete(),
      lastActiveAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
    if (!participantSnap.exists || participantSnap.data().leftAt) {
      tx.update(roomRef, {
        listenerCount: admin.firestore.FieldValue.increment(1),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }
  });

  return {
    token: await tokenResult.token,
    wsUrl: tokenResult.wsUrl,
    role: canPublish ? 'speaker' : 'audience',
  };
});
