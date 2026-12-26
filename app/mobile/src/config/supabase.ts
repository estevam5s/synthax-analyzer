import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';

// Resolve `extra` coming from different Expo runtime shapes (expoConfig for newer SDKs,
// manifest for older ones) and fall back to environment variables when available.
const extras = (Constants.expoConfig && Constants.expoConfig.extra) || (Constants.manifest && Constants.manifest.extra) || {};
const supabaseUrl = extras.supabaseUrl || process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = extras.supabaseAnonKey || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

// Basic validation: supabase URL must be an http(s) URL
function isValidHttpUrl(url: string) {
  try {
    const u = new URL(url);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch (e) {
    return false;
  }
}

if (!isValidHttpUrl(supabaseUrl)) {
  // Provide a clear error message to help debugging in development
  // (do not attempt to create the client with an invalid URL)
  // eslint-disable-next-line no-console
  console.error(`Invalid or missing Supabase URL. Set EXPO_PUBLIC_SUPABASE_URL in your environment or in app config. Received: "${supabaseUrl}"`);
  throw new Error('Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.');
}

// Custom storage usando SecureStore para tokens sensíveis
const SecureStoreAdapter = {
  getItem: async (key: string) => {
    return await SecureStore.getItemAsync(key);
  },
  setItem: async (key: string, value: string) => {
    await SecureStore.setItemAsync(key, value);
  },
  removeItem: async (key: string) => {
    await SecureStore.deleteItemAsync(key);
  },
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: SecureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Storage helper para dados não sensíveis
export const storage = {
  getItem: async (key: string) => {
    return await AsyncStorage.getItem(key);
  },
  setItem: async (key: string, value: string) => {
    await AsyncStorage.setItem(key, value);
  },
  removeItem: async (key: string) => {
    await AsyncStorage.removeItem(key);
  },
  clear: async () => {
    await AsyncStorage.clear();
  },
};
