export function useSocket() {
  return {
    connected: false,
    emit: (_event: string, _payload: unknown) => {},
    on: (_event: string, _handler: (...args: unknown[]) => void) => {},
  };
}
