export function getExtractAssetPath(relativePath: string) {
  const cleaned = relativePath.replace(/^\/+/, '');
  return `/api/assets/${cleaned}`;
}
