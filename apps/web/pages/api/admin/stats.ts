import type { NextApiRequest, NextApiResponse } from 'next';
import { adminStats } from '../../../lib/mock-admin-data';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  return res.status(200).json({ stats: adminStats });
}
