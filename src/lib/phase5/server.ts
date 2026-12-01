// Import only from server routes. No network transport or credential access.
import { demoSnapshot, type Scenario } from './fixtures';
export function readDemo(status: Scenario, mode: string | undefined) {
  if (process.env.NODE_ENV !== 'development' || mode !== 'demo') return null;
  return demoSnapshot(status);
}
// Future adapter must derive identity from a verified server session.
// Do not accept patient identifiers from the browser as authorization.
export interface AuthorizedProviderAdapter {
  readOwnCareSummary(): Promise<unknown>;
}
