import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { SystemLog, SystemSetting } from "@/types/customs";
import type { Json } from "@/integrations/supabase/types";

export function useSystemLogs(limit: number = 100) {
  return useQuery({
    queryKey: ["system-logs", limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("system_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(limit);
      
      if (error) throw error;
      return data as SystemLog[];
    },
  });
}

export function useCreateSystemLog() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (log: { category: string; message: string; log_level?: string; details?: Json; declaration_id?: string; agent_id?: string }) => {
      const { data, error } = await supabase
        .from("system_logs")
        .insert(log as never)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["system-logs"] });
    },
  });
}

export function useSystemSettings() {
  return useQuery({
    queryKey: ["system-settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("system_settings")
        .select("*")
        .order("category", { ascending: true });
      
      if (error) throw error;
      return data as SystemSetting[];
    },
  });
}

export function useUpdateSystemSetting() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, setting_value }: { id: string; setting_value: Json }) => {
      const { data, error } = await supabase
        .from("system_settings")
        .update({ setting_value })
        .eq("id", id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["system-settings"] });
    },
  });
}
