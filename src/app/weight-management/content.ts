export const treatments = {
  semaglutide: {
    name: 'Semaglutide',
    brand: 'Wegovy',
    description: 'Semaglutide activates the GLP-1 receptor, which helps regulate appetite and food intake.',
    approval: 'The FDA has approved Wegovy for long-term weight management in eligible people.',
    label: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=215256',
  },
  tirzepatide: {
    name: 'Tirzepatide',
    brand: 'Zepbound',
    description: 'Tirzepatide activates two receptors, GIP and GLP-1, involved in regulating appetite and food intake.',
    approval: 'The FDA has approved Zepbound for long-term weight management in eligible adults.',
    label: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=217806',
  },
};

export type TreatmentSlug = keyof typeof treatments;

export const commonEffects = 'Common side effects include nausea, vomiting, diarrhea, constipation and abdominal pain.';
export const seriousRisks = 'Serious risks include pancreatitis and gallbladder problems. The FDA labels carry a boxed warning about a potential risk of thyroid tumors. These medicines are contraindicated in people with a personal or family history of medullary thyroid carcinoma or with multiple endocrine neoplasia type 2.';
export const compounding = 'FDA approval applies to specific drug products. Compounded formulations do not have FDA approval. The FDA does not review them for safety, effectiveness or quality before marketing.';
export const compoundingSource = 'https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss';
export const careStatus = 'This is an educational preview. The clinical workflow, health assessments and consultations are currently unavailable.';
