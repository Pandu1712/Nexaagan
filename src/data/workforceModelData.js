// NEXAAGEN Core Business Model Data:
// Talent Sourcing -> Skill Development & Training -> Certified Workforce Deployment

export const workforcePillars = [
  {
    id: 'talent-sourcing',
    step: '01',
    tag: 'Our Institution Network',
    title: 'Targeted Talent Sourcing',
    summary:
      'Identifying eligible candidates across Our Institution Network (nursing, pharmacy, hospitality, ITI, and technical institutes) and recruiting with full candidate consent.',
    highlights: [
      'Our Institution Network sourcing model',
      'Consent-based recruitment & credential checks',
      'Aptitude & role-fit screening',
    ],
  },
  {
    id: 'skill-development',
    step: '02',
    tag: 'Basic-to-Advanced Curriculum',
    title: 'Structured Skill Development',
    summary:
      'Bridging academic foundations and live enterprise expectations with hands-on technical, safety, and behavioural training modules.',
    highlights: [
      'Domain-specific practical labs & equipment drills',
      'QHSE, infection-control & cGMP protocols',
      'Workplace etiquette & client communication',
    ],
  },
  {
    id: 'certified-training',
    step: '03',
    tag: 'Site-Readiness Certification',
    title: 'Assessment & Certification',
    summary:
      'Every candidate passes practical evaluations and safety inductions before receiving deployment clearance for client premises.',
    highlights: [
      'Role-based competency sign-off',
      'Sector compliance & SOP orientation',
      'Uniformed & badge-verified readiness',
    ],
  },
  {
    id: 'workforce-deployment',
    step: '04',
    tag: 'Managed On-Site Supply',
    title: 'End-to-End Workforce Deployment',
    summary:
      'Deploying shift-ready teams against client Purchase Orders (POs) with full PF/ESIC compliance, supervision, and backup coverage.',
    highlights: [
      'PO-aligned mobilization & shift scheduling',
      '100% PF, ESIC & statutory labour compliance',
      'Dedicated supervision & standby replacements',
    ],
  },
];

export const engagementFlowSteps = [
  { step: '01', title: 'Share Requirement', detail: 'Client shares roles, headcount, shifts, and site location.' },
  { step: '02', title: 'Commercial Quote & SLA', detail: 'NEXAAGEN issues transparent pricing, SLAs, and compliance scope.' },
  { step: '03', title: 'PO Release', detail: 'Client releases a formal Purchase Order (PO) / Work Order.' },
  { step: '04', title: 'Sourcing & Training', detail: 'Institute sourcing and basic-to-advanced site readiness training.' },
  { step: '05', title: 'On-Site Deployment', detail: 'Verified teams deployed with supervision and monthly GST billing.' },
];

export default {
  workforcePillars,
  engagementFlowSteps,
};
