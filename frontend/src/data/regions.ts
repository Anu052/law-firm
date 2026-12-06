export interface RegionCoverage {
  id: 'punjab' | 'haryana' | 'chandigarh';
  name: string;
  label: string;
  summary: string;
  locations: string[];
  seoKeyword: string;
}

export const REGIONAL_COVERAGE: RegionCoverage[] = [
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    label: 'Union Territory & High Court Jurisdiction',
    summary:
      'Consultation, documentation, and litigation support across Chandigarh forums and matters before the Hon’ble Punjab and Haryana High Court.',
    locations: ['Chandigarh', 'Punjab and Haryana High Court'],
    seoKeyword: 'Lawyer in Chandigarh',
  },
  {
    id: 'punjab',
    name: 'Punjab',
    label: 'District Courts, Tribunals & Advisory',
    summary:
      'Coordinated legal consultation and case representation support for individuals, families, and businesses across major districts of Punjab.',
    locations: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Mohali', 'Bathinda'],
    seoKeyword: 'Legal Services in Punjab',
  },
  {
    id: 'haryana',
    name: 'Haryana',
    label: 'NCR Commercial & District Matters',
    summary:
      'Structured legal advisory, drafting, and dispute resolution assistance across key residential, industrial, and commercial centres in Haryana.',
    locations: ['Gurugram', 'Faridabad', 'Panchkula', 'Ambala', 'Karnal', 'Hisar'],
    seoKeyword: 'Legal Consultancy in Haryana',
  },
];

export const STATE_CITIES_MAP: Record<string, string[]> = {
  Chandigarh: ['Chandigarh', 'Punjab and Haryana High Court'],
  Punjab: ['Mohali', 'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Other City in Punjab'],
  Haryana: ['Panchkula', 'Gurugram', 'Faridabad', 'Ambala', 'Karnal', 'Hisar', 'Other City in Haryana'],
  Other: ['Other City / NRI Inquiry'],
};
