import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { statisticsService } from '@/services/statisticsService';

const achievementIcons: any = {
  learning: 'book',
  streak: 'flame',
  social: 'people',
  mastery: 'trophy',
};

const achievementColors: any = {
  learning: '#3b82f6',
  streak: '#ef4444',
  social: '#10b981',
  mastery: '#f59e0b',
};

export default function AchievementsScreen() {
  const user = useAuthStore((state) => state.user);
  const { achievements, setAchievements } = useAppStore();

  useEffect(() => {
    if (user) {
      statisticsService.getUserAchievements(user.id).then(setAchievements);
    }
  }, [user]);

  const renderAchievement = ({ item, index }: any) => (
    <Animatable.View animation="fadeInUp" delay={index * 100}>
      <Card style={[styles.achievementCard, !item.unlocked && styles.lockedCard]}>
        <View style={[styles.iconContainer, { backgroundColor: achievementColors[item.category] + (item.unlocked ? '' : '20') }]}>
          <Ionicons
            name={achievementIcons[item.category]}
            size={32}
            color={item.unlocked ? '#fff' : achievementColors[item.category]}
          />
        </View>
        <View style={styles.achievementInfo}>
          <Text style={[styles.achievementTitle, !item.unlocked && styles.lockedText]}>{item.title}</Text>
          <Text style={styles.achievementDesc}>{item.description}</Text>
          <View style={styles.pointsContainer}>
            <Ionicons name="star" size={16} color="#f59e0b" />
            <Text style={styles.pointsText}>{item.points} pontos</Text>
          </View>
        </View>
        {item.unlocked && (
          <View style={styles.unlockedBadge}>
            <Ionicons name="checkmark-circle" size={28} color="#10b981" />
          </View>
        )}
        {!item.unlocked && (
          <View style={styles.lockedBadge}>
            <Ionicons name="lock-closed" size={24} color="#64748b" />
          </View>
        )}
      </Card>
    </Animatable.View>
  );

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalPoints = achievements.filter((a) => a.unlocked).reduce((sum, a) => sum + a.points, 0);

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <FlatList
          data={achievements}
          renderItem={renderAchievement}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <>
              <Card variant="gradient" style={styles.statsCard}>
                <View style={styles.statItem}>
                  <Ionicons name="trophy" size={40} color="#f59e0b" />
                  <View style={styles.statInfo}>
                    <Text style={styles.statValue}>{unlockedCount}/{achievements.length}</Text>
                    <Text style={styles.statLabel}>Conquistas Desbloqueadas</Text>
                  </View>
                </View>
                <View style={styles.divider} />
                <View style={styles.statItem}>
                  <Ionicons name="star" size={40} color="#f59e0b" />
                  <View style={styles.statInfo}>
                    <Text style={styles.statValue}>{totalPoints}</Text>
                    <Text style={styles.statLabel}>Pontos Totais</Text>
                  </View>
                </View>
              </Card>

              <View style={styles.categoryFilter}>
                <Text style={styles.categoryTitle}>Todas as Conquistas</Text>
              </View>
            </>
          }
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  list: { padding: 20, gap: 16 },
  statsCard: { paddingVertical: 24, marginBottom: 8 },
  statItem: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 8 },
  statInfo: { flex: 1 },
  statValue: { fontSize: 32, fontWeight: '800', color: '#fff' },
  statLabel: { fontSize: 14, color: '#94a3b8', marginTop: 4 },
  divider: { height: 1, backgroundColor: '#334155', marginVertical: 16 },
  categoryFilter: { marginBottom: 8 },
  categoryTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  achievementCard: { flexDirection: 'row', padding: 16, gap: 16, alignItems: 'center' },
  lockedCard: { opacity: 0.6 },
  iconContainer: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  achievementInfo: { flex: 1 },
  achievementTitle: { fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 4 },
  lockedText: { color: '#64748b' },
  achievementDesc: { fontSize: 14, color: '#94a3b8', marginBottom: 8 },
  pointsContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  pointsText: { fontSize: 12, color: '#f59e0b', fontWeight: '600' },
  unlockedBadge: {},
  lockedBadge: {},
});
