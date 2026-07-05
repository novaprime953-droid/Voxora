const { admin, db, handler, requireString } = require('../_lib/backend');

module.exports = (req, res) => handler(req, res, async ({ uid, body }) => {
  const roomId = requireString(body.roomId, 'roomId', 120);
  await db().collection('rooms').doc(roomId).update({
    raisedHands: admin.firestore.FieldValue.arrayRemove(uid),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  return { ok: true };
});
