import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  FileText,
  Calendar as CalendarIcon,
  RefreshCcw,
  MoreHorizontal,
  Settings2,
  ChevronLeft,
  ChevronRight,
  Filter
} from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; // Kept for compatibility if needed, but styling overrides
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import {
  useDeclarations,
  useCreateDeclaration,
  useDeclarationsCount,
  useBulkUpdateDeclarations,
} from "@/hooks/useDeclarations";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { DeclarationForm } from "@/components/declarations/DeclarationForm";
import { format, differenceInHours, differenceInMinutes } from "date-fns";
import { ko } from "date-fns/locale";
import { DateRange } from "react-day-picker";
import { VirtualTable } from "@/components/ui/virtual-table";
import {
  ColumnDef,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";
import type { CustomsDeclaration } from "@/types/customs";

const statusStyles: Record<string, string> = {
  pending: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  processing: "bg-primary/10 text-primary border-primary/20",
  completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  rejected: "bg-rose-500/10 text-rose-500 border-rose-500/20",
};

const statusLabels: Record<string, string> = {
  pending: "대기",
  processing: "처리중",
  completed: "완료",
  rejected: "반려",
};

import { useSearchParams } from "react-router-dom";

// ... existing imports

export default function DeclarationsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States from URL
  const importerQuery = searchParams.get("importer") || "";
  const brokerQuery = searchParams.get("broker") || "";
  const statusFilter = searchParams.get("status") || "all";
  const typeFilter = searchParams.get("type") || "all";
  
  const fromDateParam = searchParams.get("from_date");
  const toDateParam = searchParams.get("to_date");
  
  const [dateRange, setDateRange] = useState<DateRange | undefined>(
    fromDateParam ? {
      from: new Date(fromDateParam),
      to: toDateParam ? new Date(toDateParam) : undefined
    } : undefined
  );

  // Pagination & Sorting States from URL
  const page = parseInt(searchParams.get("page") || "0", 10);
  const pageSize = parseInt(searchParams.get("size") || "50", 10);
  const sortId = searchParams.get("sort_id") || "created_at";
  const sortDesc = searchParams.get("sort_desc") !== "false"; // Default true

  const sorting: SortingState = [{ id: sortId, desc: sortDesc }];
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  // Update URL helper
  const updateParams = (updates: Record<string, string | null | undefined>) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") {
        newParams.delete(key);
      } else {
        newParams.set(key, String(value));
      }
    });
    setSearchParams(newParams);
  };

  const setImporterQuery = (val: string) => updateParams({ importer: val, page: "0" });
  const setBrokerQuery = (val: string) => updateParams({ broker: val, page: "0" });
  const setStatusFilter = (val: string) => updateParams({ status: val, page: "0" });
  const setTypeFilter = (val: string) => updateParams({ type: val, page: "0" });
  const setPage = (updater: number | ((p: number) => number)) => {
    const newPage = typeof updater === "function" ? updater(page) : updater;
    updateParams({ page: String(newPage) });
  };
  const setSorting = (updater: SortingState | ((s: SortingState) => SortingState)) => {
    // Adapter for react-table's functional updates
    // In this simple case we just take the first sort
    const newSort = typeof updater === "function" ? updater(sorting) : updater;
    if (newSort.length > 0) {
      updateParams({ sort_id: newSort[0].id, sort_desc: String(newSort[0].desc) });
    }
  };

  // Sync Date Range to URL
  useEffect(() => {
    if (dateRange?.from) {
      updateParams({
        from_date: dateRange.from.toISOString(),
        to_date: dateRange.to?.toISOString()
      });
    } else {
       // Only clear if they were present to avoid loops
       if (searchParams.has("from_date")) {
         updateParams({ from_date: null, to_date: null });
       }
    }
  }, [dateRange]);

  // Data Fetching
  const filters = useMemo(
    () => ({
      taxpayer_name: importerQuery,
      declarant_name: brokerQuery,
      status: statusFilter,
      declaration_type: typeFilter,
      from_date: fromDateParam,
      to_date: toDateParam,
    }),
    [importerQuery, brokerQuery, statusFilter, typeFilter, fromDateParam, toDateParam],
  );

  const { data: declarations = [], isLoading } = useDeclarations({
    page,
    pageSize,
    sortBy: sortId,
    sortOrder: sortDesc ? "desc" : "asc",
    filters,
  });

  const { data: totalCount = 0 } = useDeclarationsCount(filters);

  const createDeclaration = useCreateDeclaration();
  const bulkUpdate = useBulkUpdateDeclarations();

  // UI States
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const handleReset = () => {
    setSearchParams({});
    setDateRange(undefined);
  };

  const handleBulkAction = async (action: "approve" | "reject") => {
    if (selectedIds.size === 0) return;

    const statusMap = {
      approve: "completed",
      reject: "rejected",
    };

    try {
      await bulkUpdate.mutateAsync({
        ids: Array.from(selectedIds),
        status: statusMap[action],
      });

      toast({
        title: "일괄 작업 완료",
        description: `${selectedIds.size}개 항목이 ${action === "approve" ? "승인" : "반려"}되었습니다.`,
      });
      setSelectedIds(new Set());
    } catch (error) {
      toast({
        title: "오류",
        description: "일괄 작업을 처리하는 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    }
  };

  const calculateProcessingTime = (
    created: string,
    processed: string | null,
  ) => {
    if (!processed) return "-";
    const start = new Date(created);
    const end = new Date(processed);
    const hours = differenceInHours(end, start);
    const minutes = differenceInMinutes(end, start) % 60;
    return `${hours}h ${minutes}m`;
  };

  const toggleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(declarations.map((d) => d.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  // Columns API Definition
  const columns = useMemo<ColumnDef<CustomsDeclaration>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={
              declarations.length > 0 &&
              selectedIds.size === declarations.length
            }
            onCheckedChange={(checked) => toggleSelectAll(!!checked)}
            aria-label="Select all"
            className="mx-2 border-white/20 data-[state=checked]:bg-primary data-[state=checked]:text-white"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={selectedIds.has(row.original.id)}
            onCheckedChange={() => toggleSelect(row.original.id)}
            onClick={(e) => e.stopPropagation()}
            className="mx-2 border-white/20 data-[state=checked]:bg-primary data-[state=checked]:text-white"
          />
        ),
        size: 40,
        enableSorting: false,
      },
      {
        accessorKey: "declaration_number",
        header: "신고번호",
        cell: ({ row }) => (
          <span className="font-medium text-primary hover:underline cursor-pointer">
            {row.original.declaration_number}
          </span>
        ),
        size: 140,
      },
      {
        accessorKey: "taxpayer_name",
        header: "납세의무자",
        cell: ({ row }) => <span className="text-slate-300">{row.original.taxpayer_name || "-"}</span>,
        size: 120,
      },
      {
        accessorKey: "declarant_name",
        header: "관세사",
        cell: ({ row }) => <span className="text-slate-400">{row.original.declarant_name || "-"}</span>,
        size: 120,
      },
      {
        accessorKey: "status",
        header: "상태",
        cell: ({ row }) => (
          <Badge
            variant="outline"
            className={cn(
              "px-2.5 py-0.5 rounded-full text-xs font-semibold backdrop-blur-sm",
              statusStyles[row.original.status] || "bg-slate-500/10 text-slate-400"
            )}
          >
            {statusLabels[row.original.status] || row.original.status}
          </Badge>
        ),
        size: 100,
      },
      {
        accessorKey: "created_at",
        header: "일자",
        cell: ({ row }) =>
          <span className="text-slate-400 text-sm font-mono">{format(new Date(row.original.created_at), "yyyy-MM-dd")}</span>,
        size: 100,
      },
      {
        id: "processing_time",
        header: "소요시간",
        cell: ({ row }) =>
          <span className="text-xs text-slate-500">{calculateProcessingTime(
            row.original.created_at,
            row.original.processed_at,
          )}</span>,
        size: 80,
        enableSorting: false,
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-white/10 text-slate-400 hover:text-white">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-slate-900 border-white/10 text-white">
              <DropdownMenuLabel>작업</DropdownMenuLabel>
              <DropdownMenuItem
                className="hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                onClick={() => navigate(`/declarations/${row.original.id}`)}
              >
                상세 보기
              </DropdownMenuItem>
              <DropdownMenuItem
                className="hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                onClick={() =>
                  navigator.clipboard.writeText(row.original.declaration_number)
                }
              >
                번호 복사
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
        size: 50,
        enableSorting: false,
      },
    ],
    [selectedIds, declarations, navigate],
  );

  const handleCreateDeclaration = async (data: Record<string, unknown>) => {
    try {
      await createDeclaration.mutateAsync(data);
      setIsCreateOpen(false);
      toast({
        title: "성공",
        description: "새로운 신고서가 생성되었습니다.",
      });
    } catch (error) {
      toast({
        title: "오류",
        description: "신고서 생성에 실패했습니다.",
        variant: "destructive",
      });
    }
  };

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
              <span>홈</span>
              <span className="text-slate-700">/</span>
              <span className="text-primary">수입 현황</span>
            </div>
            <h1 className="text-3xl font-display font-bold text-white tracking-tight">
              수입 화물 현황
            </h1>
          </div>
          <div className="flex gap-3">
             <Button variant="outline" className="glass-effect border-white/10 text-slate-300 hover:bg-white/5 hover:text-white">
                <FileText className="w-4 h-4 mr-2" />
                내보내기
             </Button>
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
                  <Plus className="w-4 h-4 mr-2" />
                  신규 신고서 작성
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border-white/10 text-white">
                <DialogHeader>
                  <DialogTitle>신규 신고서</DialogTitle>
                </DialogHeader>
                <DeclarationForm
                  onSubmit={handleCreateDeclaration}
                  isLoading={createDeclaration.isPending}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Filters Toolbar */}
        <div className="glass-effect bg-glass/20 border border-white/5 rounded-xl p-4 space-y-4">
            <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search */}
                    <div className="relative col-span-2">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <Input
                        placeholder="납세의무자 또는 관세사 검색..."
                        value={importerQuery}
                        onChange={(e) => setImporterQuery(e.target.value)}
                        className="pl-10 bg-slate-900/50 border-white/10 text-white placeholder:text-slate-600 focus:border-primary/50"
                        />
                    </div>
                     {/* Status Filter */}
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="bg-slate-900/50 border-white/10 text-white">
                        <div className="flex items-center gap-2">
                            <Filter className="w-3.5 h-3.5 text-slate-400" />
                            <SelectValue placeholder="상태" />
                        </div>
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-white/10 text-white">
                        <SelectItem value="all">전체 상태</SelectItem>
                        <SelectItem value="pending">대기</SelectItem>
                        <SelectItem value="processing">처리중</SelectItem>
                        <SelectItem value="completed">완료</SelectItem>
                        <SelectItem value="rejected">반려</SelectItem>
                      </SelectContent>
                    </Select>

                     {/* Date Button */}
                     <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full justify-start text-left font-normal bg-slate-900/50 border-white/10 text-white hover:bg-white/5",
                            !dateRange && "text-slate-500",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {dateRange?.from ? (
                            dateRange.to ? (
                              <>
                                {format(dateRange.from, "yyyy-MM-dd")} -{" "}
                                {format(dateRange.to, "yyyy-MM-dd")}
                              </>
                            ) : (
                              format(dateRange.from, "yyyy-MM-dd")
                            )
                          ) : (
                            <span>기간 선택</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-slate-900 border-white/10" align="start">
                        <Calendar
                          initialFocus
                          mode="range"
                          defaultMonth={dateRange?.from}
                          selected={dateRange}
                          onSelect={setDateRange}
                          numberOfMonths={2}
                          className="bg-slate-900 text-white"
                        />
                      </PopoverContent>
                    </Popover>
                </div>
                
                 {/* Reset */}
                <Button
                    variant="ghost"
                    onClick={handleReset}
                    className="px-3 text-slate-400 hover:text-white hover:bg-white/5"
                >
                    <RefreshCcw className="w-4 h-4" />
                </Button>
            </div>
        </div>

        {/* Selected Items Bar */}
        {selectedIds.size > 0 && (
             <div className="glass-effect bg-primary/10 border border-primary/20 rounded-xl p-3 flex items-center justify-between animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center gap-4">
                  <span className="font-medium text-primary ml-2">
                    {selectedIds.size}개 선택됨
                  </span>
                  <div className="h-4 w-px bg-white/10" />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedIds(new Set())}
                    className="text-slate-400 hover:text-white h-8"
                  >
                    취소
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleBulkAction("approve")}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white border-0 h-8"
                  >
                    승인
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleBulkAction("reject")}
                    className="bg-rose-600 hover:bg-rose-700 border-0 h-8"
                  >
                    반려
                  </Button>
                </div>
             </div>
        )}

        {/* Main Table Container */}
        <div className="glass-effect bg-glass/20 border border-white/5 rounded-xl overflow-hidden shadow-lg flex flex-col min-h-[600px]">
           {/* Table Header (Custom if needed, but VirtualTable handles headers usually) */}
           <div className="p-1 flex-1">
             {/* Note: VirtualTable usually has its own internal styling. We might need to override CSS or pass classes if it supports it. 
                 Assuming VirtualTable uses Shadcn Table, we can style standard table elements via global CSS or pass className.
                 Here we wrap it. */}
                <VirtualTable
                    data={declarations}
                    columns={columns}
                    height="600px"
                    isLoading={isLoading}
                    sorting={sorting}
                    onSortingChange={setSorting}
                    columnVisibility={columnVisibility}
                    onColumnVisibilityChange={setColumnVisibility}
                    onRowClick={(row) => navigate(`/declarations/${row.id}`)}
                    className="text-white"
                />
           </div>

           {/* Pagination Footer */}
           <div className="px-6 py-4 border-t border-white/5 bg-slate-900/40 backdrop-blur-md flex items-center justify-between shrink-0">
                <p className="text-sm text-slate-500">
                    전체 <span className="text-white font-semibold">{totalCount.toLocaleString()}</span>개 중 <span className="text-white font-semibold">{page * pageSize + 1}-{Math.min((page + 1) * pageSize, totalCount)}</span> 표시
                </p>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                        disabled={page === 0 || isLoading}
                        className="w-9 h-9 border-white/10 bg-transparent text-slate-400 hover:text-white hover:bg-white/5 disabled:opacity-30"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button className="w-9 h-9 bg-primary text-white font-bold shadow-lg shadow-primary/20 pointer-events-none">
                        {page + 1}
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                        disabled={page >= totalPages - 1 || isLoading}
                        className="w-9 h-9 border-white/10 bg-transparent text-slate-400 hover:text-white hover:bg-white/5 disabled:opacity-30"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
           </div>
        </div>
      </div>
    </AppLayout>
  );
}
