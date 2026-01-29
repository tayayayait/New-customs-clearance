import { Activity } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function JobMonitoringPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">작업 모니터링</h1>
          <p className="text-muted-foreground">
            자동화 작업 및 백그라운드 처리 현황을 모니터링합니다.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              모니터링 대시보드
            </CardTitle>
            <CardDescription>준비 중입니다.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            파이프라인 상태, 재시도 대기열, 최근 작업 활동이 표시될 예정입니다.
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
