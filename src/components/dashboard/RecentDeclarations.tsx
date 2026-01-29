import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { CustomsDeclaration } from "@/types/customs";
import { cn } from "@/lib/utils";

interface RecentDeclarationsProps {
  declarations: CustomsDeclaration[];
}

const statusStyles = {
  pending: "bg-[hsl(var(--warning))]/20 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30",
  processing: "bg-primary/20 text-primary border-primary/30",
  completed: "bg-[hsl(var(--success))]/20 text-[hsl(var(--success))] border-[hsl(var(--success))]/30",
  rejected: "bg-destructive/20 text-destructive border-destructive/30",
};

const statusLabels = {
  pending: "대기중",
  processing: "처리중",
  completed: "완료",
  rejected: "반려",
};

export function RecentDeclarations({ declarations }: RecentDeclarationsProps) {
  const navigate = useNavigate();
  const recent = declarations.slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">최근 신고서</CardTitle>
        <Button variant="ghost" size="sm" onClick={() => navigate("/declarations")}>
          전체보기 <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </CardHeader>
      <CardContent>
        {recent.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">신고서가 없습니다</p>
        ) : (
          <div className="space-y-3">
            {recent.map((declaration) => (
              <div
                key={declaration.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                onClick={() => navigate(`/declarations/${declaration.id}`)}
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {declaration.declaration_number}
                  </p>
                  <p className="text-sm text-muted-foreground truncate">
                    {declaration.product_name || "품목명 없음"} • {declaration.declarant_name || "신고인 미지정"}
                  </p>
                </div>
                <Badge className={cn("ml-3 border", statusStyles[declaration.status])}>
                  {statusLabels[declaration.status]}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
