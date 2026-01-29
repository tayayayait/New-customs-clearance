import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2 } from "lucide-react";

// 1. Define Zod Schema
const declarationSchema = z.object({
  declaration_number: z.string().min(1, "신고번호는 필수입니다."),
  declaration_type: z.enum(["import", "export"], {
    required_error: "신고유형을 선택해주세요.",
  }),
  declarant_name: z.string().optional(),
  declarant_business_number: z.string().min(10, "사업자번호는 10자리 이상이어야 합니다.").optional().or(z.literal("")),
  product_name: z.string().min(1, "품목명을 입력해주세요."),
  hs_code: z.string().regex(/^\d{6,10}$/, "HS코드는 6~10자리 숫자여야 합니다.").optional().or(z.literal("")),
  origin_country: z.string().min(2, "국가코드는 2자리 이상이어야 합니다.").optional().or(z.literal("")),
  quantity: z.preprocess((val) => Number(val), z.number().min(0, "수량은 0 이상이어야 합니다.").optional()),
  unit: z.string().optional(),
  declared_value: z.preprocess((val) => Number(val), z.number().min(0, "신고가격은 0 이상이어야 합니다.").optional()),
  currency: z.string().default("USD"),
  transport_type: z.enum(["air", "sea", "land"]).optional(),
});

type DeclarationFormValues = z.infer<typeof declarationSchema>;

interface DeclarationFormProps {
  onSubmit: (data: Record<string, unknown>) => void;
  isLoading?: boolean;
  initialData?: Record<string, unknown>;
}

export function DeclarationForm({ onSubmit, isLoading, initialData }: DeclarationFormProps) {
  // 2. Initialize Form
  const form = useForm<DeclarationFormValues>({
    resolver: zodResolver(declarationSchema),
    defaultValues: {
      declaration_number: (initialData?.declaration_number as string) || "",
      declaration_type: (initialData?.declaration_type as "import" | "export") || "import",
      declarant_name: (initialData?.declarant_name as string) || "",
      declarant_business_number: (initialData?.declarant_business_number as string) || "",
      product_name: (initialData?.product_name as string) || "",
      hs_code: (initialData?.hs_code as string) || "",
      origin_country: (initialData?.origin_country as string) || "",
      quantity: (initialData?.quantity as number) || 0,
      unit: (initialData?.unit as string) || "",
      declared_value: (initialData?.declared_value as number) || 0,
      currency: (initialData?.currency as string) || "USD",
      transport_type: (initialData?.transport_type as "air" | "sea" | "land") || undefined,
    },
  });

  const handleSubmit = (data: DeclarationFormValues) => {
    onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <FormField
            control={form.control}
            name="declaration_number"
            render={({ field }) => (
              <FormItem>
                <FormLabel>신고번호 *</FormLabel>
                <FormControl>
                  <Input placeholder="신고번호 입력" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="declaration_type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>신고유형 *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="유형 선택" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="import">수입</SelectItem>
                    <SelectItem value="export">수출</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="declarant_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>신고인명</FormLabel>
                <FormControl>
                  <Input placeholder="신고인명 입력" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="declarant_business_number"
            render={({ field }) => (
              <FormItem>
                <FormLabel>사업자번호</FormLabel>
                <FormControl>
                  <Input placeholder="사업자번호 입력 (하이픈 제외)" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="product_name"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>품목명 *</FormLabel>
                <FormControl>
                  <Input placeholder="품목명 입력" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="hs_code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>HS코드</FormLabel>
                <FormControl>
                  <Input placeholder="HS코드 6~10자리" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="origin_country"
            render={({ field }) => (
              <FormItem>
                <FormLabel>원산지</FormLabel>
                <FormControl>
                  <Input placeholder="국가코드 (예: KR, US)" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>수량</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="0" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="unit"
            render={({ field }) => (
              <FormItem>
                <FormLabel>단위</FormLabel>
                <FormControl>
                  <Input placeholder="예: EA, KG" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="declared_value"
            render={({ field }) => (
              <FormItem>
                <FormLabel>신고가격</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="0" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="currency"
            render={({ field }) => (
              <FormItem>
                <FormLabel>통화</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="JPY">JPY</SelectItem>
                    <SelectItem value="CNY">CNY</SelectItem>
                    <SelectItem value="KRW">KRW</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="transport_type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>운송수단</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="선택" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="air">항공</SelectItem>
                    <SelectItem value="sea">해상</SelectItem>
                    <SelectItem value="land">육상</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

        </div>

        <div className="flex justify-end gap-2">
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {isLoading ? "저장 중..." : "저장"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
