const { admin, db, handler } = require('../_lib/backend');

module.exports = (req, res) => handler(req, res, async ({ uid, body }) => {
  const text = String(body.text || '').slice(0, 2000);
  const lower = text.toLowerCase();
  const blocked = ['hate', 'terror', 'scam', 'abuse'].some((word) => lower.includes(word));
  await db().collection('moderationChecks').add({
    uid,
    blocked,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  return {
    allowed: !blocked,
    reason: blocked ? 'Potential unsafe content detected.' : 'Allowed',
  };
});
