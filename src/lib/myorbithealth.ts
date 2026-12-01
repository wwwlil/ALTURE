// A public intake link can be enabled independently of any clinical data adapter.
export type IntegrationStatus =
  | { mode: "demo"; connected: false }
  | { mode: "live"; connected: true; intakeUrl: string };

export function integrationStatus(): IntegrationStatus {
  const intakeUrl = process.env.ALTURE_VERIFIED_PATIENT_INTAKE_URL;
  if (process.env.ALTURE_INTEGRATION_MODE === "live" && intakeUrl) {
    try {
      const url = new URL(intakeUrl);
      if (url.protocol === "https:" && !url.username && !url.password) {
        return { mode: "live", connected: true, intakeUrl: url.href };
      }
    } catch {
      // An unusable URL leaves public access informational.
    }
  }
  return { mode: "demo", connected: false };
}

export type CareStatus = 'not_started' | 'awaiting_clinician' | 'review_complete' | 'closed';
export type CareSummary = Readonly<{status:CareStatus; updatedAt:string|null}>;
// Implement only in a server-side adapter after provider documentation and security review.
// Subject identity must come from a verified server session, never a browser-supplied patient ID.
export interface AuthorizedCareReader { readOwnCareSummary(): Promise<CareSummary> }
export const demoCareSummary: CareSummary = Object.freeze({status:'not_started',updatedAt:null});
