import { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Clock, CheckCircle, TrendingUp, CalendarDays, AlertCircle, GripHorizontal, RotateCcw } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusChart } from "@/components/dashboard/StatusChart";
import { ErrorLogTable } from "@/components/dashboard/ErrorLogTable";
import { TopImportersChart } from "@/components/dashboard/TopImportersChart";
import { SystemLogs } from "@/components/dashboard/SystemLogs";
import { useDashboardStats, useRecentErrors, useTopImporters, useSystemLogs } from "@/hooks/useDashboard";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Responsive, useContainerWidth } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

// Default Layout Definition
const defaultLayouts = {
  lg: [
    { i: "daily", x: 0, y: 0, w: 3, h: 4, minW: 2, minH: 3 },
    { i: "monthly", x: 3, y: 0, w: 3, h: 4, minW: 2, minH: 3 },
    { i: "avgTime", x: 6, y: 0, w: 3, h: 4, minW: 2, minH: 3 },
    { i: "success", x: 9, y: 0, w: 3, h: 4, minW: 2, minH: 3 },
    { i: "statusChart", x: 0, y: 4, w: 6, h: 10, minW: 4, minH: 8 },
    { i: "topImporters", x: 6, y: 4, w: 6, h: 10, minW: 4, minH: 8 },
    { i: "errorLog", x: 0, y: 14, w: 6, h: 10, minW: 4, minH: 6 },
    { i: "systemLog", x: 6, y: 14, w: 6, h: 10, minW: 4, minH: 6 },
  ],
  md: [
    { i: "daily", x: 0, y: 0, w: 5, h: 4 },
    { i: "monthly", x: 5, y: 0, w: 5, h: 4 },
    { i: "avgTime", x: 0, y: 4, w: 5, h: 4 },
    { i: "success", x: 5, y: 4, w: 5, h: 4 },
    { i: "statusChart", x: 0, y: 8, w: 10, h: 9 },
    { i: "topImporters", x: 0, y: 17, w: 10, h: 9 },
    { i: "errorLog", x: 0, y: 26, w: 10, h: 8 },
    { i: "systemLog", x: 0, y: 34, w: 10, h: 8 },
  ],
};

const STORAGE_KEY = "dashboard-layout-v1";

interface WidgetProps {
  style?: React.CSSProperties;
  className?: string;
  onMouseDown?: React.MouseEventHandler;
  onMouseUp?: React.MouseEventHandler;
  onTouchEnd?: React.TouchEventHandler;
  children: React.ReactNode;
  title?: string;
  onClick?: () => void;
}

// Custom Widget Wrapper to handle drag handle logic
// Custom Widget Wrapper to handle drag handle logic
const WidgetWrapper = ({ style, className, onMouseDown, onMouseUp, onTouchEnd, children, onClick, ...props }: WidgetProps) => {
  return (
    <div
      style={style}
      className={`${className} bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden transition-all hover:shadow-md`}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onTouchEnd={onTouchEnd}
      onClick={onClick}
      {...props}
    >
      <div className="drag-handle h-6 bg-slate-50 w-full flex items-center justify-center cursor-move hover:bg-slate-100 transition-colors group border-b border-slate-100">
        <GripHorizontal className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
      </div>
      <div className="flex-1 p-4 overflow-auto min-h-0">
        {children}
      </div>
    </div>
  );
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: recentErrors = [], isLoading: errorsLoading } = useRecentErrors();
  const { data: topImporters = [], isLoading: importersLoading } = useTopImporters();
  const { data: systemLogs = [], isLoading: logsLoading } = useSystemLogs();

  const { width: containerWidth, containerRef, mounted: containerMounted } = useContainerWidth();

  const [layouts, setLayouts] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultLayouts;
  });

  const onLayoutChange = useCallback((layout: any[], allLayouts: any) => {
    setLayouts(allLayouts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allLayouts));
  }, []);

  const handleReset = () => {
    setLayouts(defaultLayouts);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">대시보드 현황</h1>
            <p className="text-slate-500 mt-1">실시간 통관 모니터링 및 성과 지표</p>
          </div>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="w-4 h-4 mr-2" />
            레이아웃 초기화
          </Button>
        </div>

        {stats?.schemaMissing && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>데이터베이스 스키마 누락</AlertTitle>
            <AlertDescription>
              필수 테이블을 찾을 수 없습니다. 마이그레이션을 적용해주십시오.
            </AlertDescription>
          </Alert>
        )}

        {statsLoading ? (
            <div className="grid grid-cols-4 gap-4">
              <Skeleton className="h-32" /><Skeleton className="h-32" />
              <Skeleton className="h-32" /><Skeleton className="h-32" />
            </div>
        ) : (
          <div ref={containerRef}>
            {containerMounted && (
              <Responsive
                className="layout"
                width={containerWidth}
                layouts={layouts}
                breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
                rowHeight={30}
                // @ts-ignore
                draggableHandle=".drag-handle"
                onLayoutChange={onLayoutChange}
                margin={[16, 16]}
              >
            <div key="daily">
              <WidgetWrapper onClick={() => navigate("/declarations?from_date=" + new Date().toISOString().split('T')[0])} className="cursor-pointer">
                <div className="h-full flex items-center justify-center">
                  <StatCard
                    title="일일 통관 건수"
                    value={stats?.todayCount || 0}
                    icon={<CalendarDays className="w-6 h-6" />}
                    variant="primary"
                    className="border-0 shadow-none pointer-events-none"
                  />
                </div>
              </WidgetWrapper>
            </div>
            <div key="monthly">
              <WidgetWrapper onClick={() => navigate("/declarations?from_date=" + new Date().toISOString().slice(0, 7) + "-01")} className="cursor-pointer">
                 <div className="h-full flex items-center justify-center">
                  <StatCard
                    title="월간 통과 건수"
                    value={stats?.monthlyCount || 0}
                    icon={<FileText className="w-6 h-6" />}
                    variant="default"
                    className="border-0 shadow-none pointer-events-none"
                  />
                </div>
              </WidgetWrapper>
            </div>
            <div key="avgTime">
              <WidgetWrapper>
                 <div className="h-full flex items-center justify-center">
                  <StatCard
                    title="평균 처리 시간"
                    value={stats?.avgProcessingTimeStr || "-"}
                    icon={<Clock className="w-6 h-6" />}
                    variant="warning"
                    className="border-0 shadow-none"
                  />
                </div>
              </WidgetWrapper>
            </div>
            <div key="success">
              <WidgetWrapper onClick={() => navigate("/declarations?status=completed")} className="cursor-pointer">
                 <div className="h-full flex items-center justify-center">
                  <StatCard
                    title="통관 성공률"
                    value={`${stats?.successRate || 0}%`}
                    icon={<CheckCircle className="w-6 h-6" />}
                    variant="success"
                    className="border-0 shadow-none pointer-events-none"
                  />
                 </div>
              </WidgetWrapper>
            </div>
            <div key="statusChart">
              <WidgetWrapper>
                 {stats && <StatusChart stats={stats} />}
              </WidgetWrapper>
            </div>
            <div key="topImporters">
              <WidgetWrapper>
                <TopImportersChart 
                  data={topImporters} 
                  isLoading={importersLoading} 
                  onImporterClick={(name) => navigate(`/declarations?importer=${encodeURIComponent(name)}`)}
                />
              </WidgetWrapper>
            </div>
            <div key="errorLog">
              <WidgetWrapper>
                <ErrorLogTable 
                  logs={recentErrors} 
                  isLoading={errorsLoading} 
                  onLogClick={(id) => navigate(`/declarations/${id}`)}
                />
              </WidgetWrapper>
            </div>
            <div key="systemLog">
              <WidgetWrapper>
                 <SystemLogs logs={systemLogs} isLoading={logsLoading} />
              </WidgetWrapper>
            </div>
              </Responsive>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
