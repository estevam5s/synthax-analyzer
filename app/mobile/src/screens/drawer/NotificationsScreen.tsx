import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';

const mockNotifications = [
  { id: '1', title: 'Nova aula disponível', message: 'Confira a nova aula de Algoritmos Avançados', type: 'course', read: false, time: '5 min atrás' },
  { id: '2', title: 'Conquista desbloqueada!', message: 'Você ganhou a conquista "Primeira Aula"', type: 'achievement', read: false, time: '1h atrás' },
  { id: '3', title: 'Comentário em sua publicação', message: 'João comentou: "Excelente explicação!"', type: 'social', read: true, time: '2h atrás' },
];

export default function NotificationsScreen() {
  const renderNotification = ({ item }: any) => (
    <TouchableOpacity>
      <Card style={[styles.notificationCard, !item.read && styles.unreadCard]}>
        <View style={[styles.iconContainer, styles[`icon_${item.type}`]]}>
          <Ionicons name={item.type === 'course' ? 'book' : item.type === 'achievement' ? 'trophy' : 'chatbubble'} size={24} color="#fff" />
        </View>
        <View style={styles.notificationContent}>
          <Text style={styles.notificationTitle}>{item.title}</Text>
          <Text style={styles.notificationMessage}>{item.message}</Text>
          <Text style={styles.notificationTime}>{item.time}</Text>
        </View>
        {!item.read && <View style={styles.unreadBadge} />}
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <FlatList
          data={mockNotifications}
          renderItem={renderNotification}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  list: { padding: 20, gap: 12 },
  notificationCard: { flexDirection: 'row', padding: 16, gap: 12, alignItems: 'flex-start' },
  unreadCard: { backgroundColor: '#1e40af10', borderLeftWidth: 3, borderLeftColor: '#3b82f6' },
  iconContainer: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  icon_course: { backgroundColor: '#3b82f6' },
  icon_achievement: { backgroundColor: '#f59e0b' },
  icon_social: { backgroundColor: '#10b981' },
  notificationContent: { flex: 1 },
  notificationTitle: { fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 4 },
  notificationMessage: { fontSize: 14, color: '#94a3b8', marginBottom: 6, lineHeight: 20 },
  notificationTime: { fontSize: 12, color: '#64748b' },
  unreadBadge: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#3b82f6' },
});
