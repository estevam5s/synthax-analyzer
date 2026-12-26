import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export default function SearchScreen() {
  const [search, setSearch] = useState('');

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <View style={styles.searchContainer}>
          <Input placeholder="Buscar cursos..." value={search} onChangeText={setSearch} icon="search-outline" />
        </View>
        <Card style={styles.emptyCard}>
          <Ionicons name="search" size={64} color="#64748b" />
          <Text style={styles.emptyText}>Digite para buscar cursos</Text>
        </Card>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  searchContainer: { padding: 20 },
  emptyCard: { alignItems: 'center', paddingVertical: 60, margin: 20 },
  emptyText: { fontSize: 16, color: '#64748b', marginTop: 16 },
});
