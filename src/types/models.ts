export type EventCategory = 'All Archive' | 'Leader Talks' | 'Debates & Battles' | 'Reels & Clips' | 'Workshops & Meetups';

export interface CommunityEvent {
  title: string;
  category: Exclude<EventCategory, 'All Archive'>;
  status: string;
  date: string;
  desc: string;
  sample: boolean;
  registrationUrl: string;
  theme: 'lime' | 'pink' | 'blue';
}

export interface MemberRecord {
  name: string;
  email: string;
  photoUrl: string;
  role: string;
  tenure: string;
  points: number;
  demerits: number;
  tag: string;
}

export interface AppreciationTask {
  id: number;
  title: string;
  points: number;
  desc: string;
  partner: boolean;
}

export interface ActivityLog {
  id: string;
  member: string;
  kind: 'Appreciation' | 'Demerit' | 'Warning';
  points: number;
  reason: string;
  date: string;
}

export interface PeerReview {
  id: string;
  reviewer: string;
  reviewee: string;
  project: string;
  rating: number;
  feedback: string;
  date: string;
}

export interface CommitteeProfile {
  id: string;
  name: string;
  role: string;
  tenure: string;
  traits: string[];
  bio: string;
  initials: string;
  photoUrl: string;
}
