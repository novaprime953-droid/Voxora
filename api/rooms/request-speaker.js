const { admin, db, handler, requireString } = require('../_lib/backend');

module.exports = (req, res) => handler(req, res, async ({ uid, body }) => {
  const roomId = requireString(body.roomId, 'roomId', 120);
  await db().collection('rooms').doc(roomId).update({
    raisedHands: admin.firestore.FieldValue.arrayUnion(uid),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  await db()
    .collection('roomParticipants')
    .doc(roomId)
    .collection('items')
    .doc(uid)
    .set({
      uid,
      role: 'audience',
      requestedToSpeakAt: admin.firestore.FieldValue.serverTimestamp(),
      lastActiveAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
  return { ok: true };
});
