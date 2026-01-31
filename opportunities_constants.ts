
import { Opportunity, VerificationStatus } from './types';

export const SEED_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'op-who-01',
    name: 'WHO Global Health Internship Program',
    provider: 'World Health Organization',
    country: 'Switzerland/Global',
    degree: 'Masters/PhD',
    deadline: 'Continuous 2026',
    benefits: 'Living allowance, health insurance, airfare',
    source_name: 'WHO Official',
    official_source_url: 'https://www.who.int/careers/internships',
    last_verified_date: 'March 20, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'op-erasmus-02',
    name: 'Erasmus Mundus Joint Master in Public Health',
    provider: 'European Union',
    country: 'EU Member States',
    degree: 'Masters',
    deadline: 'Feb 15, 2026',
    benefits: 'Full tuition, €1,000 monthly stipend',
    source_name: 'Erasmus+',
    official_source_url: 'https://erasmus-plus.ec.europa.eu/',
    last_verified_date: 'January 10, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'op-daad-01',
    name: 'DAAD Development-Related Postgraduate Courses (EPOS)',
    provider: 'German Academic Exchange Service',
    country: 'Germany',
    degree: 'Masters/PhD',
    deadline: 'Aug 31, 2025 (Entry 2026)',
    benefits: '€934-€1,200 monthly, travel grants, health insurance',
    source_name: 'DAAD Official',
    official_source_url: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/',
    last_verified_date: 'April 12, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'op-chevening-01',
    name: 'Chevening Scholarships for Global Health',
    provider: 'FCDO UK',
    country: 'United Kingdom',
    degree: 'Masters',
    deadline: 'Nov 04, 2025 (Entry 2026)',
    benefits: 'Full tuition, monthly allowance, return flights',
    source_name: 'Chevening UK',
    official_source_url: 'https://www.chevening.org/',
    last_verified_date: 'June 01, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'op-rhodes-01',
    name: 'Rhodes Scholarship for Medical Sciences',
    provider: 'The Rhodes Trust',
    country: 'United Kingdom',
    degree: 'PhD/DPhil',
    deadline: 'Oct 2025 (Entry 2026)',
    benefits: 'Full tuition, stipend for living expenses',
    source_name: 'Rhodes House',
    official_source_url: 'https://www.rhodeshouse.ox.ac.uk/scholarships/',
    last_verified_date: 'Feb 15, 2026',
    verification_status: VerificationStatus.VERIFIED
  }
];
