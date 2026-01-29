import { FileText } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">리포트</h1>
          <p className="text-muted-foreground">
            운영 분석 리포트를 생성하고 내보냅니다.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              리포팅 센터
            </CardTitle>
            <CardDescription>준비 중입니다.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            통관 성과 지표, 내보내기 가능한 요약 정보, 감사용 보고서가 포함될 예정입니다.
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
