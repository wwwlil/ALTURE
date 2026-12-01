export const treatments = {
  semaglutide: {
    name: 'Semaglutide',
    form: 'Injection',
    image: '/images/alture-vial-concept.jpg',
    imageAlt: 'Clear concept vial beside an unbranded ivory carton',
    brand: 'Wegovy',
    description: 'Semaglutide activates the GLP-1 receptor, which helps regulate appetite and food intake.',
    approval: 'The FDA has approved Wegovy injection for long-term weight management in eligible people.',
    label: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=215256',
  },
  tirzepatide: {
    name: 'Tirzepatide',
    form: 'Injection',
    image: '/images/alture-glass-study.jpg',
    imageAlt: 'Smoked glass concept vial beside an unbranded carton',
    brand: 'Zepbound',
    description: 'Tirzepatide activates two receptors, GIP and GLP-1, involved in regulating appetite and food intake.',
    approval: 'The FDA has approved Zepbound for long-term weight management in eligible adults.',
    label: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=217806',
  },
  'semaglutide-tablets': {
    name: 'Semaglutide tablets',
    form: 'Oral tablet',
    image: '/images/alture-tablet-concept.jpg',
    imageAlt: 'Unbranded carton and silver blister pack with example tablets',
    brand: 'Wegovy tablets',
    description: 'Oral semaglutide activates the GLP-1 receptor, which helps regulate appetite and food intake.',
    approval: 'The FDA has approved Wegovy tablets, alongside a reduced-calorie diet and increased physical activity, for long-term weight management in adults with obesity or with overweight and at least one weight-related condition.',
    label: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=218316',
  },
};

export type TreatmentSlug = keyof typeof treatments;

export const commonEffects = 'Common side effects include nausea, vomiting, diarrhea, constipation and abdominal pain.';
export const seriousRisks = 'Serious risks include pancreatitis and gallbladder problems. The FDA labels carry a boxed warning about a potential risk of thyroid tumors. These medicines are contraindicated in people with a personal or family history of medullary thyroid carcinoma or with multiple endocrine neoplasia type 2.';
export const compounding = 'FDA approval applies to specific drug products. Compounded formulations do not have FDA approval. The FDA does not review them for safety, effectiveness or quality before marketing.';
export const compoundingSource = 'https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss';
export const careStatus = 'This is an educational preview. The clinical workflow, health assessments and consultations are currently unavailable.';
