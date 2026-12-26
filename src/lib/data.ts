import { apiDelete, apiGet, apiPost } from './api';
import type { AdmissionApplication, AttendanceRecord, Book, FeeBill, Notice, Student, Teacher, WebsiteConfig } from '../types';

// Per-entity data adapters: the only place that knows each endpoint's
// path/shape. Pages use useResource(key, adapter.list); when the API
// envelope changes (e.g. pagination), only this file changes.
const asArray = <T,>(v: T[] | unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

export const studentsApi = {
  list: async () => asArray<Student>(await apiGet<unknown>('/api/students')),
  create: (body: Record<string, unknown>) => apiPost<Student>('/api/students', body),
  remove: (id: string) => apiDelete<{ ok: boolean }>('/api/students', { id }),
};

export const teachersApi = {
  list: async () => asArray<Teacher>(await apiGet<unknown>('/api/teachers')),
  create: (body: Record<string, unknown>) => apiPost<Teacher>('/api/teachers', body),
};

export const feesApi = {
  list: async () => asArray<FeeBill>(await apiGet<unknown>('/api/fees')),
  create: (body: Record<string, unknown>) => apiPost<FeeBill>('/api/fees', body),
};

export const admissionsApi = {
  list: async () => asArray<AdmissionApplication>(await apiGet<unknown>('/api/admissions')),
  create: (body: Record<string, unknown>) => apiPost<AdmissionApplication>('/api/admissions', body),
};

export const attendanceApi = {
  list: async (date?: string, className?: string) => {
    const q = new URLSearchParams();
    if (date) q.set('date', date);
    if (className) q.set('class_name', className);
    const suffix = q.toString() ? `?${q}` : '';
    return asArray<AttendanceRecord>(await apiGet<unknown>(`/api/attendance${suffix}`));
  },
  save: (records: Record<string, unknown>[]) => apiPost<AttendanceRecord[]>('/api/attendance', { records }),
};

export const booksApi = {
  list: async () => asArray<Book>(await apiGet<unknown>('/api/books')),
  create: (body: Record<string, unknown>) => apiPost<Book>('/api/books', body),
};

export const noticesApi = {
  list: async () => asArray<Notice>(await apiGet<unknown>('/api/notices')),
  create: (body: Record<string, unknown>) => apiPost<Notice>('/api/notices', body),
};

export const websiteApi = {
  get: () => apiGet<WebsiteConfig>('/api/website'),
  save: (config: WebsiteConfig) => apiPost<WebsiteConfig>('/api/website', config),
};
