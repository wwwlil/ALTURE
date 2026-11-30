export const scenarios = ['not_started','awaiting_clinician','review_complete','closed'] as const;
export type Scenario = typeof scenarios[number];
export function isScenario(value: unknown): value is Scenario {
  return typeof value === 'string' && scenarios.some(s => s === value);
}
export function demoSnapshot(status: Scenario) {
  return { mode: 'demo' as const, connected: false as const, fictional: true as const,
    status, updatedAt: null, clinicalDecision: null, purchasingEnabled: false as const };
}
