import { useState } from "react";
import { read, utils } from "xlsx";
import { Upload, FileSpreadsheet, Check, AlertCircle, Loader2 } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useCreateDeclaration } from "@/hooks/useDeclarations";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface ExcelRow {
  "신고번호"?: string;
  "MBL번호"?: string;
  "HBL번호"?: string;
  "신고인명"?: string;
  "사업자번호"?: string;
  "품목명"?: string;
  "HS코드"?: string;
  "수량"?: number;
  "중량"?: number;
  "금액"?: number;
  "통화"?: string;
}

export default function ExcelUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewData, setPreviewData] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const createDeclaration = useCreateDeclaration();
  const navigate = useNavigate();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      const arrayBuffer = await selectedFile.arrayBuffer();
      const workbook = read(arrayBuffer);
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = utils.sheet_to_json<ExcelRow>(worksheet);
      setPreviewData(jsonData.slice(0, 5)); // Preview first 5 rows
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = read(arrayBuffer);
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = utils.sheet_to_json<ExcelRow>(worksheet);

      let successCount = 0;
      let failCount = 0;

      for (const row of jsonData) {
        try {
          // Map Excel columns to DB schema
          await createDeclaration.mutateAsync({
            declaration_number: row["신고번호"] || `AUTO-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            bl_number: row["MBL번호"] || row["HBL번호"],
            declarant_name: row["신고인명"],
            declarant_business_number: String(row["사업자번호"]),
            product_name: row["품목명"],
            hs_code: String(row["HS코드"]),
            quantity: Number(row["수량"] || 0),
            weight_kg: Number(row["중량"] || 0),
            declared_value: Number(row["금액"] || 0),
            currency: row["통화"] || 'USD',
            status: 'pending',
            declaration_type: 'import'
          });
          successCount++;
        } catch (error) {
          console.error("Row upload failed", row, error);
          failCount++;
        }
      }

      toast.success(`업로드 완료: 성공 ${successCount}건, 실패 ${failCount}건`);
      if (successCount > 0) {
        navigate("/declarations");
      }
    } catch (error) {
      toast.error("파일 처리 중 오류가 발생했습니다.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">엑셀 대량 등록</h1>
          <p className="text-muted-foreground">엑셀 파일을 업로드하여 통관 신고서를 일괄 등록합니다.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5" />
              파일 선택
            </CardTitle>
            <CardDescription>
              .xlsx 또는 .xls 파일을 선택해주세요. (첫 번째 시트의 데이터만 읽어옵니다)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 justify-center bg-muted/10 hover:bg-muted/20 transition-colors">
              <Input 
                type="file" 
                accept=".xlsx, .xls" 
                onChange={handleFileChange}
                className="hidden" 
                id="excel-upload" 
              />
              <label htmlFor="excel-upload" className="cursor-pointer flex flex-col items-center gap-2 text-center">
                <div className="p-4 bg-primary/10 rounded-full text-primary">
                  <Upload className="w-8 h-8" />
                </div>
                <div>
                  <span className="font-semibold text-primary hover:underline">파일 선택</span>
                  <p className="text-sm text-muted-foreground mt-1">
                    {file ? file.name : "또는 여기에 파일을 끌어다 놓으세요"}
                  </p>
                </div>
              </label>
            </div>

            {previewData.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold">미리보기 (상위 5건)</h3>
                  <Button onClick={handleUpload} disabled={isUploading}>
                    {isUploading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    업로드 시작
                  </Button>
                </div>
                <div className="border rounded-md overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>신고번호</TableHead>
                        <TableHead>MBL번호</TableHead>
                        <TableHead>신고인명</TableHead>
                        <TableHead>품목명</TableHead>
                        <TableHead className="text-right">금액</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {previewData.map((row, index) => (
                        <TableRow key={index}>
                          <TableCell>{row["신고번호"] || "-"}</TableCell>
                          <TableCell>{row["MBL번호"] || row["HBL번호"] || "-"}</TableCell>
                          <TableCell>{row["신고인명"] || "-"}</TableCell>
                          <TableCell>{row["품목명"] || "-"}</TableCell>
                          <TableCell className="text-right">
                            {row["금액"]?.toLocaleString()} {row["통화"]}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>도움말</AlertTitle>
          <AlertDescription>
            엑셀 파일의 첫 번째 행(헤더)은 다음 이름을 포함해야 합니다: 
            <span className="font-mono text-xs bg-muted p-1 rounded mx-1">신고번호</span>
            <span className="font-mono text-xs bg-muted p-1 rounded mx-1">MBL번호</span>
            <span className="font-mono text-xs bg-muted p-1 rounded mx-1">신고인명</span>
            <span className="font-mono text-xs bg-muted p-1 rounded mx-1">품목명</span>
          </AlertDescription>
        </Alert>
      </div>
    </AppLayout>
  );
}
