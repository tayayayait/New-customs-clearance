import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { format } from "date-fns";
import type { SystemLog } from "@/types/customs";
import { Skeleton } from "@/components/ui/skeleton";

interface ErrorLogTableProps {
  logs: SystemLog[];
  isLoading: boolean;
  onLogClick?: (declarationId: string) => void;
}

export function ErrorLogTable({ logs, isLoading, onLogClick }: ErrorLogTableProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <AlertCircle className="w-5 h-5 text-destructive" />
          최근 오류 내역
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : logs.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm">
            오류 내역이 없습니다.
          </div>
        ) : (
          <div className="overflow-auto max-h-[300px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[140px]">일시</TableHead>
                  <TableHead>오류 메시지</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log) => (
                  <TableRow 
                    key={log.id} 
                    className={log.declaration_id ? "cursor-pointer hover:bg-muted/50" : ""}
                    onClick={() => log.declaration_id && onLogClick?.(log.declaration_id)}
                  >
                    <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                      {format(new Date(log.created_at), "yyyy-MM-dd HH:mm")}
                    </TableCell>
                    <TableCell className="text-sm text-destructive font-medium">
                      {log.message}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
