import fetch from 'node-fetch';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_ROLE = process.env.SUPABASE_SECRET_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE) {
  console.warn('Supabase admin not fully configured: check SUPABASE_URL and SUPABASE_SECRET_KEY');
}

export async function getUserById(userId: string) {
  const url = `${SUPABASE_URL}/auth/v1/admin/users/${userId}`;
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${SERVICE_ROLE}`,
      apikey: SERVICE_ROLE,
    },
  });
  if (!res.ok) throw new Error(`Failed fetching user ${userId}: ${res.status}`);
  return res.json();
}

export async function listUsers(page = 1, perPage = 100) {
  const url = `${SUPABASE_URL}/auth/v1/admin/users?per_page=${perPage}&page=${page}`;
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${SERVICE_ROLE}`,
      apikey: SERVICE_ROLE,
    },
  });
  if (!res.ok) throw new Error(`Failed listing users: ${res.status}`);
  return res.json();
}

export async function banUser(userId: string) {
  const url = `${SUPABASE_URL}/auth/v1/admin/users/${userId}`;
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${SERVICE_ROLE}`,
      apikey: SERVICE_ROLE,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      app_metadata: { banned: true },
    }),
  });
  if (!res.ok) throw new Error(`Failed banning user ${userId}: ${res.status}`);
  return res.json();
}

// Add other admin helpers as needed (reset password, set custom claims, etc.)
