export interface Student {
  id: string;
  student_id: string;
  name: string;
  class_name: string;
  section: string;
  roll_no: string;
  guardian: string;
  phone: string;
  blood_group: string;
  status: 'Active' | 'Inactive' | 'Graduated';
  address: string;
  attendance_rate: number;
  admitted_date?: string;
  avatar_color?: string;
}

export interface Teacher {
  id: string;
  teacher_id: string;
  name: string;
  subject: string;
  phone: string;
  email: string;
  qualification: string;
  classes: string;
  status: 'Active' | 'On Leave' | 'Inactive';
}

export interface AttendanceRecord {
  id?: string;
  date: string;
  student_id: string;
  status: 'present' | 'absent' | 'late' | 'leave';
  remark?: string;
  period?: string;
}

export interface FeeBill {
  id: string;
  student_id: string;
  student_name: string;
  class_name: string;
  bill_no: string;
  month: string;
  total_amount: number;
  paid_amount: number;
  status: 'Paid' | 'Unpaid' | 'Partial';
  due_date: string;
  scholarship_discount?: number;
}

export interface AdmissionApplication {
  id: string;
  applicant_name: string;
  grade_applying: string;
  guardian_name: string;
  phone: string;
  email: string;
  address: string;
  stage: 'Applied' | 'Verified' | 'Assessment' | 'Offered' | 'Enrolled' | 'Rejected';
  submitted_date: string;
  notes?: string;
}

export interface Notice {
  id: string;
  title: string;
  category: 'General' | 'Exam' | 'Holiday' | 'Urgent' | 'Academic';
  content: string;
  target_audience: 'All' | 'Students' | 'Parents' | 'Teachers';
  publish_date: string;
  priority: 'High' | 'Normal' | 'Low';
}

export interface Book {
  id: string;
  book_code: string;
  title: string;
  author: string;
  category: string;
  total_copies: number;
  available_copies: number;
}

export interface WebsiteConfig {
  id?: string;
  school_name: string;
  tagline: string;
  primary_color: string;
  hero_title: string;
  hero_subtitle: string;
  hero_bg_image: string;
  principal_name: string;
  principal_message: string;
  principal_photo: string;
  features: { title: string; desc: string; icon: string }[];
  gallery: { title: string; url: string }[];
  contact_phone: string;
  contact_email: string;
  address: string;
  announcement_banner: string;
  show_admission_cta: boolean;
}

export interface FeatureItem {
  id: number;
  nameEn: string;
  nameNp: string;
  category: string;
  route: string;
  subTab?: string;
  backendSupported: boolean;
  desc: string;
}
