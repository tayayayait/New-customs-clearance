import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Activity, Info, AlertTriangle, XCircle, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import type { SystemLog } from "@/types/customs";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface SystemLogsProps {
  logs: SystemLog[];
  isLoading: boolean;
}

export function SystemLogs({ logs, isLoading }: SystemLogsProps) {
  const getIcon = (level: string) => {
    switch (level) {
      case 'info': return <Info className="w-4 h-4 text-blue-500" />;
      case 'warn': return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'error': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'critical': return <XCircle className="w-4 h-4 text-red-700" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
           <Activity className="w-5 h-5" />
           시스템 일반 로그
        </CardTitle>
      </CardHeader>
      <CardContent>
         {isLoading ? (
            <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
         ) : logs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
                로그 내역이 없습니다.
            </div>
         ) : (
            <ScrollArea className="h-[300px] pr-4">
                <div className="space-y-4">
                    {logs.map((log) => (
                        <div key={log.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                            <div className="mt-1">{getIcon(log.log_level)}</div>
                            <div className="flex-1 space-y-1">
                                <p className="text-sm font-medium leading-none">{log.message}</p>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <span>{format(new Date(log.created_at), "HH:mm:ss")}</span>
                                    <span className="capitalize px-1.5 py-0.5 bg-muted rounded-full text-[10px]">
                                        {log.category}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
         )}
      </CardContent>
    </Card>
  );
}
