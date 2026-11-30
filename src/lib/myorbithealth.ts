// Server-side integration contract only. No provider endpoints or credentials are assumed.
export type IntegrationStatus = { mode: 'demo'; connected: false };
export function integrationStatus(): IntegrationStatus { return {mode:'demo',connected:false}; }
// Future implementation must use documented provider authentication, authorization,
// verified clinical decisions and approved privacy/security controls. Never expose secrets to clients.
