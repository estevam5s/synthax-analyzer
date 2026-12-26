import { supabase } from '@/config/supabase';
import { Course, Lesson, Progress } from '@/types';

export const courseService = {
  async getAllCourses(): Promise<Course[]> {
    const { data, error } = await supabase
      .from('courses')
      .select(`
        *,
        profiles!courses_teacher_id_fkey (name)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data.map(course => ({
      ...course,
      teacher_name: course.profiles?.name || 'Unknown',
    }));
  },

  async getMyCourses(userId: string): Promise<Course[]> {
    const { data, error } = await supabase
      .from('enrollments')
      .select(`
        *,
        courses (
          *,
          profiles!courses_teacher_id_fkey (name)
        )
      `)
      .eq('user_id', userId);

    if (error) throw error;

    return data.map(enrollment => ({
      ...enrollment.courses,
      teacher_name: enrollment.courses.profiles?.name || 'Unknown',
    }));
  },

  async getCourseById(courseId: string): Promise<Course> {
    const { data, error } = await supabase
      .from('courses')
      .select(`
        *,
        profiles!courses_teacher_id_fkey (name)
      `)
      .eq('id', courseId)
      .single();

    if (error) throw error;

    return {
      ...data,
      teacher_name: data.profiles?.name || 'Unknown',
    };
  },

  async getCourseLessons(courseId: string, userId: string): Promise<Lesson[]> {
    const { data, error } = await supabase
      .from('lessons')
      .select(`
        *,
        progress!left (completed)
      `)
      .eq('course_id', courseId)
      .eq('progress.user_id', userId)
      .order('order', { ascending: true });

    if (error) throw error;

    return data.map(lesson => ({
      ...lesson,
      is_completed: lesson.progress?.[0]?.completed || false,
    }));
  },

  async enrollCourse(userId: string, courseId: string): Promise<void> {
    const { error } = await supabase
      .from('enrollments')
      .insert({
        user_id: userId,
        course_id: courseId,
      });

    if (error) throw error;
  },

  async updateProgress(userId: string, lessonId: string, courseId: string, completed: boolean, timeSpent: number): Promise<void> {
    const { error } = await supabase
      .from('progress')
      .upsert({
        user_id: userId,
        lesson_id: lessonId,
        course_id: courseId,
        completed,
        time_spent_minutes: timeSpent,
        last_accessed: new Date().toISOString(),
      });

    if (error) throw error;
  },

  async getCourseProgress(userId: string, courseId: string): Promise<Progress[]> {
    const { data, error } = await supabase
      .from('progress')
      .select('*')
      .eq('user_id', userId)
      .eq('course_id', courseId);

    if (error) throw error;
    return data;
  },
};
