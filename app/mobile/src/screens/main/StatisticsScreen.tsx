import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { statisticsService } from '@/services/statisticsService';

export default function StatisticsScreen() {
  const user = useAuthStore((state) => state.user);
  const { statistics, setStatistics } = useAppStore();

  useEffect(() => {
    if (user) {
      statisticsService.getUserStatistics(user.id).then(setStatistics);
    }
  }, [user]);

  const StatCard = ({ icon, title, value, subtitle, color }: any) => (
    <Card style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={28} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
      {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
    </Card>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Card variant="gradient" style={styles.rankCard}>
            <Ionicons name="trophy" size={48} color="#f59e0b" />
            <Text style={styles.rankTitle}>Sua Classificação</Text>
            <Text style={styles.rankValue}>{statistics?.rank || 'Iniciante'}</Text>
            <Text style={styles.rankPoints}>{statistics?.total_points || 0} pontos</Text>
          </Card>

          <View style={styles.statsGrid}>
            <StatCard icon="book" title="Total de Cursos" value={statistics?.total_courses || 0} subtitle="Cursos iniciados" color="#3b82f6" />
            <StatCard icon="checkmark-done" title="Completos" value={statistics?.completed_courses || 0} subtitle="Cursos finalizados" color="#10b981" />
            <StatCard icon="document-text" title="Aulas Totais" value={statistics?.total_lessons || 0} subtitle="Aulas assistidas" color="#8b5cf6" />
            <StatCard icon="checkmark-circle" title="Aulas Concluídas" value={statistics?.completed_lessons || 0} subtitle="Lições finalizadas" color="#06b6d4" />
            <StatCard icon="time" title="Tempo Total" value={`${Math.round((statistics?.total_time_minutes || 0) / 60)}h`} subtitle="Horas estudadas" color="#f59e0b" />
            <StatCard icon="flame" title="Sequência Atual" value={`${statistics?.current_streak || 0} dias`} subtitle="Dias consecutivos" color="#ef4444" />
          </View>

          <Text style={styles.sectionTitle}>Progresso Semanal</Text>
          <Card style={styles.chartCard}>
            <View style={styles.chartPlaceholder}>
              <Ionicons name="bar-chart" size={64} color="#64748b" />
              <Text style={styles.chartText}>Gráfico de progresso em breve</Text>
            </View>
          </Card>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  scrollContent: { padding: 20, gap: 20 },
  rankCard: { alignItems: 'center', paddingVertical: 32 },
  rankTitle: { fontSize: 16, color: '#94a3b8', marginTop: 12, marginBottom: 8 },
  rankValue: { fontSize: 32, fontWeight: '800', color: '#fff' },
  rankPoints: { fontSize: 14, color: '#94a3b8', marginTop: 4 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statCard: { flex: 1, minWidth: '47%', padding: 16, alignItems: 'center' },
  statIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  statValue: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 4 },
  statTitle: { fontSize: 14, fontWeight: '600', color: '#e2e8f0', textAlign: 'center' },
  statSubtitle: { fontSize: 12, color: '#64748b', marginTop: 4, textAlign: 'center' },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#fff', marginTop: 10 },
  chartCard: { padding: 20, minHeight: 200 },
  chartPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  chartText: { fontSize: 14, color: '#64748b', marginTop: 12 },
});
