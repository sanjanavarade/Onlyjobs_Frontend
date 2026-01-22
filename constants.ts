
import { UserRole, Job, ReferralStatus, ReferralRequest } from './types';

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Engineer',
    company: 'Google',
    location: 'Mountain View, CA',
    salary: '$180k - $240k',
    type: 'Full-time',
    experience: '5+ years',
    skills: ['React', 'TypeScript', 'Tailwind', 'System Design'],
    postedAt: '2 days ago',
    description: 'We are looking for an exceptional engineer to lead our core UI team...',
    verifiedBy: 'user-ref-1'
  },
  {
    id: '2',
    title: 'Product Designer',
    company: 'Airbnb',
    location: 'Remote',
    salary: '$140k - $200k',
    type: 'Remote',
    experience: '3+ years',
    skills: ['Figma', 'Prototyping', 'UX Research', 'Design Systems'],
    postedAt: '1 day ago',
    description: 'Design the future of belonging at Airbnb. We seek a creative mind with...',
    verifiedBy: 'user-ref-2'
  },
  {
    id: '3',
    title: 'Backend Developer (Go)',
    company: 'Stripe',
    location: 'Dublin, IE',
    salary: '€100k - €150k',
    type: 'Full-time',
    experience: '4+ years',
    skills: ['Go', 'PostgreSQL', 'Microservices', 'API Design'],
    postedAt: '5 hours ago',
    description: 'Help us build the infrastructure of the internet. You will be working on...',
    verifiedBy: 'user-ref-3'
  }
];

export const MOCK_REFERRALS: ReferralRequest[] = [
  {
    id: 'ref-1',
    jobId: '1',
    jobTitle: 'Senior Frontend Engineer',
    company: 'Google',
    seekerId: 'user-seeker-1',
    seekerName: 'John Doe',
    referrerId: 'user-ref-1',
    status: ReferralStatus.REFERRED,
    requestedAt: '2023-10-20',
  },
  {
    id: 'ref-2',
    jobId: '2',
    jobTitle: 'Product Designer',
    company: 'Airbnb',
    seekerId: 'user-seeker-1',
    seekerName: 'John Doe',
    referrerId: 'user-ref-2',
    status: ReferralStatus.REQUESTED,
    requestedAt: '2023-10-22',
  }
];
