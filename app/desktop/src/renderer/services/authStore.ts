import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { signIn, signOut, getUserType } from './supabase';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'professor' | 'aluno';
  professor_id?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        try {
          // Tentar autenticação com Supabase
          const result = await signIn(email, password);

          if (result.success && result.user && result.userType) {
            const userData = result.userType.data;
            set({
              user: {
                id: result.user.id,
                email: result.user.email || email,
                name: userData.nome || userData.email,
                role: result.userType.type as 'professor' | 'aluno',
                professor_id: userData.professor_id,
              },
              isAuthenticated: true,
            });
            return true;
          }

          // Fallback para credenciais de teste
          if (email === 'teste@teste.com' && password === '123456') {
            set({
              user: {
                id: 'teste-1',
                email: 'teste@teste.com',
                name: 'Usuário Teste',
                role: 'professor',
              },
              isAuthenticated: true,
            });
            return true;
          }

          return false;
        } catch (error) {
          console.error('Erro ao fazer login:', error);

          // Fallback para credenciais de teste em caso de erro
          if (email === 'teste@teste.com' && password === '123456') {
            set({
              user: {
                id: 'teste-1',
                email: 'teste@teste.com',
                name: 'Usuário Teste',
                role: 'professor',
              },
              isAuthenticated: true,
            });
            return true;
          }

          return false;
        }
      },

      logout: async () => {
        await signOut();
        set({
          user: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
