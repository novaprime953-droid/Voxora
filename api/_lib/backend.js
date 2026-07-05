const admin = require('firebase-admin');
const { AccessToken } = require('livekit-server-sdk');

function parseServiceAccount() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_BASE64) {
    return JSON.parse(
      Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64, 'base64').toString('utf8'),
    );
  }
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  }
  return undefined;
}

function app() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const serviceAccount = parseServiceAccount();
  if (serviceAccount) {
    return admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: serviceAccount.project_id || process.env.FIREBASE_PROJECT_ID,
    });
  }

  return admin.initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID,
  });
}

const db = () => app().firestore();
const auth = () => app().auth();

function send(res, status, body) {
  res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  return res.status(status).json(body);
}

async function requireUser(req) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) {
    const error = new Error('Login required.');
    error.status = 401;
    throw error;
  }
  return auth().verifyIdToken(token);
}

async function requireAdmin(decoded) {
  if (decoded.admin === true) {
    return;
  }
  const snap = await db().collection('users').doc(decoded.uid).get();
  if (snap.data()?.role === 'admin') {
    return;
  }
  const error = new Error('Admin access required.');
  error.status = 403;
  throw error;
}

function requireString(value, field, maxLength = 160) {
  const text = String(value || '').trim();
  if (!text) {
    const error = new Error(`${field} is required.`);
    error.status = 400;
    throw error;
  }
  return text.slice(0, maxLength);
}

async function hostedRoom(roomId, uid) {
  const roomRef = db().collection('rooms').doc(roomId);
  const snap = await roomRef.get();
  if (!snap.exists) {
    const error = new Error('Room not found.');
    error.status = 404;
    throw error;
  }
  const room = snap.data();
  if (room.hostId !== uid) {
    const error = new Error('Only the host can perform this action.');
    error.status = 403;
    throw error;
  }
  if (room.endedAt) {
    const error = new Error('Room has already ended.');
    error.status = 409;
    throw error;
  }
  return { roomRef, room };
}

async function handler(req, res, action) {
  if (req.method === 'OPTIONS') {
    return send(res, 204, {});
  }
  if (req.method !== 'POST') {
    return send(res, 405, { error: 'Method not allowed.' });
  }
  try {
    const decoded = await requireUser(req);
    const body = req.body || {};
    const result = await action({ uid: decoded.uid, decoded, body });
    return send(res, 200, result || { ok: true });
  } catch (error) {
    return send(res, error.status || 500, {
      error: error.message || 'Unexpected backend error.',
    });
  }
}

function livekitToken({ identity, roomName, canPublish }) {
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  const wsUrl = process.env.LIVEKIT_URL || process.env.LIVEKIT_HOST;
  if (!apiKey || !apiSecret || !wsUrl) {
    const error = new Error('LiveKit environment variables are missing.');
    error.status = 412;
    throw error;
  }
  const token = new AccessToken(apiKey, apiSecret, {
    identity,
    ttl: '1h',
  });
  token.addGrant({
    room: roomName,
    roomJoin: true,
    canPublish,
    canSubscribe: true,
    canPublishData: true,
  });
  return { token: token.toJwt(), wsUrl };
}

module.exports = {
  admin,
  db,
  handler,
  hostedRoom,
  livekitToken,
  requireAdmin,
  requireString,
};
