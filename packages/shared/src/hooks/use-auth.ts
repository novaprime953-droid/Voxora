export function useAuth() {
  return {
    user: null,
    loading: false,
    isAdmin: false,
    hasRole: (role: string) => false,
  };
}
