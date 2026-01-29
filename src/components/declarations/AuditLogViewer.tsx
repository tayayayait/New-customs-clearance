import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SystemLog } from "@/types/customs";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, User } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";

interface AuditLogViewerProps {
  declarationId: string;
}

export function AuditLogViewer({ declarationId }: AuditLogViewerProps) {
  const { data: logs = [], isLoading } = useQuery({
    queryKey: ["audit-logs", declarationId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("system_logs")
        .select("*")
        .eq("declaration_id", declarationId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as SystemLog[];
    },
    refetchInterval: 30000,
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
            <CardTitle className="text-lg">변경 이력</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-12" />
          <Skeleton className="h-12" />
          <Skeleton className="h-12" />
        </CardContent>
      </Card>
    );
  }

  if (logs.length === 0) {
    return (
      <Card>
        <CardHeader>
            <CardTitle className="text-lg">변경 이력</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8 text-muted-foreground">
          이력이 없습니다.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">변경 이력 ({logs.length})</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[400px] w-full p-4">
          <div className="space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-4 items-start pb-4 border-b border-border last:border-0 last:pb-0">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant={log.log_level === 'error' ? 'destructive' : 'outline'}>
                      {log.category.toUpperCase()}
                    </Badge>
                    <span className="text-sm font-medium">{log.message}</span>
                  </div>
                  {log.details && Object.keys(log.details).length > 0 && (
                    <div className="text-xs bg-muted p-2 rounded mt-2 font-mono">
                      {JSON.stringify(log.details, null, 2)}
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                    <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {format(new Date(log.created_at), "PPP p", { locale: ko })}
                    </div>
                    {/* User ID display if available in details or another column */}
                    {/* For MVP, assuming system logs might not have direct user link unless in details */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
