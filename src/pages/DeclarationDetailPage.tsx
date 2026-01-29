import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Edit, Trash2, FileCode, Clock, CheckCircle, XCircle, Loader2, Truck, RefreshCcw, Search, History } from "lucide-react";
import { useDeclaration, useDeleteDeclaration, useUpdateDeclaration, useCargoTracking } from "@/hooks/useDeclarations";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AuditLogViewer } from "@/components/declarations/AuditLogViewer";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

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

export default function DeclarationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: declaration, isLoading } = useDeclaration(id);
  const deleteDeclaration = useDeleteDeclaration();
  const updateDeclaration = useUpdateDeclaration();

  const handleDelete = async () => {
    if (!id) return;
    try {
      await deleteDeclaration.mutateAsync(id);
      toast({ title: "삭제 완료", description: "신고서가 삭제되었습니다." });
      navigate("/declarations");
    } catch (error) {
      toast({ title: "오류 발생", description: "삭제 중 오류가 발생했습니다.", variant: "destructive" });
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    if (!id) return;
    try {
      await updateDeclaration.mutateAsync({ id, status: newStatus });
      toast({ title: "상태 변경", description: `상태가 "${statusLabels[newStatus as keyof typeof statusLabels]}"(으)로 변경되었습니다.` });
    } catch (error) {
      toast({ title: "오류 발생", description: "상태 변경 중 오류가 발생했습니다.", variant: "destructive" });
    }
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </AppLayout>
    );
  }

  if (!declaration) {
    return (
      <AppLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">신고서를 찾을 수 없습니다</p>
          <Button variant="link" onClick={() => navigate("/declarations")}>
            목록으로 돌아가기
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* 헤더 */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/declarations")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{declaration.declaration_number}</h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline">
                  {declaration.declaration_type === "import" ? "수입" : "수출"}
                </Badge>
                <Badge className={cn("border", statusStyles[declaration.status])}>
                  {statusLabels[declaration.status]}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="text-destructive">
                  <Trash2 className="w-4 h-4 mr-2" />
                  삭제
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>신고서 삭제</AlertDialogTitle>
                  <AlertDialogDescription>
                    이 신고서를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>취소</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
                    삭제
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>

        {/* 상태 변경 버튼 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">상태 변경</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={declaration.status === "pending" ? "default" : "outline"}
                size="sm"
                onClick={() => handleStatusChange("pending")}
                disabled={updateDeclaration.isPending}
              >
                <Clock className="w-4 h-4 mr-2" />
                대기중
              </Button>
              <Button
                variant={declaration.status === "processing" ? "default" : "outline"}
                size="sm"
                onClick={() => handleStatusChange("processing")}
                disabled={updateDeclaration.isPending}
              >
                <Loader2 className="w-4 h-4 mr-2" />
                처리중
              </Button>
              <Button
                variant={declaration.status === "completed" ? "default" : "outline"}
                size="sm"
                onClick={() => handleStatusChange("completed")}
                disabled={updateDeclaration.isPending}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                완료
              </Button>
              <Button
                variant={declaration.status === "rejected" ? "destructive" : "outline"}
                size="sm"
                onClick={() => handleStatusChange("rejected")}
                disabled={updateDeclaration.isPending}
              >
                <XCircle className="w-4 h-4 mr-2" />
                반려
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for Details, Cargo Tracking, and Audit Logs */}
        <Tabs defaultValue="details" className="space-y-6">
          <TabsList>
            <TabsTrigger value="details" className="flex items-center gap-2">
              <FileCode className="w-4 h-4" />
              상세 정보
            </TabsTrigger>
            <TabsTrigger value="cargo" className="flex items-center gap-2">
              <Truck className="w-4 h-4" />
              화물 추적
            </TabsTrigger>
            <TabsTrigger value="audit" className="flex items-center gap-2">
              <History className="w-4 h-4" />
              변경 이력
            </TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 신고인 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">신고인 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <InfoRow label="신고인명" value={declaration.declarant_name} />
                  <InfoRow label="사업자번호" value={declaration.declarant_business_number} />
                  <InfoRow label="주소" value={declaration.declarant_address} />
                  <Separator />
                  <InfoRow label="납세의무자" value={declaration.taxpayer_name} />
                  <InfoRow label="납세자 사업자번호" value={declaration.taxpayer_business_number} />
                </CardContent>
              </Card>

              {/* 물품 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">물품 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <InfoRow label="품목명" value={declaration.product_name} />
                  <InfoRow label="HS코드" value={declaration.hs_code} mono />
                  <InfoRow label="원산지" value={declaration.origin_country} />
                  <InfoRow label="수량" value={declaration.quantity ? `${declaration.quantity} ${declaration.unit || ''}` : null} />
                  <InfoRow label="중량" value={declaration.weight_kg ? `${declaration.weight_kg} kg` : null} />
                </CardContent>
              </Card>

              {/* 금액 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">금액 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <InfoRow label="통화" value={declaration.currency} />
                  <InfoRow label="신고가격" value={declaration.declared_value?.toLocaleString()} />
                  <InfoRow label="환율" value={declaration.exchange_rate?.toString()} />
                  <InfoRow label="원화 환산" value={declaration.krw_value ? `₩${declaration.krw_value.toLocaleString()}` : null} />
                </CardContent>
              </Card>

              {/* 세금 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">세금 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <InfoRow label="관세" value={declaration.customs_duty ? `₩${declaration.customs_duty.toLocaleString()}` : null} />
                  <InfoRow label="부가세" value={declaration.vat ? `₩${declaration.vat.toLocaleString()}` : null} />
                  <InfoRow label="특별소비세" value={declaration.special_tax ? `₩${declaration.special_tax.toLocaleString()}` : null} />
                  <Separator />
                  <div className="flex justify-between items-center font-semibold">
                    <span>총 세금액</span>
                    <span className="text-xl text-primary">
                      ₩{(declaration.total_tax || 0).toLocaleString()}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* 운송 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">운송 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <InfoRow label="운송수단" value={declaration.transport_type === 'air' ? '항공' : declaration.transport_type === 'sea' ? '해상' : declaration.transport_type === 'land' ? '육상' : null} />
                  <InfoRow label="B/L번호" value={declaration.bl_number} mono />
                  <InfoRow label="선박/항공기명" value={declaration.vessel_name} />
                  <InfoRow label="출발항" value={declaration.departure_port} />
                  <InfoRow label="도착항" value={declaration.arrival_port} />
                  <InfoRow label="도착일" value={declaration.arrival_date ? new Date(declaration.arrival_date).toLocaleDateString("ko-KR") : null} />
                </CardContent>
              </Card>

              {/* 메타 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">처리 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <InfoRow label="등록일시" value={new Date(declaration.created_at).toLocaleString("ko-KR")} />
                  <InfoRow label="수정일시" value={new Date(declaration.updated_at).toLocaleString("ko-KR")} />
                  <InfoRow label="처리일시" value={declaration.processed_at ? new Date(declaration.processed_at).toLocaleString("ko-KR") : null} />
                </CardContent>
              </Card>
            </div>

            {/* XML 원본 */}
            {declaration.original_xml && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileCode className="w-5 h-5" />
                    XML 원본 데이터
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="p-4 bg-muted rounded-lg overflow-auto text-sm font-mono max-h-96">
                    {declaration.original_xml}
                  </pre>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="cargo">
            <CargoTrackingCard defaultBlNumber={declaration.bl_number} />
          </TabsContent>

          <TabsContent value="audit">
             <AuditLogViewer declarationId={id!} />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}

function InfoRow({ label, value, mono = false }: { label: string; value: string | null | undefined; mono?: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn("text-foreground", mono && "font-mono")}>{value || "-"}</span>
    </div>
  );
}

function CargoTrackingCard({ defaultBlNumber }: { defaultBlNumber?: string | null }) {
  const [mblNo, setMblNo] = useState(defaultBlNumber || "");
  const [hblNo, setHblNo] = useState("");
  const [year, setYear] = useState(new Date().getFullYear().toString());
  
  const { data: trackingInfo, isLoading, error, refetch } = useCargoTracking(mblNo, hblNo, year);

  const handleSearch = () => {
    if (mblNo || hblNo) {
      refetch();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Truck className="w-5 h-5" />
          실시간 화물 통관 현황 (UNI-PASS)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4 items-end">
          <div className="grid gap-1.5 flex-1">
            <Label htmlFor="mbl">Master B/L</Label>
            <Input 
              id="mbl" 
              value={mblNo} 
              onChange={(e) => setMblNo(e.target.value)}
              placeholder="MBL 번호"
            />
          </div>
          <div className="grid gap-1.5 flex-1">
            <Label htmlFor="hbl">House B/L</Label>
            <Input 
              id="hbl" 
              value={hblNo} 
              onChange={(e) => setHblNo(e.target.value)}
              placeholder="HBL 번호"
            />
          </div>
          <div className="grid gap-1.5 w-24">
            <Label htmlFor="year">Year</Label>
            <Input 
              id="year" 
              value={year} 
              onChange={(e) => setYear(e.target.value)}
            />
          </div>
          <Button onClick={handleSearch} disabled={isLoading}>
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            <span className="ml-2 hidden sm:inline">조회</span>
          </Button>
        </div>

        {error && (
          <div className="p-4 bg-destructive/10 text-destructive rounded-md text-sm">
            조회 실패: {error.message}
          </div>
        )}

        {trackingInfo && (
          <div className="mt-4 border rounded-md p-4 bg-muted/30">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <InfoRow label="화물관리번호" value={trackingInfo.cargMtNo} mono />
              <InfoRow label="입항일자" value={trackingInfo.etprDt} />
              <InfoRow label="선박국적" value={trackingInfo.shipNatNm} />
              <InfoRow label="적재항" value={trackingInfo.jngIpArNm} />
              <InfoRow label="컨테이너 수" value={trackingInfo.cntrGcnt} />
              <InfoRow label="진행상태코드" value={trackingInfo.prgsStts} mono />
            </div>
            
            <Separator className="my-4" />
            
            <div className="flex items-center justify-between">
              <span className="font-semibold text-lg">현재 상태</span>
              <Badge variant="default" className="text-base px-3 py-1">
                {trackingInfo.csclPrgsStts}
              </Badge>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
