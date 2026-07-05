const { admin, handler, hostedRoom, requireString } = require('../_lib/backend');

module.exports = (req, res) => handler(req, res, async ({ uid, body }) => {
  const roomId = requireString(body.roomId, 'roomId', 120);
  const { roomRef } = await hostedRoom(roomId, uid);
  await roomRef.update({
    endedAt: admin.firestore.FieldValue.serverTimestamp(),
    activeSpeakers: [],
    raisedHands: [],
    listenerCount: 0,
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  return { ok: true };
});
