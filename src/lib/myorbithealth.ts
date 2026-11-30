// Provider-neutral contract; no network calls or credentials. Demo only.
export type IntegrationStatus = {mode:'demo';connected:false};
export function integrationStatus(): IntegrationStatus {return {mode:'demo',connected:false};}
export type CareStatus = 'not_started' | 'awaiting_clinician' | 'review_complete' | 'closed';
export type CareSummary = Readonly<{status:CareStatus; updatedAt:string|null}>;
// Implement only in a server-side adapter after provider documentation and security review.
// Subject identity must come from a verified server session, never a browser-supplied patient ID.
export interface AuthorizedCareReader { readOwnCareSummary(): Promise<CareSummary> }
export const demoCareSummary: CareSummary = Object.freeze({status:'not_started',updatedAt:null});
