import { supabase } from './supabase';

export async function createRoomApi(input: any) {
  const { data: { session } } = await supabase.auth.getSession();
  const response = await fetch('/api/rooms', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
    },
    body: JSON.stringify(input),
  });
  return response.json();
}

export async function joinRoomApi(roomId: string, userId: string) {
  const response = await fetch(`/api/rooms/${roomId}/join`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId }),
  });
  return response.json();
}

export async function requestSeatApi(roomId: string, userId: string, seatId: string) {
  const response = await fetch(`/api/rooms/${roomId}/seats/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, seatId }),
  });
  return response.json();
}

export async function sendRoomMessageApi(roomId: string, userId: string, content: string) {
  const response = await fetch(`/api/rooms/${roomId}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, content }),
  });
  return response.json();
}
