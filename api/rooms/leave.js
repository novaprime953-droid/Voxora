const { admin, db, handler, requireString } = require('../_lib/backend');

module.exports = (req, res) => handler(req, res, async ({ uid, body }) => {
  const roomId = requireString(body.roomId, 'roomId', 120);
  await db().runTransaction(async (tx) => {
    const roomRef = db().collection('rooms').doc(roomId);
    const participantRef = db()
      .collection('roomParticipants')
      .doc(roomId)
      .collection('items')
      .doc(uid);
    const participantSnap = await tx.get(participantRef);
    if (participantSnap.exists && !participantSnap.data().leftAt) {
      tx.update(roomRef, {
        activeSpeakers: admin.firestore.FieldValue.arrayRemove(uid),
        raisedHands: admin.firestore.FieldValue.arrayRemove(uid),
        listenerCount: admin.firestore.FieldValue.increment(-1),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }
    tx.set(participantRef, {
      muted: true,
      leftAt: admin.firestore.FieldValue.serverTimestamp(),
      lastActiveAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
  });
  return { ok: true };
});
