
import { RoadmapStep, VerificationStatus } from './types';

export const SEED_ROADMAP: RoadmapStep[] = [
  {
    id: 'rm-step-1',
    type: 'Study',
    country: 'United Kingdom',
    countryFlag: 'https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg',
    institution: 'University of Oxford Medical School',
    duration: '6 Years',
    languageLevel: 'IELTS 7.5+',
    deadline: 'Oct 15, 2025 (Entry 2026)',
    status: 'Completed',
    source_name: 'GMC UK',
    official_source_url: 'https://www.gmc-uk.org/',
    last_verified_date: 'Jan 15, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'rm-step-2',
    type: 'Practice',
    country: 'USA',
    countryFlag: 'https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg',
    institution: 'Mayo Clinic Clinical Electives',
    duration: '3 Months',
    languageLevel: 'TOEFL iBT 100+',
    deadline: 'Rolling 2026',
    status: 'In Progress',
    source_name: 'Mayo Clinic Education',
    official_source_url: 'https://college.mayo.edu/academics/clinical-electives-program-for-visiting-medical-students/',
    last_verified_date: 'Feb 10, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'rm-step-3',
    type: 'Residency',
    country: 'Germany',
    countryFlag: 'https://upload.wikimedia.org/wikipedia/en/b/ba/Flag_of_Germany.svg',
    institution: 'Charité – Universitätsmedizin Berlin',
    duration: '5-6 Years',
    languageLevel: 'Goethe-Zertifikat C1',
    deadline: 'June 30, 2026',
    status: 'Planned',
    source_name: 'DAAD Germany',
    official_source_url: 'https://www.daad.de/',
    last_verified_date: 'Feb 05, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'rm-step-4',
    type: 'Work',
    country: 'Switzerland/Global',
    countryFlag: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Switzerland.svg',
    institution: 'World Health Organization (WHO)',
    duration: 'Indefinite',
    languageLevel: 'English/French C1',
    deadline: 'Dec 2026',
    status: 'Planned',
    source_name: 'WHO Careers',
    official_source_url: 'https://www.who.int/careers',
    last_verified_date: 'March 12, 2026',
    verification_status: VerificationStatus.VERIFIED
  }
];
