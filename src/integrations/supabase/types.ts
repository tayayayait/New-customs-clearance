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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      agents: {
        Row: {
          agent_type: string
          avg_processing_time_ms: number | null
          config: Json | null
          created_at: string
          description: string | null
          error_count: number | null
          id: string
          name: string
          status: string
          success_count: number | null
          total_processed: number | null
          updated_at: string
        }
        Insert: {
          agent_type?: string
          avg_processing_time_ms?: number | null
          config?: Json | null
          created_at?: string
          description?: string | null
          error_count?: number | null
          id?: string
          name: string
          status?: string
          success_count?: number | null
          total_processed?: number | null
          updated_at?: string
        }
        Update: {
          agent_type?: string
          avg_processing_time_ms?: number | null
          config?: Json | null
          created_at?: string
          description?: string | null
          error_count?: number | null
          id?: string
          name?: string
          status?: string
          success_count?: number | null
          total_processed?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      automation_rules: {
        Row: {
          action_config: Json | null
          action_type: string
          agent_id: string | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          priority: number | null
          trigger_condition: Json
          updated_at: string
        }
        Insert: {
          action_config?: Json | null
          action_type: string
          agent_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          priority?: number | null
          trigger_condition?: Json
          updated_at?: string
        }
        Update: {
          action_config?: Json | null
          action_type?: string
          agent_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          priority?: number | null
          trigger_condition?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_rules_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
        ]
      }
      customs_declarations: {
        Row: {
          arrival_date: string | null
          arrival_port: string | null
          bl_number: string | null
          created_at: string
          currency: string | null
          customs_duty: number | null
          declarant_address: string | null
          declarant_business_number: string | null
          declarant_name: string | null
          declaration_number: string
          declaration_type: string
          declared_value: number | null
          departure_port: string | null
          exchange_rate: number | null
          hs_code: string | null
          id: string
          krw_value: number | null
          origin_country: string | null
          original_xml: string | null
          processed_at: string | null
          processed_by: string | null
          product_name: string | null
          quantity: number | null
          special_tax: number | null
          status: string
          taxpayer_address: string | null
          taxpayer_business_number: string | null
          taxpayer_name: string | null
          total_tax: number | null
          transport_type: string | null
          unit: string | null
          updated_at: string
          vat: number | null
          vessel_name: string | null
          weight_kg: number | null
        }
        Insert: {
          arrival_date?: string | null
          arrival_port?: string | null
          bl_number?: string | null
          created_at?: string
          currency?: string | null
          customs_duty?: number | null
          declarant_address?: string | null
          declarant_business_number?: string | null
          declarant_name?: string | null
          declaration_number: string
          declaration_type?: string
          declared_value?: number | null
          departure_port?: string | null
          exchange_rate?: number | null
          hs_code?: string | null
          id?: string
          krw_value?: number | null
          origin_country?: string | null
          original_xml?: string | null
          processed_at?: string | null
          processed_by?: string | null
          product_name?: string | null
          quantity?: number | null
          special_tax?: number | null
          status?: string
          taxpayer_address?: string | null
          taxpayer_business_number?: string | null
          taxpayer_name?: string | null
          total_tax?: number | null
          transport_type?: string | null
          unit?: string | null
          updated_at?: string
          vat?: number | null
          vessel_name?: string | null
          weight_kg?: number | null
        }
        Update: {
          arrival_date?: string | null
          arrival_port?: string | null
          bl_number?: string | null
          created_at?: string
          currency?: string | null
          customs_duty?: number | null
          declarant_address?: string | null
          declarant_business_number?: string | null
          declarant_name?: string | null
          declaration_number?: string
          declaration_type?: string
          declared_value?: number | null
          departure_port?: string | null
          exchange_rate?: number | null
          hs_code?: string | null
          id?: string
          krw_value?: number | null
          origin_country?: string | null
          original_xml?: string | null
          processed_at?: string | null
          processed_by?: string | null
          product_name?: string | null
          quantity?: number | null
          special_tax?: number | null
          status?: string
          taxpayer_address?: string | null
          taxpayer_business_number?: string | null
          taxpayer_name?: string | null
          total_tax?: number | null
          transport_type?: string | null
          unit?: string | null
          updated_at?: string
          vat?: number | null
          vessel_name?: string | null
          weight_kg?: number | null
        }
        Relationships: []
      }
      processing_history: {
        Row: {
          action_type: string
          agent_id: string | null
          created_at: string
          declaration_id: string
          id: string
          new_status: string | null
          notes: string | null
          previous_status: string | null
        }
        Insert: {
          action_type: string
          agent_id?: string | null
          created_at?: string
          declaration_id: string
          id?: string
          new_status?: string | null
          notes?: string | null
          previous_status?: string | null
        }
        Update: {
          action_type?: string
          agent_id?: string | null
          created_at?: string
          declaration_id?: string
          id?: string
          new_status?: string | null
          notes?: string | null
          previous_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "processing_history_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "processing_history_declaration_id_fkey"
            columns: ["declaration_id"]
            isOneToOne: false
            referencedRelation: "customs_declarations"
            referencedColumns: ["id"]
          },
        ]
      }
      system_logs: {
        Row: {
          agent_id: string | null
          category: string
          created_at: string
          declaration_id: string | null
          details: Json | null
          id: string
          log_level: string
          message: string
        }
        Insert: {
          agent_id?: string | null
          category: string
          created_at?: string
          declaration_id?: string | null
          details?: Json | null
          id?: string
          log_level?: string
          message: string
        }
        Update: {
          agent_id?: string | null
          category?: string
          created_at?: string
          declaration_id?: string | null
          details?: Json | null
          id?: string
          log_level?: string
          message?: string
        }
        Relationships: [
          {
            foreignKeyName: "system_logs_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "system_logs_declaration_id_fkey"
            columns: ["declaration_id"]
            isOneToOne: false
            referencedRelation: "customs_declarations"
            referencedColumns: ["id"]
          },
        ]
      }
      system_settings: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          setting_key: string
          setting_value: Json
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          setting_key: string
          setting_value: Json
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          setting_key?: string
          setting_value?: Json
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
      [_ in never]: never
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
    Enums: {},
  },
} as const
