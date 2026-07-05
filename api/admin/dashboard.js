const { db, handler, requireAdmin } = require('../_lib/backend');

async function count(collectionPath) {
  const snapshot = await db().collection(collectionPath).count().get();
  return snapshot.data().count;
}

module.exports = (req, res) => handler(req, res, async ({ decoded }) => {
  await requireAdmin(decoded);
  const [
    totalUsers,
    totalRooms,
    totalReports,
    openReports,
    recentRooms,
    recentReports,
    recentGifts,
  ] = await Promise.all([
    count('users'),
    count('rooms'),
    count('reports'),
    db().collection('reports').where('status', '==', 'open').count().get(),
    db().collection('rooms').orderBy('createdAt', 'desc').limit(8).get(),
    db().collection('reports').orderBy('createdAt', 'desc').limit(8).get(),
    db().collection('roomGifts').orderBy('createdAt', 'desc').limit(8).get(),
  ]);

  return {
    metrics: {
      totalUsers,
      totalRooms,
      totalReports,
      openReports: openReports.data().count,
    },
    rooms: recentRooms.docs.map((doc) => ({
      id: doc.id,
      title: doc.data().title || 'Untitled',
      hostId: doc.data().hostId || '',
      topic: doc.data().topic || 'Social',
      listenerCount: doc.data().listenerCount || 0,
      endedAt: doc.data().endedAt?.toMillis?.() || null,
    })),
    reports: recentReports.docs.map((doc) => ({
      id: doc.id,
      targetType: doc.data().targetType || 'unknown',
      reason: doc.data().reason || '',
      status: doc.data().status || 'open',
      reporterUid: doc.data().reporterUid || '',
    })),
    gifts: recentGifts.docs.map((doc) => ({
      id: doc.id,
      roomId: doc.data().roomId || '',
      giftName: doc.data().giftName || 'Gift',
      total: doc.data().total || 0,
      quantity: doc.data().quantity || 1,
    })),
  };
});
