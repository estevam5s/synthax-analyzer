export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'teacher';
  avatar_url?: string;
  created_at: string;
  updated_at?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  teacher_id: string;
  teacher_name: string;
  thumbnail_url?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration_hours: number;
  students_count: number;
  rating: number;
  created_at: string;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  description: string;
  video_url?: string;
  content: string;
  order: number;
  duration_minutes: number;
  is_completed: boolean;
  created_at: string;
}

export interface Progress {
  id: string;
  user_id: string;
  course_id: string;
  lesson_id: string;
  completed: boolean;
  progress_percentage: number;
  time_spent_minutes: number;
  last_accessed: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  unlocked: boolean;
  unlocked_at?: string;
  category: 'learning' | 'streak' | 'social' | 'mastery';
}

export interface Statistics {
  total_courses: number;
  completed_courses: number;
  total_lessons: number;
  completed_lessons: number;
  total_time_minutes: number;
  current_streak: number;
  longest_streak: number;
  total_points: number;
  achievements_unlocked: number;
  rank: string;
}

export interface CommunityPost {
  id: string;
  user_id: string;
  user_name: string;
  user_avatar?: string;
  content: string;
  code_snippet?: string;
  language?: string;
  likes_count: number;
  comments_count: number;
  is_liked: boolean;
  created_at: string;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  user_name: string;
  user_avatar?: string;
  content: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'course' | 'achievement' | 'social' | 'reminder';
  read: boolean;
  created_at: string;
  action_url?: string;
}

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  MyClasses: undefined;
  Statistics: undefined;
  Community: undefined;
  Achievements: undefined;
};

export type DrawerParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
  CourseDetails: { courseId: string };
  LessonPlayer: { lessonId: string; courseId: string };
  EditProfile: undefined;
  Notifications: undefined;
  Search: undefined;
  Favorites: undefined;
  History: undefined;
  Help: undefined;
  About: undefined;
};
