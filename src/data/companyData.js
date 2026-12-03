export const NAV_LINKS = [
  { label: 'Home', href: '#home', page: 'home' },
  { label: 'Services', href: '/services', page: 'services' },
  { label: 'About', href: '/about', page: 'about' },
  { label: 'Contact', href: '#contact', page: 'home' },
];

export const HERO_HIGHLIGHTS = [
  {
    title: 'HR',
    subtitle: 'Setup & Compliance',
    icon: 'Users',
  },
  {
    title: 'IT',
    subtitle: 'Total Solutions',
    icon: 'Monitor',
  },
  {
    title: 'Insurance',
    subtitle: 'All Types',
    icon: 'ShieldCheck',
  },
];

export const SERVICES = [
  {
    id: 'hr-setup',
    category: 'HR Advisory',
    filterGroup: 'HR & People',
    title: 'HR Department Set-up',
    description:
      'Build a structured HR function from the ground up including policies, processes, and systems tailored to your organization.',
    extendedSummary:
      'Whether you are scaling from 15 to 200+ employees or formalizing family-run operations, we establish clear HR governance, documented SOPs, and people systems that reduce friction and improve retention.',
    outcome: 'Structured People Ops in 3–4 Weeks',
    icon: 'UsersRound',
    idealFor: ['Growing SMEs', 'New Plants & Offices', 'Founder-led Teams'],
    details: [
      'Employee handbooks, HR SOPs, offer letters, and structured onboarding playbooks',
      'Attendance, leave, shift scheduling, and payroll-ready policy frameworks',
      'Organization structuring, KRA/KPI definitions, and appraisal templates',
      'Exit management checklists and disciplinary documentation standards',
    ],
  },
  {
    id: 'hr-compliance',
    category: 'Legal & Filings',
    filterGroup: 'HR & People',
    title: 'HR Statutory Compliance',
    description:
      'Stay compliant with labour laws, PF, ESI, and statutory filings so you can focus on running the business.',
    extendedSummary:
      'Eliminate missed deadlines, penalty notices, and inspection stress. Our compliance specialists handle end-to-end monthly returns, statutory registers, and regulatory advisory across Gujarat.',
    outcome: '100% On-Time Filings & Audit Readiness',
    icon: 'ShieldCheck',
    idealFor: ['Manufacturing Units', 'Corporate Offices', 'Multi-site Teams'],
    details: [
      'EPF, ESIC, Professional Tax (PT), and Labour Welfare Fund (LWF) monthly filings',
      'CLRA contract labour compliance, wage registers, and bonus/gratuity tracking',
      'POSH policy implementation, Internal Committee guidance, and annual reports',
      'Timely regulatory updates and labour inspection documentation support',
    ],
  },
  {
    id: 'training',
    category: 'Capability',
    filterGroup: 'HR & People',
    title: 'Training & Development',
    description:
      'Skill-building programs and workshops to improve team performance and leadership capability.',
    extendedSummary:
      'Practical, interactive workshops tailored for shop-floor supervisors, office executives, and emerging managers—focused on measurable workplace habits rather than generic theory.',
    outcome: 'Higher Team Accountability & Retention',
    icon: 'GraduationCap',
    idealFor: ['Supervisors & Leads', 'Sales & Ops Teams', 'New Hires'],
    details: [
      'Role-specific skill development and workplace communication workshops',
      'First-time manager, delegation, and leadership coaching tracks',
      'Productivity, time management, and team alignment bootcamps',
      'Mandatory POSH awareness and workplace ethics training sessions',
    ],
  },
  {
    id: 'total-it',
    category: 'Infrastructure',
    filterGroup: 'IT & Security',
    title: 'Total IT Solution',
    description:
      'End-to-end IT support for infrastructure, security, networking, and digital tools for modern workplaces.',
    extendedSummary:
      'Reliable IT is the backbone of daily operations. From structured office cabling and firewall security to Microsoft 365, cloud backups, and proactive AMC support, we keep your teams running smoothly.',
    outcome: '99.9% Office Network & System Uptime',
    icon: 'Laptop',
    idealFor: ['Modern Offices', 'Hybrid Teams', 'Industrial Facilities'],
    details: [
      'Structured LAN/Wi-Fi networking, firewall setup, and VPN security',
      'Workstation procurement, server management, and automated cloud backups',
      'Business email (Microsoft 365 / Google Workspace) and endpoint antivirus',
      'Preventive AMC maintenance and responsive remote & on-site helpdesk',
    ],
  },
  {
    id: 'health-safety',
    category: 'EHS & Audits',
    filterGroup: 'Safety & Risk',
    title: 'Health & Safety',
    description:
      'Workplace safety frameworks, audits, and compliance support to protect your people and operations.',
    extendedSummary:
      'Protect your workforce and meet industrial safety standards with practical EHS audits, hazard mapping, emergency preparedness drills, and safety documentation.',
    outcome: 'Safer Workplaces & Zero-Incident Culture',
    icon: 'HeartPulse',
    idealFor: ['Factories & Warehouses', 'Engineering Units', 'Commercial Spaces'],
    details: [
      'Factory and workplace EHS risk assessments & periodic safety audits',
      'Fire safety readiness, evacuation mapping, and emergency mock drills',
      'PPE standards, machine guarding checks, and safety signage planning',
      'Safety committee setup, incident reporting, and corrective action logs',
    ],
  },
  {
    id: 'recruitment',
    category: 'Talent Hiring',
    filterGroup: 'HR & People',
    title: 'Recruitment Service',
    description:
      'Find the right talent for your roles with our focused hiring support across industries and skill levels.',
    extendedSummary:
      'Save leadership hours on screening mismatches. We partner closely with your hiring managers to source, pre-vet, and coordinate candidates who fit both skill requirements and company culture.',
    outcome: '2x Faster Shortlisting for Key Roles',
    icon: 'UserPlus',
    idealFor: ['Technical Roles', 'Admin & Accounts', 'Leadership Hiring'],
    details: [
      'Role profiling, targeted sourcing, and structured candidate pre-screening',
      'Technical, engineering, accounts, sales, and executive hiring across Gujarat',
      'Interview scheduling, feedback coordination, and salary negotiation support',
      'Reference checks and smooth offer-to-joining candidate follow-up',
    ],
  },
];

export const INSURANCE_BANNER = {
  id: 'insurance',
  category: 'Risk Protection',
  filterGroup: 'Insurance',
  title: 'All Types of Insurance',
  icon: 'ShieldCheck',
  description:
    'Life, health, general, and group insurance solutions offering guidance and coverage options for individuals and businesses.',
  extendedSummary:
    'Compare transparent policies without confusion. We advise business owners, families, and HR teams on selecting right-sized coverage and assist end-to-end when claims matter most.',
  outcome: 'Complete Financial & Asset Protection',
  idealFor: ['Employee Group Plans', 'Commercial Assets', 'Business Owners & Families'],
  details: [
    'Group Health (GMC) and Group Personal Accident (GPA) policies for employees',
    'Fire, burglary, marine/transit, plant & machinery, and liability insurance',
    'Term life, keyman insurance, and family floater health coverage advisory',
    'Policy renewal tracking, endorsement updates, and dedicated claims support',
  ],
};

export const ALL_SERVICES_LIST = [...SERVICES, INSURANCE_BANNER];

export const ENGAGEMENT_MODELS = [
  {
    id: 'setup-audit',
    badge: 'Project Based',
    title: 'One-Time Setup & Audit',
    description:
      'Ideal when launching a new facility, structuring HR from scratch, upgrading office IT, or conducting a safety & compliance gap review.',
    highlights: [
      'Fixed milestone scope & timeline',
      'Complete documentation & SOP handover',
      'Staff orientation & training included',
    ],
  },
  {
    id: 'retainer',
    badge: 'Most Popular',
    title: 'Monthly Retainer Partner',
    description:
      'Ongoing monthly support covering PF/ESIC filings, continuous recruitment, IT AMC helpdesk, and periodic workplace safety checks.',
    highlights: [
      'Dedicated Rajkot account advisor',
      'Monthly compliance & uptime reporting',
      'Priority on-site & remote support',
    ],
  },
  {
    id: 'integrated',
    badge: 'All-in-One',
    title: 'Complete Business Bundle',
    description:
      'Combine HR, Statutory Compliance, IT Solutions, Health & Safety, and Group Insurance under one coordinated team with one point of contact.',
    highlights: [
      'Single vendor & unified coordination',
      'Tailored bundle pricing for SMEs',
      'Quarterly executive leadership reviews',
    ],
  },
];

export const SERVICE_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Gap Audit',
    description:
      'We visit your office or plant in Rajkot (or meet online) to understand your team size, workflows, and compliance or IT gaps.',
  },
  {
    step: '02',
    title: 'Custom Action Roadmap',
    description:
      'You receive a clear scope, statutory or infrastructure checklist, and transparent pricing with zero hidden fees.',
  },
  {
    step: '03',
    title: 'Hands-On Execution',
    description:
      'Our specialists implement HR policies, filings, IT systems, recruitment pipelines, safety protocols, or insurance coverage.',
  },
  {
    step: '04',
    title: 'Ongoing Support & Reviews',
    description:
      'Continuous monthly filings, helpdesk care, claims assistance, and regular check-ins as your business grows.',
  },
];

export const SERVICE_FAQS = [
  {
    question: 'Can we choose just one service or combine multiple services together?',
    answer:
      'You can start with a single need—such as HR Statutory Compliance, Recruitment, or Total IT Solution—or bundle multiple services under one roof for seamless coordination and cost savings.',
  },
  {
    question: 'Do you provide on-site support for companies in and around Rajkot?',
    answer:
      'Yes. With two offices in Rajkot (150ft Ring Road and Mavdi), our team regularly conducts on-site HR setups, IT infrastructure visits, safety audits, and client reviews across Rajkot and Gujarat.',
  },
  {
    question: 'How quickly can you set up an HR department for a growing company?',
    answer:
      'A foundational HR Department Set-up—including core policies, employee handbook, attendance/leave rules, and statutory registration review—typically takes 3 to 4 weeks depending on team size.',
  },
  {
    question: 'What is included in your Total IT Solution?',
    answer:
      'We cover office networking and Wi-Fi, firewall and endpoint security, Microsoft 365/business email, automated backups, hardware/software procurement, and ongoing AMC helpdesk support.',
  },
  {
    question: 'Do you assist with insurance claims as well as new policy selection?',
    answer:
      'Yes. Beyond comparing life, health, general, and group insurance plans, we support policy renewals, employee additions/deletions, and step-by-step claim documentation.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  { value: '7+', label: 'Core Practice Areas' },
  { value: '2', label: 'Offices in Rajkot' },
  { value: '100%', label: 'Compliance Commitment' },
  { value: '1', label: 'Unified Partner Team' },
];

export const MISSION_VISION = [
  {
    id: 'mission',
    title: 'Our Mission',
    description:
      'To simplify people operations, statutory compliance, workplace IT, safety, and insurance for growing businesses so founders and leaders can focus confidently on their core products and customers.',
  },
  {
    id: 'vision',
    title: 'Our Vision',
    description:
      'To be Gujarat’s most trusted single-window business solutions partner—known for ethical compliance, responsive local presence, and measurable long-term impact.',
  },
];

export const CORE_VALUES = [
  {
    title: 'Compliance Without Compromise',
    description:
      'Every HR filing, labour register, and safety audit is executed with precision to protect your company from regulatory risk.',
    icon: 'ShieldCheck',
  },
  {
    title: 'People-First Mindset',
    description:
      'Great organizations thrive when employees feel supported, trained, safe, and fairly guided from onboarding onward.',
    icon: 'UsersRound',
  },
  {
    title: 'Responsive Local Support',
    description:
      'With two Rajkot offices at 150ft Ring Road and Mavdi, face-to-face meetings and on-site visits are always close by.',
    icon: 'MapPin',
  },
  {
    title: 'Practical Execution',
    description:
      'We avoid bloated theory—delivering clear SOPs, reliable IT networks, vetted hires, and transparent insurance guidance.',
    icon: 'Target',
  },
];

export const INDUSTRIES_SERVED = [
  'Manufacturing & Engineering',
  'IT & Software Offices',
  'Healthcare & Clinics',
  'Logistics & Warehousing',
  'Retail & Distribution',
  'SMEs & Growing Startups',
];

export const WHY_EPIQ_FEATURES = [
  {
    title: 'One Trusted Partner',
    description: 'HR, IT, safety, and insurance under one team for less vendor hassle.',
    icon: 'Handshake',
  },
  {
    title: 'Local Presence in Rajkot',
    description:
      'Two office locations so you get responsive, face-to-face support when you need it.',
    icon: 'MapPin',
  },
  {
    title: 'Compliance First',
    description:
      'Strict HR compliance and safety practices that keep your business protected.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Growth Oriented',
    description: 'Solutions that fit your goals and help you grow with confidence.',
    icon: 'TrendingUp',
  },
];

export const CONTACT_INFO = {
  contactPerson: 'Nikhil Chauhan',
  primaryPhone: '+91 91068 60096',
  primaryPhoneHref: 'tel:+919106860096',
  secondaryPhones: '+91 98255 65720, 97262 46270',
  secondaryPhoneSingle: '+91 98255 65720',
  secondaryPhoneHref: 'tel:+919825565720',
  directEmail: 'nikhil@epiqbs.com',
  infoEmail: 'info@epiqbs.com',
  offices: [
    {
      label: 'Head Office · 150ft Ring Road',
      address: '2F, Heen Mall, 150ft Ring Road, Rajkot.',
    },
    {
      label: 'Branch Office · Mavdi',
      address: '309, Wing C, Fortune Imperial, Nr. Shreeleela Party Plot, Mavdi, Rajkot.',
    },
  ],
  shortAddress: '150ft Ring Road, Rajkot',
};

export const SERVICE_OPTIONS = [
  'HR Department Set-up',
  'HR Statutory Compliance',
  'Training & Development',
  'Total IT Solution',
  'Health & Safety',
  'Recruitment Service',
  'All Types of Insurance',
];
