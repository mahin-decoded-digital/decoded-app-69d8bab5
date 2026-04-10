export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
}

export interface Photo {
  id: string;
  url: string;
  caption: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  bio: string;
  contact: string;
}

export type InquiryStatus = 'pending' | 'reviewed' | 'contacted' | 'resolved';

export interface Inquiry {
  id: string;
  parentName: string;
  childName: string;
  date: string;
  status: InquiryStatus;
}