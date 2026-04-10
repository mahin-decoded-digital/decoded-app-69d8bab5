import { create } from 'zustand';
import { apiUrl } from '@/lib/api';
import { Event, Photo, Announcement, Teacher, Inquiry, InquiryStatus } from '@/types';

export interface DataState {
  events: Event[];
  photos: Photo[];
  announcements: Announcement[];
  teachers: Teacher[];
  inquiries: Inquiry[];

  // Fetch actions
  fetchEvents: () => Promise<void>;
  fetchPhotos: () => Promise<void>;
  fetchAnnouncements: () => Promise<void>;
  fetchTeachers: () => Promise<void>;
  fetchInquiries: () => Promise<void>;

  // Event actions
  addEvent: (event: Omit<Event, 'id'>) => Promise<void>;
  updateEvent: (id: string, updates: Partial<Event>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;

  // Photo actions
  addPhoto: (photo: Omit<Photo, 'id'>) => Promise<void>;
  deletePhoto: (id: string) => Promise<void>;

  // Announcement actions
  addAnnouncement: (announcement: Omit<Announcement, 'id'>) => Promise<void>;
  updateAnnouncement: (id: string, updates: Partial<Announcement>) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;

  // Teacher actions
  addTeacher: (teacher: Omit<Teacher, 'id'>) => Promise<void>;
  updateTeacher: (id: string, updates: Partial<Teacher>) => Promise<void>;
  deleteTeacher: (id: string) => Promise<void>;

  // Inquiry actions
  addInquiry: (inquiry: Omit<Inquiry, 'id' | 'date' | 'status'>) => Promise<void>;
  updateInquiryStatus: (id: string, status: InquiryStatus) => Promise<void>;
  deleteInquiry: (id: string) => Promise<void>;
}

export const useDataStore = create<DataState>((set) => ({
  events: [],
  photos: [],
  announcements: [],
  teachers: [],
  inquiries: [],

  fetchEvents: async () => {
    const res = await fetch(apiUrl('/api/events'));
    const events = await res.json();
    set({ events });
  },

  fetchPhotos: async () => {
    const res = await fetch(apiUrl('/api/photos'));
    const photos = await res.json();
    set({ photos });
  },

  fetchAnnouncements: async () => {
    const res = await fetch(apiUrl('/api/announcements'));
    const announcements = await res.json();
    set({ announcements });
  },

  fetchTeachers: async () => {
    const res = await fetch(apiUrl('/api/teachers'));
    const teachers = await res.json();
    set({ teachers });
  },

  fetchInquiries: async () => {
    const res = await fetch(apiUrl('/api/inquiries'));
    const inquiries = await res.json();
    set({ inquiries });
  },

  addEvent: async (event) => {
    const res = await fetch(apiUrl('/api/events'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event),
    });
    const created = await res.json();
    set((state) => ({ events: [...state.events, created] }));
  },

  updateEvent: async (id, updates) => {
    const res = await fetch(apiUrl(`/api/events/${id}`), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const updated = await res.json();
    set((state) => ({
      events: state.events.map((e) => (e.id === id ? updated : e)),
    }));
  },

  deleteEvent: async (id) => {
    await fetch(apiUrl(`/api/events/${id}`), { method: 'DELETE' });
    set((state) => ({ events: state.events.filter((e) => e.id !== id) }));
  },

  addPhoto: async (photo) => {
    const res = await fetch(apiUrl('/api/photos'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(photo),
    });
    const created = await res.json();
    set((state) => ({ photos: [...state.photos, created] }));
  },

  deletePhoto: async (id) => {
    await fetch(apiUrl(`/api/photos/${id}`), { method: 'DELETE' });
    set((state) => ({ photos: state.photos.filter((p) => p.id !== id) }));
  },

  addAnnouncement: async (announcement) => {
    const res = await fetch(apiUrl('/api/announcements'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(announcement),
    });
    const created = await res.json();
    set((state) => ({ announcements: [created, ...state.announcements] }));
  },

  updateAnnouncement: async (id, updates) => {
    const res = await fetch(apiUrl(`/api/announcements/${id}`), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const updated = await res.json();
    set((state) => ({
      announcements: state.announcements.map((a) => (a.id === id ? updated : a)),
    }));
  },

  deleteAnnouncement: async (id) => {
    await fetch(apiUrl(`/api/announcements/${id}`), { method: 'DELETE' });
    set((state) => ({ announcements: state.announcements.filter((a) => a.id !== id) }));
  },

  addTeacher: async (teacher) => {
    const res = await fetch(apiUrl('/api/teachers'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(teacher),
    });
    const created = await res.json();
    set((state) => ({ teachers: [...state.teachers, created] }));
  },

  updateTeacher: async (id, updates) => {
    const res = await fetch(apiUrl(`/api/teachers/${id}`), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const updated = await res.json();
    set((state) => ({
      teachers: state.teachers.map((t) => (t.id === id ? updated : t)),
    }));
  },

  deleteTeacher: async (id) => {
    await fetch(apiUrl(`/api/teachers/${id}`), { method: 'DELETE' });
    set((state) => ({ teachers: state.teachers.filter((t) => t.id !== id) }));
  },

  addInquiry: async (inquiry) => {
    const res = await fetch(apiUrl('/api/inquiries'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...inquiry,
        date: new Date().toISOString().split('T')[0],
        status: 'pending'
      }),
    });
    const created = await res.json();
    set((state) => ({ inquiries: [created, ...state.inquiries] }));
  },

  updateInquiryStatus: async (id, status) => {
    const res = await fetch(apiUrl(`/api/inquiries/${id}`), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    const updated = await res.json();
    set((state) => ({
      inquiries: state.inquiries.map((i) => (i.id === id ? updated : i)),
    }));
  },

  deleteInquiry: async (id) => {
    await fetch(apiUrl(`/api/inquiries/${id}`), { method: 'DELETE' });
    set((state) => ({ inquiries: state.inquiries.filter((i) => i.id !== id) }));
  },
}));