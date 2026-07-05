import { Router } from 'express';
import crypto from 'crypto';

const router = Router();

router.post('/token', async (req, res) => {
  try {
    const appId = process.env.AGORA_APP_ID;
    const appCertificate = process.env.AGORA_APP_CERTIFICATE;
    const channelName = req.body.channelName || req.body.roomId || 'voxora-room';
    const uid = String(req.body.uid || 0);
    const role = Number(req.body.role || 1);
    const privilegeExpireTs = Math.floor(Date.now() / 1000) + 3600;

    if (!appId || !appCertificate) {
      res.status(500).json({ error: 'Agora credentials not configured' });
      return;
    }

    const payload = {
      appid: appId,
      channel: channelName,
      uid,
      role,
      ts: Math.floor(Date.now() / 1000),
      salt: crypto.randomBytes(4).readUInt32BE(0),
      exp: privilegeExpireTs,
    };

    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const signature = crypto
      .createHmac('sha256', appCertificate)
      .update(`${header}.${body}`)
      .digest('hex');

    const token = `${header}.${body}.${signature}`;
    res.json({ ok: true, token, appId, channelName, uid, expiresAt: privilegeExpireTs });
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to generate Agora token' });
  }
});

export default router;
