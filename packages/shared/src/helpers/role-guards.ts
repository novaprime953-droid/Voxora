export const roleHierarchy = [
  'owner',
  'manager',
  'super admin',
  'admin',
  'bd',
  'agency',
  'host',
  'coins seller',
  'user',
];

export function canAccess(role: string, required: string) {
  return roleHierarchy.indexOf(role.toLowerCase()) <= roleHierarchy.indexOf(required.toLowerCase());
}
