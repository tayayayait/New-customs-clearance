import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { differenceInMinutes } from "date-fns";
import type { SystemLog } from "@/types/customs";

type SupabaseErrorLike = {
  code?: string;
};

const isMissingTableError = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  (error as SupabaseErrorLike).code === "PGRST205";

const EMPTY_DASHBOARD_STATS = {
  todayCount: 0,
  monthlyCount: 0,
  avgProcessingTimeStr: "0h 0m",
  successRate: 0,
  totalDeclarations: 0,
  completedCount: 0,
  rejectedCount: 0,
  pendingCount: 0,
  processingCount: 0,
  schemaMissing: true,
};

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard-stats-v2"],
    queryFn: async () => {
      const { data: declarations, error } = await supabase
        .from("customs_declarations")
        .select("status, total_tax, created_at, processed_at");
      
      if (error) {
        if (isMissingTableError(error)) {
          console.warn(
            "Supabase table 'customs_declarations' not found. Apply migrations in supabase/migrations.",
          );
          return EMPTY_DASHBOARD_STATS;
        }
        throw error;
      }
      
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      const thisMonth = now.toISOString().slice(0, 7); // YYYY-MM
      
      const total = declarations.length;
      const completed = declarations.filter(d => d.status === 'completed');
      const rejected = declarations.filter(d => d.status === 'rejected');
      
      // Calculate Avg Processing Time
      let totalMinutes = 0;
      let processedCount = 0;
      completed.forEach(d => {
        if (d.created_at && d.processed_at) {
          const start = new Date(d.created_at);
          const end = new Date(d.processed_at);
          const minutes = differenceInMinutes(end, start);
          if (minutes >= 0) {
            totalMinutes += minutes;
            processedCount++;
          }
        }
      });
      const avgProcessingTime = processedCount > 0 ? Math.round(totalMinutes / processedCount) : 0;
      const avgHours = Math.floor(avgProcessingTime / 60);
      const avgMins = avgProcessingTime % 60;
      
      return {
        todayCount: declarations.filter(d => d.created_at.startsWith(today)).length,
        monthlyCount: declarations.filter(d => d.created_at.startsWith(thisMonth)).length,
        avgProcessingTimeStr: `${avgHours}h ${avgMins}m`,
        successRate: total > 0 ? Math.round((completed.length / total) * 100) : 0,
        totalDeclarations: total,
        completedCount: completed.length,
        rejectedCount: rejected.length,
        pendingCount: declarations.filter(d => d.status === 'pending').length,
        processingCount: declarations.filter(d => d.status === 'processing').length,
        schemaMissing: false,
      };
    },
    refetchInterval: 30000, // Refresh every 30 seconds
    retry: false,
  });
}

export function useRecentErrors() {
  return useQuery({
    queryKey: ["recent-errors"],
    queryFn: async () => {
        // Try to fetch from system_logs first
        const { data: logs, error } = await supabase
            .from("system_logs")
            .select("*")
            .eq("log_level", "error")
            .order("created_at", { ascending: false })
            .limit(5);

        if (error) {
             if (isMissingTableError(error)) {
                 console.warn(
                   "Supabase table 'system_logs' not found. Apply migrations in supabase/migrations.",
                 );
                 return [];
             }
             // If system_logs fails or empty, maybe fallback to rejected declarations?
             // For now, assume system_logs works or strictly follow spec
             console.error("Failed to fetch system logs", error);
             return [];
        }
        return logs as SystemLog[];
    },
    refetchInterval: 60000, // Refresh every minute
    retry: false,
  });
}

export function useTopImporters() {
    return useQuery({
        queryKey: ["top-importers"],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("customs_declarations")
                .select("taxpayer_name");
            
            if (error) {
                if (isMissingTableError(error)) {
                    console.warn(
                      "Supabase table 'customs_declarations' not found. Apply migrations in supabase/migrations.",
                    );
                    return [];
                }
                throw error;
            }

            const counts: Record<string, number> = {};
            data.forEach(d => {
                const name = d.taxpayer_name || "Unknown";
                counts[name] = (counts[name] || 0) + 1;
            });

            return Object.entries(counts)
                .map(([name, count]) => ({ name, count }))
                .sort((a, b) => b.count - a.count)
                .slice(0, 5);
        },
        retry: false,
    });
}

export function useSystemLogs() {
    return useQuery({
        queryKey: ["dashboard-system-logs"],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("system_logs")
                .select("*")
                .order("created_at", { ascending: false })
                .limit(10);
            
            if (error) {
                if (isMissingTableError(error)) {
                    console.warn(
                      "Supabase table 'system_logs' not found. Apply migrations in supabase/migrations.",
                    );
                    return [];
                }
                throw error;
            }
            return data as SystemLog[];
        },
        refetchInterval: 60000, // Refresh every minute
        retry: false,
    });
}
