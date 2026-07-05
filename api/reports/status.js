const { admin, db, handler, requireAdmin, requireString } = require('../_lib/backend');

module.exports = (req, res) => handler(req, res, async ({ uid, decoded, body }) => {
  await requireAdmin(decoded);
  const reportId = requireString(body.reportId, 'reportId', 120);
  const status = requireString(body.status, 'status', 40);
  if (!['open', 'reviewing', 'resolved', 'dismissed'].includes(status)) {
    const error = new Error('Invalid report status.');
    error.status = 400;
    throw error;
  }
  await db().collection('reports').doc(reportId).update({
    status,
    reviewedBy: uid,
    reviewedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  return { ok: true };
});
