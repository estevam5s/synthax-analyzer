import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { statisticsService } from '@/services/statisticsService';
import { courseService } from '@/services/courseService';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ navigation }: any) {
  const user = useAuthStore((state) => state.user);
  const { statistics, setStatistics, myCourses, setMyCourses } = useAppStore();
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    if (!user) return;

    try {
      const [stats, courses] = await Promise.all([
        statisticsService.getUserStatistics(user.id),
        courseService.getMyCourses(user.id),
      ]);

      setStatistics(stats);
      setMyCourses(courses);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const StatCard = ({ icon, title, value, color, onPress }: any) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.statCardContainer}>
      <LinearGradient colors={[color, color + 'dd']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.statCard}>
        <Ionicons name={icon} size={28} color="#fff" />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statTitle}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3b82f6" />}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>{getGreeting()},</Text>
              <Text style={styles.userName}>{user?.name?.split(' ')[0] || 'Usuário'}</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.getParent()?.navigate('Notifications')}>
              <View style={styles.notificationButton}>
                <Ionicons name="notifications-outline" size={24} color="#fff" />
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationBadgeText}>3</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {/* Streak Card */}
          <Animatable.View animation="fadeIn" delay={100}>
            <Card variant="gradient" style={styles.streakCard}>
              <View style={styles.streakContent}>
                <View style={styles.streakIcon}>
                  <Ionicons name="flame" size={40} color="#f59e0b" />
                </View>
                <View style={styles.streakInfo}>
                  <Text style={styles.streakDays}>{statistics?.current_streak || 0} dias</Text>
                  <Text style={styles.streakLabel}>Sequência Atual</Text>
                </View>
                <View style={styles.streakRecord}>
                  <Ionicons name="trophy" size={20} color="#fbbf24" />
                  <Text style={styles.streakRecordText}>Recorde: {statistics?.longest_streak || 0}</Text>
                </View>
              </View>
            </Card>
          </Animatable.View>

          {/* Stats Grid */}
          <Animatable.View animation="fadeInUp" delay={200} style={styles.statsGrid}>
            <StatCard
              icon="book"
              title="Cursos"
              value={statistics?.total_courses || 0}
              color="#3b82f6"
              onPress={() => navigation.navigate('MyClasses')}
            />
            <StatCard
              icon="checkmark-circle"
              title="Completos"
              value={statistics?.completed_lessons || 0}
              color="#10b981"
              onPress={() => navigation.navigate('Statistics')}
            />
            <StatCard
              icon="time"
              title="Horas"
              value={Math.round((statistics?.total_time_minutes || 0) / 60)}
              color="#8b5cf6"
              onPress={() => navigation.navigate('Statistics')}
            />
            <StatCard
              icon="star"
              title="Pontos"
              value={statistics?.total_points || 0}
              color="#f59e0b"
              onPress={() => navigation.navigate('Achievements')}
            />
          </Animatable.View>

          {/* Continue Learning */}
          <Animatable.View animation="fadeInUp" delay={300}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Continue Aprendendo</Text>
              <TouchableOpacity onPress={() => navigation.navigate('MyClasses')}>
                <Text style={styles.seeAllText}>Ver todos</Text>
              </TouchableOpacity>
            </View>

            {myCourses.length > 0 ? (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.coursesScroll}>
                {myCourses.slice(0, 5).map((course, index) => (
                  <Animatable.View key={course.id} animation="fadeInRight" delay={100 * index}>
                    <Card style={styles.courseCard}>
                      <View style={styles.courseHeader}>
                        <View style={styles.courseThumbnail}>
                          <Ionicons name="code-slash" size={30} color="#3b82f6" />
                        </View>
                        <View style={styles.courseLevel}>
                          <Text style={styles.courseLevelText}>{course.difficulty}</Text>
                        </View>
                      </View>
                      <Text style={styles.courseTitle} numberOfLines={2}>
                        {course.title}
                      </Text>
                      <Text style={styles.courseTeacher} numberOfLines={1}>
                        {course.teacher_name}
                      </Text>
                      <View style={styles.courseProgress}>
                        <View style={styles.progressBar}>
                          <View style={[styles.progressFill, { width: '45%' }]} />
                        </View>
                        <Text style={styles.progressText}>45%</Text>
                      </View>
                    </Card>
                  </Animatable.View>
                ))}
              </ScrollView>
            ) : (
              <Card style={styles.emptyCard}>
                <Ionicons name="school-outline" size={48} color="#64748b" />
                <Text style={styles.emptyText}>Nenhum curso iniciado</Text>
                <TouchableOpacity onPress={() => navigation.getParent()?.navigate('Search')}>
                  <Text style={styles.emptyLink}>Explorar cursos</Text>
                </TouchableOpacity>
              </Card>
            )}
          </Animatable.View>

          {/* Quick Actions */}
          <Animatable.View animation="fadeInUp" delay={400}>
            <Text style={styles.sectionTitle}>Ações Rápidas</Text>
            <View style={styles.quickActions}>
              <TouchableOpacity style={styles.quickActionCard} onPress={() => navigation.getParent()?.navigate('Search')}>
                <LinearGradient colors={['#3b82f6', '#2563eb']} style={styles.quickActionGradient}>
                  <Ionicons name="search" size={24} color="#fff" />
                  <Text style={styles.quickActionText}>Buscar Cursos</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionCard} onPress={() => navigation.navigate('Community')}>
                <LinearGradient colors={['#10b981', '#059669']} style={styles.quickActionGradient}>
                  <Ionicons name="people" size={24} color="#fff" />
                  <Text style={styles.quickActionText}>Comunidade</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionCard} onPress={() => navigation.getParent()?.navigate('Help')}>
                <LinearGradient colors={['#8b5cf6', '#7c3aed']} style={styles.quickActionGradient}>
                  <Ionicons name="help-circle" size={24} color="#fff" />
                  <Text style={styles.quickActionText}>Ajuda</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionCard} onPress={() => navigation.getParent()?.navigate('Favorites')}>
                <LinearGradient colors={['#ef4444', '#dc2626']} style={styles.quickActionGradient}>
                  <Ionicons name="heart" size={24} color="#fff" />
                  <Text style={styles.quickActionText}>Favoritos</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </Animatable.View>

          {/* Achievements Preview */}
          <Animatable.View animation="fadeInUp" delay={500} style={styles.achievementsPreview}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Conquistas Recentes</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Achievements')}>
                <Text style={styles.seeAllText}>Ver todas</Text>
              </TouchableOpacity>
            </View>
            <Card style={styles.achievementsCard}>
              <View style={styles.achievementItem}>
                <Ionicons name="trophy" size={40} color="#f59e0b" />
                <View style={styles.achievementInfo}>
                  <Text style={styles.achievementTitle}>Primeira Aula</Text>
                  <Text style={styles.achievementDesc}>Complete sua primeira aula</Text>
                </View>
                <Ionicons name="checkmark-circle" size={24} color="#10b981" />
              </View>
            </Card>
          </Animatable.View>

          <View style={{ height: 20 }} />
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  greeting: { fontSize: 16, color: '#94a3b8' },
  userName: { fontSize: 28, fontWeight: '800', color: '#fff', marginTop: 4 },
  notificationButton: { position: 'relative' },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  streakCard: { marginHorizontal: 20, marginBottom: 20 },
  streakContent: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  streakIcon: { },
  streakInfo: { flex: 1 },
  streakDays: { fontSize: 32, fontWeight: '800', color: '#fff' },
  streakLabel: { fontSize: 14, color: '#94a3b8' },
  streakRecord: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  streakRecordText: { fontSize: 12, color: '#fbbf24', fontWeight: '600' },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  statCardContainer: { width: (width - 52) / 2 },
  statCard: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    gap: 8,
  },
  statValue: { fontSize: 32, fontWeight: '800', color: '#fff' },
  statTitle: { fontSize: 12, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', fontWeight: '600' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#fff' },
  seeAllText: { color: '#3b82f6', fontSize: 14, fontWeight: '600' },
  coursesScroll: { paddingLeft: 20 },
  courseCard: { width: 240, marginRight: 16, padding: 16 },
  courseHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  courseThumbnail: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#1e40af20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseLevel: {
    backgroundColor: '#334155',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    height: 24,
  },
  courseLevelText: { fontSize: 10, color: '#94a3b8', textTransform: 'uppercase', fontWeight: '600' },
  courseTitle: { fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 4 },
  courseTeacher: { fontSize: 14, color: '#94a3b8', marginBottom: 12 },
  courseProgress: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  progressBar: { flex: 1, height: 6, backgroundColor: '#334155', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#3b82f6', borderRadius: 3 },
  progressText: { fontSize: 12, color: '#94a3b8', fontWeight: '600', minWidth: 35 },
  emptyCard: { marginHorizontal: 20, alignItems: 'center', paddingVertical: 40 },
  emptyText: { fontSize: 16, color: '#64748b', marginTop: 12, marginBottom: 8 },
  emptyLink: { color: '#3b82f6', fontSize: 14, fontWeight: '600' },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginTop: 16,
    marginBottom: 24,
  },
  quickActionCard: { width: (width - 52) / 2, borderRadius: 16, overflow: 'hidden' },
  quickActionGradient: { padding: 20, alignItems: 'center', gap: 8 },
  quickActionText: { fontSize: 14, fontWeight: '600', color: '#fff' },
  achievementsPreview: { paddingHorizontal: 20 },
  achievementsCard: { padding: 16 },
  achievementItem: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  achievementInfo: { flex: 1 },
  achievementTitle: { fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 2 },
  achievementDesc: { fontSize: 14, color: '#94a3b8' },
});
