
import { Job, VerificationStatus } from './types';

export const SEED_JOBS: Job[] = [
  {
    id: 'job-us-01',
    position: 'Internal Medicine Resident (PGY-1)',
    institution: 'Massachusetts General Hospital',
    country: 'USA',
    countryFlag: 'https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg',
    specialty: 'Internal Medicine',
    deadline: 'Sept 2026',
    source_name: 'AAMC ERAS',
    official_source_url: 'https://www.aamc.org/services/eras/',
    last_verified_date: 'Feb 28, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'job-uk-02',
    position: 'Foundation Year 1 (FY1) Doctor',
    institution: 'Guys and St Thomas NHS Trust',
    country: 'UK',
    countryFlag: 'https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg',
    specialty: 'General Practice',
    deadline: 'Oct 2025',
    source_name: 'NHS Jobs',
    official_source_url: 'https://www.jobs.nhs.uk/',
    last_verified_date: 'March 15, 2026',
    verification_status: VerificationStatus.VERIFIED
  }
];
