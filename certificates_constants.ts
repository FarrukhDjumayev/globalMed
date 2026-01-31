
import { Certificate, VerificationStatus } from './types';

export const SEED_CERTIFICATES: Certificate[] = [
  {
    id: 'cert-mrcp-01',
    name: 'Membership of the Royal Colleges of Physicians (MRCP)',
    provider: 'Royal College of Physicians',
    country: 'UK',
    type: 'Exam-based',
    source_name: 'RCP London',
    official_source_url: 'https://www.mrcpuk.org/',
    last_verified_date: 'June 01, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'cert-usmle-01',
    name: 'USMLE Step 1 / Step 2 CK Certification',
    provider: 'ECFMG / FSMB',
    country: 'USA',
    type: 'Exam-based',
    source_name: 'USMLE Official',
    official_source_url: 'https://www.usmle.org/',
    last_verified_date: 'Jan 20, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'cert-bls-01',
    name: 'Basic Life Support (BLS) for Healthcare Providers',
    provider: 'American Heart Association',
    country: 'Global',
    type: 'Clinical',
    source_name: 'AHA CPR Portal',
    official_source_url: 'https://cpr.heart.org/',
    last_verified_date: 'March 15, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'cert-plab-01',
    name: 'PLAB 1 & PLAB 2 (Professional and Linguistic Assessments Board)',
    provider: 'General Medical Council',
    country: 'UK',
    type: 'Exam-based',
    source_name: 'GMC UK',
    official_source_url: 'https://www.gmc-uk.org/registration-and-licensing/join-the-register/plab',
    last_verified_date: 'Feb 10, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'cert-acls-01',
    name: 'Advanced Cardiovascular Life Support (ACLS)',
    provider: 'Resuscitation Council UK',
    country: 'UK',
    type: 'Clinical',
    source_name: 'RCUK Official',
    official_source_url: 'https://www.resus.org.uk/',
    last_verified_date: 'April 05, 2026',
    verification_status: VerificationStatus.VERIFIED
  },
  {
    id: 'cert-ed-01',
    name: 'Diploma in Emergency Medicine (DipEM)',
    provider: 'RCEM',
    country: 'UK/Global',
    type: 'Certification',
    source_name: 'RCEM Examinations',
    official_source_url: 'https://rcem.ac.uk/exams/',
    last_verified_date: 'May 12, 2026',
    verification_status: VerificationStatus.VERIFIED
  }
];
