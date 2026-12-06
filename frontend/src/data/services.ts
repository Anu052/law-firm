export interface SubServiceDetail {
  name: string;
  description: string;
}

export interface LegalService {
  slug: string;
  title: string;
  shortTitle: string;
  categoryValue: string;
  iconName:
    | 'Building2'
    | 'Scale'
    | 'Users'
    | 'Briefcase'
    | 'ShieldCheck'
    | 'FileText'
    | 'Landmark'
    | 'HardHat'
    | 'Car';
  tagline: string;
  heroSummary: string;
  overview: string[];
  subServices: SubServiceDetail[];
  consultationGuidance: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  relatedSlugs: string[];
}

export const LEGAL_SERVICES: LegalService[] = [
  {
    slug: 'civil-property-law',
    title: 'Civil & Property Law',
    shortTitle: 'Civil & Property',
    categoryValue: 'Civil & Property Law',
    iconName: 'Building2',
    tagline: 'Title clarity, immovable property disputes, partition suits, and civil recovery.',
    heroSummary:
      'Structured legal consultation and documentation assistance for residential, commercial, and ancestral property matters across Chandigarh, Punjab, and Haryana.',
    overview: [
      'Property and civil disputes require careful examination of revenue records, title deeds, municipal permissions, and applicable civil procedure timelines. Whether addressing an ancestral partition or reviewing a purchase transaction, early legal review helps prevent prolonged litigation.',
      'XTREME LAW assists individuals, NRIs, and businesses in Chandigarh, Mohali, Panchkula, and across Punjab and Haryana with title verification, civil pleadings, injunction applications, and recovery proceedings before civil courts and appellate forums.',
    ],
    subServices: [
      {
        name: 'Property Disputes',
        description:
          'Legal representation and advisory in ownership claims, possession suits, declaration suits, permanent injunctions, and encroachment matters.',
      },
      {
        name: 'Land Disputes',
        description:
          'Assistance with agricultural, urban, and boundary disputes involving jamabandi, mutation records, and revenue court coordination.',
      },
      {
        name: 'Property Documentation',
        description:
          'Careful drafting and vetting of agreements to sell, conveyance deeds, gift deeds, relinquishment deeds, and title due diligence reports.',
      },
      {
        name: 'Partition Matters',
        description:
          'Legal assistance in amicable family settlements, partition deeds, and civil partition suits for joint or ancestral immovable property.',
      },
      {
        name: 'Recovery Matters',
        description:
          'Civil money recovery suits, summary suits under Order XXXVII CPC, and execution petitions for contractual or personal dues.',
      },
    ],
    consultationGuidance: [
      'Carry copies of existing title deeds, jamabandi/mutation extracts, and prior notices when requesting a review.',
      'Seek legal verification prior to executing an Agreement to Sell or advancing substantial consideration.',
      'Respond promptly to civil summons or caveat notices to protect interim legal rights.',
    ],
    seo: {
      title: 'Civil & Property Lawyer in Chandigarh, Punjab & Haryana | XTREME LAW',
      description:
        'Consult XTREME LAW for property disputes, land disputes, partition matters, property documentation, and civil recovery across Chandigarh, Punjab, and Haryana.',
      keywords: [
        'Property Lawyer Chandigarh',
        'Civil Lawyer Punjab',
        'Land Dispute Consultation Haryana',
        'Property Documentation Chandigarh',
      ],
    },
    relatedSlugs: ['legal-documentation', 'family-matrimonial-law', 'banking-financial-matters'],
  },
  {
    slug: 'criminal-law',
    title: 'Criminal Law',
    shortTitle: 'Criminal Law',
    categoryValue: 'Criminal Law',
    iconName: 'Scale',
    tagline: 'Procedural defence, bail applications, FIR advisory, and criminal complaints.',
    heroSummary:
      'Timely, confidential legal guidance on criminal procedure, bail matters, and representation across trial courts and the Punjab and Haryana High Court.',
    overview: [
      'Criminal proceedings carry immediate implications for personal liberty, reputation, and compliance with investigative authorities. Understanding statutory rights under the Bharatiya Nagarik Suraksha Sanhita (BNSS) and allied criminal statutes is critical at every stage.',
      'XTREME LAW provides structured legal consultation for individuals seeking criminal defence, anticipatory or regular bail petitions, FIR quashing/representation support, and private criminal complaints across Punjab, Haryana, and Chandigarh.',
    ],
    subServices: [
      {
        name: 'Criminal Defence',
        description:
          'Careful case assessment, charge-sheet analysis, trial defence strategy, and representation in Sessions and Magistrate courts.',
      },
      {
        name: 'Bail Applications',
        description:
          'Preparation and representation for anticipatory bail, regular bail, interim protection, and cancellation/modification matters.',
      },
      {
        name: 'FIR-Related Assistance',
        description:
          'Legal guidance regarding FIR registration, representation during police inquiries, quashing petitions, and statutory remedies.',
      },
      {
        name: 'Criminal Complaints',
        description:
          'Drafting and prosecution of private complaints before competent Magistrates where cognizable or non-cognizable offences arise.',
      },
    ],
    consultationGuidance: [
      'Share an accurate copy of the FIR, complaint, or notice received so timelines and jurisdiction can be assessed immediately.',
      'Avoid informal written statements before reviewing procedural rights with qualified legal counsel.',
      'Preserve relevant electronic communications, call logs, and documentary records in original form.',
    ],
    seo: {
      title: 'Criminal Lawyer in Punjab, Haryana & Chandigarh | XTREME LAW',
      description:
        'Criminal defence, anticipatory & regular bail applications, FIR-related assistance, and criminal complaint consultation across Punjab, Haryana, and Chandigarh.',
      keywords: [
        'Criminal Lawyer Punjab',
        'Bail Lawyer Chandigarh',
        'FIR Assistance Haryana',
        'Criminal Defence Consultation',
      ],
    },
    relatedSlugs: ['banking-financial-matters', 'family-matrimonial-law', 'corporate-business-law'],
  },
  {
    slug: 'family-matrimonial-law',
    title: 'Family & Matrimonial Law',
    shortTitle: 'Family & Matrimonial',
    categoryValue: 'Family & Matrimonial Law',
    iconName: 'Users',
    tagline: 'Discreet counsel for divorce, mutual consent settlements, custody, and maintenance.',
    heroSummary:
      'Balanced, dignified legal guidance on matrimonial disputes, mutual consent divorce, child custody, and maintenance proceedings across Chandigarh, Punjab, and Haryana.',
    overview: [
      'Family and matrimonial matters involve deeply personal decisions alongside intricate statutory rights concerning marriage, parental responsibility, and financial support. Our approach emphasizes clarity, confidentiality, and practical resolution.',
      'Whether parties are pursuing an amicable mutual consent settlement or require representation in contested family court proceedings, XTREME LAW assists clients in Chandigarh, Mohali, Panchkula, Ludhiana, Gurugram, and across the region.',
    ],
    subServices: [
      {
        name: 'Divorce Matters',
        description:
          'Legal consultation and representation in contested divorce petitions, judicial separation, and related family court applications.',
      },
      {
        name: 'Mutual Consent Divorce',
        description:
          'Structured drafting of Memorandum of Understanding (MoU), settlement terms, first motion, and second motion petitions.',
      },
      {
        name: 'Child Custody',
        description:
          'Advisory and representation on guardianship, permanent custody, interim custody, and structured visitation rights.',
      },
      {
        name: 'Maintenance Cases',
        description:
          'Legal assistance in spousal maintenance, interim alimony, and child support applications under applicable personal and statutory laws.',
      },
      {
        name: 'Matrimonial Disputes',
        description:
          'Coordinated legal guidance on domestic disputes, mediation support, restitution of conjugal rights, and allied proceedings.',
      },
    ],
    consultationGuidance: [
      'Keep marriage registration certificates, correspondence, and financial disclosures organized for a constructive first consultation.',
      'Where possible, explore mediated settlement terms to minimize prolonged litigation stress for families and children.',
      'Consult early if cross-border or NRI matrimonial jurisdiction issues are involved.',
    ],
    seo: {
      title: 'Divorce & Family Lawyer in Chandigarh, Punjab & Haryana | XTREME LAW',
      description:
        'Confidential consultation for mutual consent divorce, contested divorce, child custody, maintenance, and matrimonial disputes in Chandigarh, Punjab, and Haryana.',
      keywords: [
        'Divorce Lawyer Chandigarh',
        'Family Law Consultation Punjab',
        'Mutual Consent Divorce Haryana',
        'Child Custody Lawyer Chandigarh',
      ],
    },
    relatedSlugs: ['civil-property-law', 'criminal-law', 'legal-documentation'],
  },
  {
    slug: 'corporate-business-law',
    title: 'Corporate & Business Law',
    shortTitle: 'Corporate & Business',
    categoryValue: 'Corporate & Business Law',
    iconName: 'Briefcase',
    tagline: 'Commercial contracts, partnership disputes, business advisory, and legal notices.',
    heroSummary:
      'Practical legal consultancy for startups, MSMEs, partnerships, and established enterprises operating in Chandigarh, Mohali, Ludhiana, Gurugram, and Faridabad.',
    overview: [
      'Commercial growth depends on enforceable contracts, clear governance between partners, and proactive risk mitigation. Ambiguous vendor or founder agreements often escalate into costly commercial disputes.',
      'XTREME LAW supports business owners and corporate teams across Punjab, Haryana, and Chandigarh with contract drafting, compliance advisory, formal legal notices, and commercial dispute consultation.',
    ],
    subServices: [
      {
        name: 'Business Legal Consultation',
        description:
          'Ongoing legal guidance on commercial operations, regulatory notices, vendor risk, and entity structuring considerations.',
      },
      {
        name: 'Contract Drafting',
        description:
          'Tailored drafting and review of service agreements, NDAs, vendor contracts, distribution agreements, and SaaS/commercial terms.',
      },
      {
        name: 'Partnership Disputes',
        description:
          'Advisory on partner exits, breach of fiduciary obligations, dissolution deeds, and arbitration or civil remedies.',
      },
      {
        name: 'Legal Notices',
        description:
          'Precise statutory and contractual legal notices for breach of contract, unpaid invoices, cease-and-desist demands, and replies.',
      },
      {
        name: 'Business Agreements',
        description:
          'Drafting of partnership deeds, LLP agreements, joint venture understandings, franchise agreements, and commercial leases.',
      },
    ],
    consultationGuidance: [
      'Have contracts and commercial terms reviewed before signing rather than after a dispute arises.',
      'Maintain written purchase orders, tax invoices, and email confirmations to substantiate commercial claims.',
      'Check arbitration and jurisdiction clauses carefully before initiating formal legal proceedings.',
    ],
    seo: {
      title: 'Corporate & Business Legal Consultancy in Chandigarh, Haryana & Punjab | XTREME LAW',
      description:
        'Business legal consultation, contract drafting, partnership disputes, legal notices, and commercial agreements across Chandigarh, Punjab, and Haryana.',
      keywords: [
        'Legal Consultancy in Haryana',
        'Corporate Lawyer Chandigarh',
        'Contract Drafting Punjab',
        'Business Legal Advisory Gurugram',
      ],
    },
    relatedSlugs: ['legal-documentation', 'banking-financial-matters', 'employment-labour-law'],
  },
  {
    slug: 'consumer-law',
    title: 'Consumer Law',
    shortTitle: 'Consumer Law',
    categoryValue: 'Consumer Law',
    iconName: 'ShieldCheck',
    tagline: 'Consumer complaints, unfair trade practice claims, and consumer commission matters.',
    heroSummary:
      'Dedicated legal guidance for consumers and complainants pursuing remedies under the Consumer Protection Act across District and State Commissions.',
    overview: [
      'When defective goods, deficient services, real estate builder delays, or unfair trade practices cause financial loss, the Consumer Protection Act provides structured statutory forums for redressal.',
      'XTREME LAW assists clients in Chandigarh, Punjab, and Haryana with pre-litigation legal notices, consumer complaint drafting, evidence compilation, and representation before District and State Consumer Disputes Redressal Commissions.',
    ],
    subServices: [
      {
        name: 'Consumer Complaints',
        description:
          'Drafting and filing structured complaints regarding service deficiency, defective products, e-commerce issues, and builder delays.',
      },
      {
        name: 'Consumer Court Matters',
        description:
          'Representation and procedural guidance before District Commissions, State Commissions, and appellate forums.',
      },
      {
        name: 'Consumer Disputes',
        description:
          'Resolution support for banking service deficiencies, insurance claim rejections, healthcare billing disputes, and housing matters.',
      },
    ],
    consultationGuidance: [
      'Preserve payment receipts, warranty cards, allotment letters, and written complaint emails.',
      'Note the statutory limitation period (generally two years from the date the cause of action arises).',
      'Send a documented legal notice outlining the deficiency and relief sought prior to filing.',
    ],
    seo: {
      title: 'Consumer Court Lawyer in Chandigarh, Punjab & Haryana | XTREME LAW',
      description:
        'Consult XTREME LAW for consumer complaints, consumer court matters, and builder or service deficiency disputes in Chandigarh, Punjab, and Haryana.',
      keywords: [
        'Consumer Lawyer Chandigarh',
        'Consumer Court Punjab',
        'Consumer Complaint Haryana',
      ],
    },
    relatedSlugs: ['motor-accident-insurance', 'banking-financial-matters', 'civil-property-law'],
  },
  {
    slug: 'legal-documentation',
    title: 'Legal Documentation',
    shortTitle: 'Legal Documentation',
    categoryValue: 'Legal Documentation',
    iconName: 'FileText',
    tagline: 'Precision drafting for affidavits, rent agreements, sale deeds, and powers of attorney.',
    heroSummary:
      'Clear, legally compliant drafting and vetting of personal, property, and commercial instruments tailored to your transaction.',
    overview: [
      'Standardized templates downloaded online frequently omit jurisdiction-specific clauses, registration requirements, or protective covenants—creating avoidable ambiguity when a document is tested in court.',
      'XTREME LAW drafts and reviews legal documents with precision for clients across Chandigarh, Mohali, Panchkula, Punjab, and Haryana, ensuring compliance with stamp duty, registration, and evidentiary standards.',
    ],
    subServices: [
      {
        name: 'Affidavits',
        description:
          'Drafting of sworn affidavits for court proceedings, identity/name corrections, inheritance declarations, and administrative filings.',
      },
      {
        name: 'Rent Agreements',
        description:
          'Residential and commercial lease agreements detailing tenure, lock-in periods, security deposits, maintenance, and termination clauses.',
      },
      {
        name: 'Sale Deeds',
        description:
          'Comprehensive drafting and title-aligned review of immovable property sale deeds and conveyance instruments.',
      },
      {
        name: 'Power of Attorney',
        description:
          'General Power of Attorney (GPA) and Special Power of Attorney (SPA) drafting, including specific advisory for NRI property holders.',
      },
      {
        name: 'Legal Notices',
        description:
          'Formal notices for civil, property, tenancy, recovery, and contractual matters as well as reasoned legal replies.',
      },
    ],
    consultationGuidance: [
      'Verify identity documents, property details, and exact terms before final engrossment on stamp paper.',
      'Confirm whether the instrument requires compulsory registration under the Registration Act, 1908.',
      'Consult counsel prior to signing any Power of Attorney granting broad disposal powers.',
    ],
    seo: {
      title: 'Legal Documentation & Drafting Services in Chandigarh & Punjab | XTREME LAW',
      description:
        'Precision drafting of affidavits, rent agreements, sale deeds, power of attorney, and legal notices in Chandigarh, Punjab, and Haryana.',
      keywords: [
        'Legal Documentation Chandigarh',
        'Sale Deed Drafting Punjab',
        'Rent Agreement Lawyer Mohali',
        'Power of Attorney Haryana',
      ],
    },
    relatedSlugs: ['civil-property-law', 'corporate-business-law', 'family-matrimonial-law'],
  },
  {
    slug: 'banking-financial-matters',
    title: 'Banking & Financial Matters',
    shortTitle: 'Banking & Financial',
    categoryValue: 'Banking & Financial Matters',
    iconName: 'Landmark',
    tagline: 'Cheque bounce proceedings, loan disputes, and structured debt recovery.',
    heroSummary:
      'Focused legal consultation on Section 138 Negotiable Instruments Act matters, loan disputes, and financial recovery across Punjab, Haryana, and Chandigarh.',
    overview: [
      'Financial and banking disputes require strict adherence to statutory notice windows and documentary proof of underlying liability. Missing a 15-day or 30-day statutory deadline under the Negotiable Instruments Act can affect available legal remedies.',
      'XTREME LAW advises borrowers, lenders, and businesses across Chandigarh, Punjab, and Haryana on cheque dishonour proceedings, banking loan disputes, and civil or tribunal recovery processes.',
    ],
    subServices: [
      {
        name: 'Loan Disputes',
        description:
          'Legal review of loan agreements, interest/penalty disputes, SARFAESI notices, and borrower or guarantor rights.',
      },
      {
        name: 'Cheque Bounce Matters',
        description:
          'Drafting statutory demand notices and representation for complainants or accused persons under Section 138 of the NI Act.',
      },
      {
        name: 'Debt Recovery',
        description:
          'Structured legal strategy for recovering business receivables, personal loans, and institutional dues through lawful proceedings.',
      },
    ],
    consultationGuidance: [
      'Note the exact date on the bank cheque return memo—statutory demand notice timelines under Section 138 NI Act are strict.',
      'Keep original cheques, return memos, postal receipts, and loan sanction letters safely.',
      'Seek early review if you have received a bank recall or possession notice.',
    ],
    seo: {
      title: 'Banking, Loan & Cheque Bounce Lawyer in Chandigarh & Punjab | XTREME LAW',
      description:
        'Legal consultation for Section 138 cheque bounce matters, loan disputes, and debt recovery across Punjab, Haryana, and Chandigarh.',
      keywords: [
        'Cheque Bounce Lawyer Chandigarh',
        'Banking Dispute Legal Services Punjab',
        'Debt Recovery Lawyer Haryana',
      ],
    },
    relatedSlugs: ['corporate-business-law', 'criminal-law', 'civil-property-law'],
  },
  {
    slug: 'employment-labour-law',
    title: 'Employment & Labour Law',
    shortTitle: 'Employment & Labour',
    categoryValue: 'Employment & Labour Law',
    iconName: 'HardHat',
    tagline: 'Workplace disputes, salary recovery, and statutory labour compliance advisory.',
    heroSummary:
      'Balanced legal consultation for employees and employers on employment contracts, unpaid dues, termination disputes, and labour compliance.',
    overview: [
      'Workplace relationships are governed by appointment terms alongside central and state labour enactments. Unclear termination notices, withheld full-and-final settlements, or non-compliance with statutory obligations frequently require formal legal intervention.',
      'XTREME LAW assists professionals and organizations in Chandigarh, Mohali, Gurugram, Faridabad, Ludhiana, and across Punjab and Haryana with employment dispute resolution, salary recovery notices, and labour law consultation.',
    ],
    subServices: [
      {
        name: 'Employment Disputes',
        description:
          'Advisory on wrongful termination, breach of employment contracts, non-compete enforceability, and disciplinary inquiries.',
      },
      {
        name: 'Salary Recovery',
        description:
          'Legal notices and statutory claims for unpaid wages, withheld full-and-final settlements, gratuity, and contractual dues.',
      },
      {
        name: 'Labour Law Consultation',
        description:
          'Guidance on HR policies, standing orders, Shops & Establishments compliance, and statutory employer-employee obligations.',
      },
    ],
    consultationGuidance: [
      'Compile your appointment letter, offer terms, salary slips, appraisal records, and termination or relieving correspondence.',
      'Avoid signing hurried full-and-final discharge documents without verifying all statutory dues.',
      'For businesses, ensure employment agreements clearly address confidentiality and notice periods.',
    ],
    seo: {
      title: 'Employment & Labour Law Consultation in Chandigarh, Haryana & Punjab | XTREME LAW',
      description:
        'Legal guidance for employment disputes, salary recovery, and labour law consultation across Chandigarh, Mohali, Gurugram, Punjab, and Haryana.',
      keywords: [
        'Employment Lawyer Chandigarh',
        'Salary Recovery Legal Notice Gurugram',
        'Labour Law Consultation Punjab',
      ],
    },
    relatedSlugs: ['corporate-business-law', 'legal-documentation', 'consumer-law'],
  },
  {
    slug: 'motor-accident-insurance',
    title: 'Motor Accident & Insurance',
    shortTitle: 'Motor & Insurance',
    categoryValue: 'Motor Accident & Insurance',
    iconName: 'Car',
    tagline: 'MACT compensation claims, repudiated insurance disputes, and claim assessment.',
    heroSummary:
      'Procedural legal assistance for Motor Accident Claims Tribunal (MACT) petitions, injury or fatal accident claims, and insurance policy disputes.',
    overview: [
      'Following a road traffic accident or an unexpected insurance claim repudiation, claimants and families face complex documentation requirements across police records, medical bills, and policy exclusions.',
      'XTREME LAW provides structured legal guidance for Motor Accident Claims Tribunal (MACT) matters and contested health, life, vehicle, or commercial insurance claims across Punjab, Haryana, and Chandigarh.',
    ],
    subServices: [
      {
        name: 'Motor Accident Claims',
        description:
          'Filing and representation of injury, disability, and dependency compensation claims before Motor Accident Claims Tribunals (MACT).',
      },
      {
        name: 'Insurance Disputes',
        description:
          'Legal remedies against arbitrary claim repudiation or under-settlement across motor, health, life, and property policies.',
      },
      {
        name: 'Compensation Claims',
        description:
          'Structured computation and evidentiary presentation of medical expenses, loss of income, and statutory compensation heads.',
      },
    ],
    consultationGuidance: [
      'Preserve the FIR/DDR, medico-legal report (MLR), hospital discharge summaries, bills, and insurance policy schedule.',
      'Check statutory filing timelines and policy repudiation letters promptly.',
      'Ensure income proofs and dependency records are accurately documented before filing.',
    ],
    seo: {
      title: 'Motor Accident (MACT) & Insurance Lawyer in Punjab, Haryana & Chandigarh | XTREME LAW',
      description:
        'Consultation for MACT motor accident claims, insurance disputes, and compensation claims across Punjab, Haryana, and Chandigarh.',
      keywords: [
        'MACT Lawyer Chandigarh',
        'Motor Accident Claim Punjab',
        'Insurance Dispute Lawyer Haryana',
      ],
    },
    relatedSlugs: ['consumer-law', 'criminal-law', 'civil-property-law'],
  },
];

export function getServiceBySlug(slug: string): LegalService | undefined {
  return LEGAL_SERVICES.find((service) => service.slug === slug);
}
