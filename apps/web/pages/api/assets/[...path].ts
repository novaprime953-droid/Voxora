import { NextApiRequest, NextApiResponse } from 'next';
import path from 'path';
import fs from 'fs';

const root = path.join(process.cwd(), '../../extracted');

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { path: filePath } = req.query;
  if (!filePath || Array.isArray(filePath)) {
    return res.status(400).json({ error: 'Missing asset path.' });
  }

  const normalized = path.normalize(filePath).replace(/^\.\./g, '');
  const fullPath = path.join(root, normalized);
  if (!fullPath.startsWith(root) || !fs.existsSync(fullPath)) {
    return res.status(404).json({ error: 'Asset not found.' });
  }

  const stream = fs.createReadStream(fullPath);
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  return stream.pipe(res);
}
