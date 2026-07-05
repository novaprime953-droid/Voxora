const { admin, db, handler, requireString } = require('../_lib/backend');

module.exports = (req, res) => handler(req, res, async ({ uid, body }) => {
  const roomId = requireString(body.roomId, 'roomId', 120);
  const recipientUid = requireString(body.recipientUid, 'recipientUid', 120);
  const giftId = requireString(body.giftId, 'giftId', 80);
  const quantity = Math.max(1, Math.min(Number(body.quantity || 1), 99));
  const catalog = {
    spark: { name: 'Neon Spark', price: 10, xp: 2 },
    comet: { name: 'Crystal Comet', price: 50, xp: 12 },
    crown: { name: 'Voxora Crown', price: 250, xp: 70 },
    aurora: { name: 'Aurora Gate', price: 1000, xp: 320 },
  };
  const gift = catalog[giftId];
  if (!gift) {
    const error = new Error('Unknown gift.');
    error.status = 400;
    throw error;
  }

  const total = gift.price * quantity;
  const senderRef = db().collection('users').doc(uid);
  const recipientRef = db().collection('users').doc(recipientUid);
  const giftRef = db().collection('roomGifts').doc();

  await db().runTransaction(async (tx) => {
    const roomSnap = await tx.get(db().collection('rooms').doc(roomId));
    if (!roomSnap.exists || roomSnap.data().endedAt) {
      const error = new Error('Room is not live.');
      error.status = 409;
      throw error;
    }
    const senderSnap = await tx.get(senderRef);
    const balance = Number(senderSnap.data()?.coinBalance || 0);
    if (balance < total) {
      const error = new Error('Insufficient coin balance.');
      error.status = 409;
      throw error;
    }
    tx.update(senderRef, {
      coinBalance: admin.firestore.FieldValue.increment(-total),
      xp: admin.firestore.FieldValue.increment(gift.xp),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    tx.set(recipientRef, {
      coinBalance: admin.firestore.FieldValue.increment(total),
      xp: admin.firestore.FieldValue.increment(gift.xp),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
    tx.create(giftRef, {
      id: giftRef.id,
      roomId,
      senderUid: uid,
      recipientUid,
      giftId,
      giftName: gift.name,
      quantity,
      total,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    tx.create(db().collection('walletTransactions').doc(), {
      uid,
      type: 'gift_sent',
      amount: -total,
      roomId,
      giftId,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    tx.create(db().collection('walletTransactions').doc(), {
      uid: recipientUid,
      type: 'gift_received',
      amount: total,
      roomId,
      giftId,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    tx.create(db().collection('notifications').doc(recipientUid).collection('items').doc(), {
      type: 'gift',
      title: 'Gift received',
      body: `You received ${quantity} ${gift.name} gift${quantity > 1 ? 's' : ''}.`,
      deepLink: `voxora://rooms/${roomId}`,
      read: false,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  });

  return { ok: true, total };
});
