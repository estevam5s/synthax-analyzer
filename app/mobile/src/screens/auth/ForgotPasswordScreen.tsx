import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { supabase } from '@/config/supabase';

export default function ForgotPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleResetPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Erro', 'Por favor, insira seu email');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase());
      if (error) throw error;

      setSent(true);
      Alert.alert('Sucesso', 'Instruções de recuperação enviadas para seu email');
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Erro ao enviar email de recuperação');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Animatable.View animation="fadeInDown" duration={1000} style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <View style={styles.iconContainer}>
              <Ionicons name="key-outline" size={60} color="#3b82f6" />
            </View>
            <Text style={styles.title}>Recuperar Senha</Text>
            <Text style={styles.subtitle}>
              {sent
                ? 'Verifique seu email para redefinir sua senha'
                : 'Digite seu email para receber instruções de recuperação'}
            </Text>
          </Animatable.View>

          {!sent && (
            <Animatable.View animation="fadeInUp" duration={1000} delay={200} style={styles.formContainer}>
              <Input
                label="Email"
                placeholder="seu@email.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                icon="mail-outline"
              />

              <Button title="Enviar Instruções" onPress={handleResetPassword} loading={loading} />

              <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.backToLogin}>
                <Text style={styles.backToLoginText}>Voltar para o login</Text>
              </TouchableOpacity>
            </Animatable.View>
          )}

          {sent && (
            <Animatable.View animation="fadeIn" duration={1000} style={styles.successContainer}>
              <Ionicons name="checkmark-circle" size={80} color="#10b981" />
              <Button title="Voltar para o Login" onPress={() => navigation.navigate('Login')} />
            </Animatable.View>
          )}
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  scrollContent: { flexGrow: 1, padding: 24, paddingTop: 80, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 40 },
  backButton: { position: 'absolute', left: 0, top: 0 },
  iconContainer: { marginBottom: 20 },
  title: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 12 },
  subtitle: { fontSize: 16, color: '#94a3b8', textAlign: 'center', paddingHorizontal: 20 },
  formContainer: { gap: 20 },
  backToLogin: { alignItems: 'center', marginTop: 20 },
  backToLoginText: { color: '#3b82f6', fontSize: 14, fontWeight: '600' },
  successContainer: { alignItems: 'center', gap: 30 },
});
