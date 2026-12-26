import { create } from 'zustand';
import { Course, Lesson, Achievement, Statistics, CommunityPost, Notification } from '@/types';

interface AppState {
  courses: Course[];
  myCourses: Course[];
  lessons: Lesson[];
  achievements: Achievement[];
  statistics: Statistics | null;
  communityPosts: CommunityPost[];
  notifications: Notification[];
  unreadNotifications: number;

  setCourses: (courses: Course[]) => void;
  setMyCourses: (courses: Course[]) => void;
  setLessons: (lessons: Lesson[]) => void;
  setAchievements: (achievements: Achievement[]) => void;
  setStatistics: (statistics: Statistics) => void;
  setCommunityPosts: (posts: CommunityPost[]) => void;
  setNotifications: (notifications: Notification[]) => void;
  markNotificationAsRead: (notificationId: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  courses: [],
  myCourses: [],
  lessons: [],
  achievements: [],
  statistics: null,
  communityPosts: [],
  notifications: [],
  unreadNotifications: 0,

  setCourses: (courses) => set({ courses }),
  setMyCourses: (myCourses) => set({ myCourses }),
  setLessons: (lessons) => set({ lessons }),
  setAchievements: (achievements) => set({ achievements }),
  setStatistics: (statistics) => set({ statistics }),
  setCommunityPosts: (communityPosts) => set({ communityPosts }),

  setNotifications: (notifications) => set({
    notifications,
    unreadNotifications: notifications.filter(n => !n.read).length,
  }),

  markNotificationAsRead: (notificationId) => set((state) => {
    const notifications = state.notifications.map(n =>
      n.id === notificationId ? { ...n, read: true } : n
    );
    return {
      notifications,
      unreadNotifications: notifications.filter(n => !n.read).length,
    };
  }),
}));
