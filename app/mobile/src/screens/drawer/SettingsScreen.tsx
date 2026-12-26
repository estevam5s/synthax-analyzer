import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [sound, setSound] = useState(false);

  const SettingItem = ({ icon, title, subtitle, value, onValueChange, type = 'switch' }: any) => (
    <View style={styles.settingItem}>
      <Ionicons name={icon} size={24} color="#3b82f6" />
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      {type === 'switch' ? (
        <Switch value={value} onValueChange={onValueChange} trackColor={{ false: '#334155', true: '#3b82f6' }} />
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#64748b" />
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.sectionTitle}>Preferências</Text>
          <Card style={styles.card}>
            <SettingItem icon="notifications-outline" title="Notificações" subtitle="Receber alertas e lembretes" value={notifications} onValueChange={setNotifications} />
            <View style={styles.divider} />
            <SettingItem icon="moon-outline" title="Modo Escuro" subtitle="Tema escuro ativado" value={darkMode} onValueChange={setDarkMode} />
            <View style={styles.divider} />
            <SettingItem icon="volume-high-outline" title="Sons" subtitle="Efeitos sonoros" value={sound} onValueChange={setSound} />
          </Card>

          <Text style={styles.sectionTitle}>Conta</Text>
          <Card style={styles.card}>
            <SettingItem icon="key-outline" title="Alterar Senha" type="button" />
            <View style={styles.divider} />
            <SettingItem icon="language-outline" title="Idioma" subtitle="Português (Brasil)" type="button" />
          </Card>

          <Text style={styles.sectionTitle}>Sobre</Text>
          <Card style={styles.card}>
            <SettingItem icon="information-circle-outline" title="Versão" subtitle="1.0.0" type="button" />
            <View style={styles.divider} />
            <SettingItem icon="document-text-outline" title="Termos de Uso" type="button" />
            <View style={styles.divider} />
            <SettingItem icon="shield-checkmark-outline" title="Política de Privacidade" type="button" />
          </Card>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  content: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#94a3b8', marginBottom: 12, marginTop: 12, textTransform: 'uppercase', letterSpacing: 1 },
  card: { padding: 0, marginBottom: 8 },
  settingItem: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16 },
  settingText: { flex: 1 },
  settingTitle: { fontSize: 16, fontWeight: '600', color: '#fff', marginBottom: 2 },
  settingSubtitle: { fontSize: 13, color: '#64748b' },
  divider: { height: 1, backgroundColor: '#334155', marginHorizontal: 16 },
});
