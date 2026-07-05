export async function getAgoraToken(channelName: string, uid: string | number) {
  const response = await fetch('/api/voice/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ channelName, uid }),
  });
  if (!response.ok) {
    throw new Error('Failed to fetch Agora token');
  }
  return response.json();
}
