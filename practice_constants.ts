
import { Internship, VerificationStatus } from './types';

export const SEED_INTERNSHIPS: Internship[] = [
  {
    id: 'int-hee-01',
    institution: 'Barts Health NHS Trust',
    country: 'UK',
    countryFlag: 'https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg',
    specialty: 'Cardiology',
    duration: '12 Months',
    deadline: 'Aug 2026',
    source_name: 'Health Education England',
    official_source_url: 'https://www.hee.nhs.uk/',
    last_verified_date: 'May 18, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'int-jh-02',
    institution: 'Johns Hopkins Hospital',
    country: 'USA',
    countryFlag: 'https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg',
    specialty: 'Neurology',
    duration: '3 Months',
    deadline: 'Soon',
    source_name: 'Johns Hopkins Medicine',
    official_source_url: 'https://www.hopkinsmedicine.org/',
    last_verified_date: 'June 10, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'int-mayo-03',
    institution: 'Mayo Clinic',
    country: 'USA',
    countryFlag: 'https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg',
    specialty: 'Oncology',
    duration: '6 Months',
    deadline: 'Dec 2026',
    source_name: 'Mayo Clinic Education',
    official_source_url: 'https://college.mayo.edu/',
    last_verified_date: 'April 22, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'int-charite-04',
    institution: 'Charité Berlin',
    country: 'Germany',
    countryFlag: 'https://upload.wikimedia.org/wikipedia/en/b/ba/Flag_of_Germany.svg',
    specialty: 'Pediatrics',
    duration: '4 Weeks',
    deadline: 'Continuous',
    source_name: 'Charité International',
    official_source_url: 'https://www.charite.de/en/study/',
    last_verified_date: 'July 05, 2026',
    verification_status: VerificationStatus.VERIFIED
  }
];
