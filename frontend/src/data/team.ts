import anshdeepPortrait from '../assets/team/anshdeep-singh-sidhu.jpg';
import hsSandhuPortrait from '../assets/team/hs-sandhu.jpg';
import arshdeepPortrait from '../assets/team/arshdeep-kaur.jpg';

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  image: string;
  designation: string;
  qualification: string;
  barCouncilRegistration?: string;
  focusAreas: string[];
  jurisdictionFocus: string;
  bio: string;
  defaultServiceCategory: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'anshdeep-singh-sidhu',
    name: 'Anshdeep Singh Sidhu',
    initials: 'AS',
    image: anshdeepPortrait,
    designation: 'Advocate — Civil, Property & Criminal Litigation',
    qualification: (import.meta.env.VITE_MEMBER_1_QUALIFICATION as string | undefined) || 'B.A. LL.B.',
    barCouncilRegistration: (import.meta.env.VITE_MEMBER_1_BAR_REG as string | undefined) || undefined,
    focusAreas: ['Civil & Property Law', 'Criminal Defence & Bail', 'Punjab & Haryana High Court'],
    jurisdictionFocus: 'Chandigarh, Mohali & Punjab District Courts',
    bio: 'Advises and represents clients in immovable property disputes, ancestral partition matters, title verification, anticipatory and regular bail applications, and appellate proceedings before the Punjab and Haryana High Court.',
    defaultServiceCategory: 'Civil & Property Law',
  },
  {
    id: 'hs-sandhu',
    name: 'H.S. Sandhu',
    initials: 'HS',
    image: hsSandhuPortrait,
    designation: 'Advocate — Corporate, Banking & Commercial Practice',
    qualification: (import.meta.env.VITE_MEMBER_2_QUALIFICATION as string | undefined) || 'B.A. LL.B.',
    barCouncilRegistration: (import.meta.env.VITE_MEMBER_2_BAR_REG as string | undefined) || undefined,
    focusAreas: ['Corporate & Business Law', 'Banking & Cheque Bounce', 'Legal Documentation'],
    jurisdictionFocus: 'Chandigarh, Punjab & Haryana (Including NCR)',
    bio: 'Counsels enterprises, partnerships, and individual clients on commercial contracts, partnership disputes, Section 138 Negotiable Instruments Act proceedings, structured debt recovery, and high-stakes legal drafting.',
    defaultServiceCategory: 'Corporate & Business Law',
  },
  {
    id: 'arshdeep-kaur',
    name: 'Arshdeep Kaur',
    initials: 'AK',
    image: arshdeepPortrait,
    designation: 'Advocate — Family, Consumer & Employment Law',
    qualification: (import.meta.env.VITE_MEMBER_3_QUALIFICATION as string | undefined) || 'B.A. LL.B.',
    barCouncilRegistration: (import.meta.env.VITE_MEMBER_3_BAR_REG as string | undefined) || undefined,
    focusAreas: ['Family & Matrimonial Law', 'Consumer Commissions', 'Employment & Labour'],
    jurisdictionFocus: 'Tricity (Chandigarh · Mohali · Panchkula) & Regional Forums',
    bio: 'Provides discreet, structured representation in mutual consent and contested matrimonial proceedings, child custody and maintenance matters, consumer redressal complaints, and workplace or salary recovery disputes.',
    defaultServiceCategory: 'Family & Matrimonial Law',
  },
];
