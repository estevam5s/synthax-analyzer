import { supabase } from '@/config/supabase';
import { Statistics, Achievement } from '@/types';

export const statisticsService = {
  async getUserStatistics(userId: string): Promise<Statistics> {
    const { data, error } = await supabase
      .from('user_statistics')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;

    if (!data) {
      // Return default statistics if none exist
      return {
        total_courses: 0,
        completed_courses: 0,
        total_lessons: 0,
        completed_lessons: 0,
        total_time_minutes: 0,
        current_streak: 0,
        longest_streak: 0,
        total_points: 0,
        achievements_unlocked: 0,
        rank: 'Iniciante',
      };
    }

    return data;
  },

  async getUserAchievements(userId: string): Promise<Achievement[]> {
    const { data, error } = await supabase
      .from('achievements')
      .select(`
        *,
        user_achievements!left (unlocked_at)
      `)
      .eq('user_achievements.user_id', userId)
      .order('points', { ascending: false });

    if (error) throw error;

    return data.map(achievement => ({
      ...achievement,
      unlocked: !!achievement.user_achievements?.[0]?.unlocked_at,
      unlocked_at: achievement.user_achievements?.[0]?.unlocked_at,
    }));
  },

  async unlockAchievement(userId: string, achievementId: string): Promise<void> {
    const { error } = await supabase
      .from('user_achievements')
      .insert({
        user_id: userId,
        achievement_id: achievementId,
        unlocked_at: new Date().toISOString(),
      });

    if (error) throw error;
  },

  async updateStreak(userId: string): Promise<void> {
    await supabase.rpc('update_user_streak', { p_user_id: userId });
  },
};
