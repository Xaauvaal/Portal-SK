
export interface UserAccount {
    username: string;
    password: string;
    photoUrl?: string;
    className?: string;
    role?: 'student' | 'admin';
}

export interface QAItem {
  id: number;
  question: string;
  askedBy: string; // username
  askedAt: string; // ISO date string
  answer: string | null;
  answeredBy: string | null; // 'Admin'
  answeredAt: string | null; // ISO date string
  status: 'unanswered' | 'pending' | 'completed';
}

export interface QANotification {
    id: string;
    type: 'new_question' | 'answered';
    questionId: number;
    message: string;
    recipient: 'admin' | string; // 'admin' or a student's username
    read: boolean;
    timestamp: string; // ISO date string
}

export interface Lecturer {
  id: number;
  name: string;
  nip: string;
  photoUrl: string;
  email: string;
}

export interface ScheduleItem {
  id: string;
  day: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat';
  time: string;
  course: string;
  courseCode: string;
  lecturer: string;
  room: string;
  credits: number;
}

export interface DocumentRequirement {
  id: number;
  title: string;
  description: string;
  url: string;
}

export interface CalendarEvent {
  id: number;
  date: string;
  description: string;
  category: 'Akademik' | 'Libur' | 'Penting';
}