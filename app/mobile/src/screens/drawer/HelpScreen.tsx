import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';

const helpTopics = [
  { icon: 'book-outline', title: 'Como começar', desc: 'Guia para iniciantes' },
  { icon: 'help-circle-outline', title: 'FAQ', desc: 'Perguntas frequentes' },
  { icon: 'mail-outline', title: 'Contato', desc: 'Entre em contato conosco' },
  { icon: 'chatbubbles-outline', title: 'Chat ao vivo', desc: 'Suporte em tempo real' },
];

export default function HelpScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <ScrollView contentContainerStyle={styles.content}>
          {helpTopics.map((topic, index) => (
            <TouchableOpacity key={index}>
              <Card style={styles.topicCard}>
                <View style={styles.iconContainer}>
                  <Ionicons name={topic.icon as any} size={28} color="#3b82f6" />
                </View>
                <View style={styles.topicInfo}>
                  <Text style={styles.topicTitle}>{topic.title}</Text>
                  <Text style={styles.topicDesc}>{topic.desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#64748b" />
              </Card>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  content: { padding: 20, gap: 12 },
  topicCard: { flexDirection: 'row', padding: 16, gap: 16, alignItems: 'center' },
  iconContainer: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#1e40af20', alignItems: 'center', justifyContent: 'center' },
  topicInfo: { flex: 1 },
  topicTitle: { fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 4 },
  topicDesc: { fontSize: 14, color: '#94a3b8' },
});
