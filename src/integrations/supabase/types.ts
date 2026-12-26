export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      aulas: {
        Row: {
          ativa: boolean
          conteudo: string
          created_at: string
          descricao: string
          duracao_minutos: number | null
          id: string
          nivel_dificuldade: Database["public"]["Enums"]["difficulty_level"]
          ordem: number
          titulo: string
          topico_id: string | null
          updated_at: string
          video_url: string | null
        }
        Insert: {
          ativa?: boolean
          conteudo: string
          created_at?: string
          descricao: string
          duracao_minutos?: number | null
          id?: string
          nivel_dificuldade?: Database["public"]["Enums"]["difficulty_level"]
          ordem: number
          titulo: string
          topico_id?: string | null
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          ativa?: boolean
          conteudo?: string
          created_at?: string
          descricao?: string
          duracao_minutos?: number | null
          id?: string
          nivel_dificuldade?: Database["public"]["Enums"]["difficulty_level"]
          ordem?: number
          titulo?: string
          topico_id?: string | null
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "aulas_topico_id_fkey"
            columns: ["topico_id"]
            isOneToOne: false
            referencedRelation: "topicos"
            referencedColumns: ["id"]
          },
        ]
      }
      avaliacoes: {
        Row: {
          aluno_id: string | null
          aula_id: string | null
          comentario: string | null
          created_at: string
          id: string
          nota: number
          updated_at: string
        }
        Insert: {
          aluno_id?: string | null
          aula_id?: string | null
          comentario?: string | null
          created_at?: string
          id?: string
          nota: number
          updated_at?: string
        }
        Update: {
          aluno_id?: string | null
          aula_id?: string | null
          comentario?: string | null
          created_at?: string
          id?: string
          nota?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "avaliacoes_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avaliacoes_aula_id_fkey"
            columns: ["aula_id"]
            isOneToOne: false
            referencedRelation: "aulas"
            referencedColumns: ["id"]
          },
        ]
      }
      exercicios: {
        Row: {
          aula_id: string | null
          created_at: string
          dica: string | null
          enunciado: string
          id: string
          nivel_dificuldade: Database["public"]["Enums"]["difficulty_level"]
          ordem: number
          solucao: string | null
          titulo: string
          topico_id: string | null
          updated_at: string
        }
        Insert: {
          aula_id?: string | null
          created_at?: string
          dica?: string | null
          enunciado: string
          id?: string
          nivel_dificuldade?: Database["public"]["Enums"]["difficulty_level"]
          ordem: number
          solucao?: string | null
          titulo: string
          topico_id?: string | null
          updated_at?: string
        }
        Update: {
          aula_id?: string | null
          created_at?: string
          dica?: string | null
          enunciado?: string
          id?: string
          nivel_dificuldade?: Database["public"]["Enums"]["difficulty_level"]
          ordem?: number
          solucao?: string | null
          titulo?: string
          topico_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "exercicios_aula_id_fkey"
            columns: ["aula_id"]
            isOneToOne: false
            referencedRelation: "aulas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exercicios_topico_id_fkey"
            columns: ["topico_id"]
            isOneToOne: false
            referencedRelation: "topicos"
            referencedColumns: ["id"]
          },
        ]
      }
      matriculas: {
        Row: {
          aluno_id: string | null
          aula_id: string | null
          created_at: string
          data_conclusao: string | null
          id: string
          progresso: number
          status: Database["public"]["Enums"]["enrollment_status"]
          updated_at: string
        }
        Insert: {
          aluno_id?: string | null
          aula_id?: string | null
          created_at?: string
          data_conclusao?: string | null
          id?: string
          progresso?: number
          status?: Database["public"]["Enums"]["enrollment_status"]
          updated_at?: string
        }
        Update: {
          aluno_id?: string | null
          aula_id?: string | null
          created_at?: string
          data_conclusao?: string | null
          id?: string
          progresso?: number
          status?: Database["public"]["Enums"]["enrollment_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "matriculas_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matriculas_aula_id_fkey"
            columns: ["aula_id"]
            isOneToOne: false
            referencedRelation: "aulas"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          curso: string | null
          email: string
          id: string
          nome_completo: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          curso?: string | null
          email: string
          id: string
          nome_completo: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          curso?: string | null
          email?: string
          id?: string
          nome_completo?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Relationships: []
      }
      resolucoes_exercicios: {
        Row: {
          aluno_id: string | null
          correta: boolean | null
          created_at: string
          exercicio_id: string | null
          feedback: string | null
          id: string
          nota: number | null
          resposta: string
          updated_at: string
        }
        Insert: {
          aluno_id?: string | null
          correta?: boolean | null
          created_at?: string
          exercicio_id?: string | null
          feedback?: string | null
          id?: string
          nota?: number | null
          resposta: string
          updated_at?: string
        }
        Update: {
          aluno_id?: string | null
          correta?: boolean | null
          created_at?: string
          exercicio_id?: string | null
          feedback?: string | null
          id?: string
          nota?: number | null
          resposta?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "resolucoes_exercicios_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resolucoes_exercicios_exercicio_id_fkey"
            columns: ["exercicio_id"]
            isOneToOne: false
            referencedRelation: "exercicios"
            referencedColumns: ["id"]
          },
        ]
      }
      topicos: {
        Row: {
          created_at: string
          descricao: string
          icone: string | null
          id: string
          nome: string
          ordem: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          descricao: string
          icone?: string | null
          id?: string
          nome: string
          ordem: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          descricao?: string
          icone?: string | null
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      difficulty_level: "iniciante" | "intermediario" | "avancado"
      enrollment_status:
        | "matriculado"
        | "em_andamento"
        | "concluido"
        | "cancelado"
      user_role: "aluno" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      difficulty_level: ["iniciante", "intermediario", "avancado"],
      enrollment_status: [
        "matriculado",
        "em_andamento",
        "concluido",
        "cancelado",
      ],
      user_role: ["aluno", "admin"],
    },
  },
} as const
