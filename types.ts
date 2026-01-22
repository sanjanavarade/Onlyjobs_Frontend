
export enum UserRole {
  JOB_SEEKER = 'JOB_SEEKER',
  REFERRER = 'REFERRER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  company?: string;
  isWalletConnected: boolean;
  walletAddress?: string;
  isVerified?: boolean;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Contract' | 'Remote';
  experience: string;
  description: string;
  skills: string[];
  postedAt: string;
  verifiedBy: string; // User ID of the referrer
}

export enum ReferralStatus {
  REQUESTED = 'Requested',
  REVIEWED = 'Reviewed',
  REFERRED = 'Referred',
  INTERVIEW = 'Interview',
  HIRED = 'Hired',
  REJECTED = 'Rejected'
}

export interface ReferralRequest {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  seekerId: string;
  seekerName: string;
  referrerId: string;
  status: ReferralStatus;
  requestedAt: string;
  resumeUrl?: string;
}

export interface AIMatchResult {
  matchPercentage: number;
  keySkillsMatch: string[];
  missingSkills: string[];
  suggestions: string[];
}
