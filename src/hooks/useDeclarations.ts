import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { CustomsDeclaration } from "@/types/customs";
import { fetchCargoProgress } from "@/services/api/customsApi";

export function useCargoTracking(mblNo: string, hblNo: string, year: string) {
  return useQuery({
    queryKey: ["cargo-tracking", mblNo, hblNo, year],
    queryFn: async () => {
      if (!mblNo && !hblNo) return null;
      const response = await fetchCargoProgress(mblNo, hblNo, year);
      if (!response.result) {
        throw new Error(response.message || "Failed to fetch cargo info");
      }
      return response.data;
    },
    enabled: false, // Manual trigger only
    retry: false,
  });
}


interface UseDeclarationsParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}

export function useDeclarations({
  page = 0,
  pageSize = 50,
  sortBy = 'created_at',
  sortOrder = 'desc',
  filters = {}
}: UseDeclarationsParams = {}) {
  return useQuery({
    queryKey: ["declarations", page, pageSize, sortBy, sortOrder, filters],
    queryFn: async () => {
      let query = supabase
        .from("customs_declarations")
        .select("*");

      // Apply filters
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          if (key === 'taxpayer_name' || key === 'declarant_name') {
            query = query.ilike(key, `%${value}%`);
          } else if (key === 'from_date') {
            query = query.gte('created_at', value);
          } else if (key === 'to_date') {
            query = query.lte('created_at', value);
           } else if (key === 'status' && value !== 'all') {
            query = query.eq('status', value);
          } else if (key === 'declaration_type' && value !== 'all') {
            query = query.eq('declaration_type', value);
          }
        }
      });

      // Apply sorting
      query = query.order(sortBy, { ascending: sortOrder === 'asc' });

      // Apply pagination
      const from = page * pageSize;
      const to = from + pageSize - 1;
      query = query.range(from, to);

      const { data, error } = await query;
      
      if (error) throw error;
      return data as CustomsDeclaration[];
    },
    placeholderData: (previousData) => previousData,
    refetchInterval: 30000, // Refresh every 30 seconds
  });
}

export function useDeclarationsCount(filters: Record<string, any> = {}) {
  return useQuery({
    queryKey: ["declarations-count", filters],
    queryFn: async () => {
      let query = supabase
        .from("customs_declarations")
        .select("*", { count: 'exact', head: true });

      // Apply filters (must match main query)
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
           if (key === 'taxpayer_name' || key === 'declarant_name') {
            query = query.ilike(key, `%${value}%`);
          } else if (key === 'from_date') {
            query = query.gte('created_at', value);
          } else if (key === 'to_date') {
            query = query.lte('created_at', value);
          } else if (key === 'status' && value !== 'all') {
            query = query.eq('status', value);
          } else if (key === 'declaration_type' && value !== 'all') {
            query = query.eq('declaration_type', value);
          }
        }
      });

      const { count, error } = await query;
      if (error) throw error;
      return count || 0;
    },
  });
}

export function useDeclaration(id: string | undefined) {
  return useQuery({
    queryKey: ["declaration", id],
    queryFn: async () => {
      if (!id) throw new Error("No ID provided");
      const { data, error } = await supabase
        .from("customs_declarations")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      
      if (error) throw error;
      return data as CustomsDeclaration | null;
    },
    enabled: !!id,
  });
}

export function useCreateDeclaration() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (declaration: Omit<Partial<CustomsDeclaration>, 'id' | 'created_at' | 'updated_at'>) => {
      const { data, error } = await supabase
        .from("customs_declarations")
        .insert(declaration as never)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["declarations"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats-v2"] });
    },
  });
}

export function useUpdateDeclaration() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: string } & Record<string, unknown>) => {
      const { data, error } = await supabase
        .from("customs_declarations")
        .update(updates as never)
        .eq("id", id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["declarations"] });
      queryClient.invalidateQueries({ queryKey: ["declaration", data.id] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats-v2"] });
    },
  });
}

export function useDeleteDeclaration() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("customs_declarations")
        .delete()
        .eq("id", id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["declarations"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats-v2"] });
    },
  });
}



export function useBulkUpdateDeclarations() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ ids, status }: { ids: string[], status: string }) => {
      const { error } = await supabase
        .from("customs_declarations")
        .update({ status, processed_at: new Date().toISOString() })
        .in("id", ids);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["declarations"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats-v2"] });
    },
  });
}
