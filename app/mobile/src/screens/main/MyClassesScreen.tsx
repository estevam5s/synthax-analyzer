import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { courseService } from '@/services/courseService';

export default function MyClassesScreen({ navigation }: any) {
  const user = useAuthStore((state) => state.user);
  const { myCourses, setMyCourses } = useAppStore();
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'inProgress' | 'completed'>('all');

  const loadCourses = async () => {
    if (!user) return;
    try {
      const courses = await courseService.getMyCourses(user.id);
      setMyCourses(courses);
    } catch (error) {
      console.error('Error loading courses:', error);
    }
  };

  useEffect(() => { loadCourses(); }, [user]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCourses();
    setRefreshing(false);
  };

  const renderCourse = ({ item }: any) => (
    <Card style={styles.courseCard}>
      <View style={styles.courseHeader}>
        <View style={styles.courseThumbnail}>
          <Ionicons name="code-slash" size={32} color="#3b82f6" />
        </View>
        <View style={styles.courseInfo}>
          <Text style={styles.courseTitle} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.courseTeacher}>{item.teacher_name}</Text>
          <View style={styles.courseMeta}>
            <Ionicons name="time-outline" size={14} color="#64748b" />
            <Text style={styles.metaText}>{item.duration_hours}h</Text>
            <Ionicons name="star" size={14} color="#f59e0b" />
            <Text style={styles.metaText}>{item.rating}</Text>
          </View>
        </View>
      </View>
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '60%' }]} />
        </View>
        <Text style={styles.progressText}>60%</Text>
      </View>
      <TouchableOpacity style={styles.continueButton}>
        <Text style={styles.continueText}>Continuar Aprendendo</Text>
        <Ionicons name="arrow-forward" size={20} color="#fff" />
      </TouchableOpacity>
    </Card>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <View style={styles.filterContainer}>
          {['all', 'inProgress', 'completed'].map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterButton, filter === f && styles.filterButtonActive]}
              onPress={() => setFilter(f as any)}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
                {f === 'all' ? 'Todos' : f === 'inProgress' ? 'Em Progresso' : 'Completos'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <FlatList
          data={myCourses}
          renderItem={renderCourse}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3b82f6" />}
          ListEmptyComponent={
            <Card style={styles.emptyCard}>
              <Ionicons name="book-outline" size={64} color="#64748b" />
              <Text style={styles.emptyText}>Nenhum curso encontrado</Text>
            </Card>
          }
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  filterContainer: { flexDirection: 'row', padding: 20, gap: 12 },
  filterButton: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: '#1e293b', alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  filterButtonActive: { backgroundColor: '#3b82f6', borderColor: '#3b82f6' },
  filterText: { fontSize: 14, fontWeight: '600', color: '#94a3b8' },
  filterTextActive: { color: '#fff' },
  list: { padding: 20, paddingTop: 0, gap: 16 },
  courseCard: { padding: 16 },
  courseHeader: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  courseThumbnail: { width: 70, height: 70, borderRadius: 12, backgroundColor: '#1e40af20', alignItems: 'center', justifyContent: 'center' },
  courseInfo: { flex: 1 },
  courseTitle: { fontSize: 18, fontWeight: '700', color: '#fff', marginBottom: 4 },
  courseTeacher: { fontSize: 14, color: '#94a3b8', marginBottom: 8 },
  courseMeta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  metaText: { fontSize: 12, color: '#64748b', fontWeight: '600' },
  progressContainer: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  progressBar: { flex: 1, height: 8, backgroundColor: '#334155', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#3b82f6', borderRadius: 4 },
  progressText: { fontSize: 14, color: '#94a3b8', fontWeight: '700', minWidth: 40 },
  continueButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#3b82f6', paddingVertical: 14, borderRadius: 12 },
  continueText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  emptyCard: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 16, color: '#64748b', marginTop: 16 },
});
