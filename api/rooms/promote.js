const { admin, db, handler, hostedRoom, requireString } = require('../_lib/backend');

module.exports = (req, res) => handler(req, res, async ({ uid, body }) => {
  const roomId = requireString(body.roomId, 'roomId', 120);
  const participantUid = requireString(body.participantUid, 'participantUid', 120);
  const { roomRef, room } = await hostedRoom(roomId, uid);
  if ((room.activeSpeakers || []).length >= (room.maxSpeakers || 8)) {
    const error = new Error('Speaker seats are full.');
    error.status = 429;
    throw error;
  }
  await db().runTransaction(async (tx) => {
    tx.update(roomRef, {
      activeSpeakers: admin.firestore.FieldValue.arrayUnion(participantUid),
      raisedHands: admin.firestore.FieldValue.arrayRemove(participantUid),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    tx.set(db().collection('roomParticipants').doc(roomId).collection('items').doc(participantUid), {
      role: 'speaker',
      muted: true,
      promotedAt: admin.firestore.FieldValue.serverTimestamp(),
      lastActiveAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
  });
  return { ok: true };
});
