
export type Language = 'en' | 'es' | 'fr' | 'de' | 'ar' | 'ru' | 'zh' | 'uz';
export type Theme = 'light' | 'dark';

export enum VerificationStatus {
  VERIFIED = 'verified',
  EXPIRED = 'expired'
}

export interface VerificationMetadata {
  source_name: string;
  official_source_url: string;
  last_verified_date: string;
  verification_status: VerificationStatus;
}

export interface RoadmapStep extends VerificationMetadata {
  id: string;
  country: string;
  countryFlag: string;
  institution: string;
  duration: string;
  languageLevel: string;
  deadline: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  type: 'Study' | 'Practice' | 'Residency' | 'Work';
}

export interface Opportunity extends VerificationMetadata {
  id: string;
  name: string;
  provider: string;
  country: string;
  degree: string;
  deadline: string;
  benefits: string;
}

export interface Internship extends VerificationMetadata {
  id: string;
  institution: string;
  country: string;
  countryFlag: string;
  specialty: string;
  duration: string;
  deadline?: string;
}

export interface Job extends VerificationMetadata {
  id: string;
  position: string;
  institution: string;
  country: string;
  countryFlag: string;
  specialty: string;
  deadline: string;
}

export interface Certificate extends VerificationMetadata {
  id: string;
  name: string;
  provider: string;
  country: string;
  type: 'Exam-based' | 'Clinical' | 'Online Course' | 'Certification';
}

export type ViewType = 'home' | 'roadmap' | 'opportunities' | 'certificates' | 'practice' | 'jobs';
