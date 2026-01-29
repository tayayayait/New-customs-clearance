import { useState } from "react";
import { Settings, Database, Bell, Shield, RefreshCw, AlertTriangle, Info, AlertCircle, XCircle, Clock } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSystemSettings, useUpdateSystemSetting, useSystemLogs } from "@/hooks/useSystemSettings";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const logLevelStyles = {
  debug: "bg-muted text-muted-foreground",
  info: "bg-[hsl(var(--info))]/20 text-[hsl(var(--info))]",
  warn: "bg-[hsl(var(--warning))]/20 text-[hsl(var(--warning))]",
  error: "bg-destructive/20 text-destructive",
  critical: "bg-destructive text-destructive-foreground",
};

const logLevelIcons = {
  debug: Info,
  info: Info,
  warn: AlertTriangle,
  error: AlertCircle,
  critical: XCircle,
};

const categoryLabels = {
  agent: "에이전트",
  declaration: "신고서",
  system: "시스템",
  automation: "자동화",
};

export default function SystemPage() {
  const { data: settings = [], isLoading: settingsLoading } = useSystemSettings();
  const { data: logs = [], isLoading: logsLoading, refetch: refetchLogs } = useSystemLogs(100);
  const updateSetting = useUpdateSystemSetting();

  const handleToggleSetting = async (id: string, currentValue: unknown) => {
    const newValue = currentValue === "true" || currentValue === true ? "false" : "true";
    try {
      await updateSetting.mutateAsync({ id, setting_value: newValue });
      toast({ title: "설정 변경 완료" });
    } catch (error) {
      toast({ title: "오류 발생", variant: "destructive" });
    }
  };

  const getSettingValue = (key: string) => {
    const setting = settings.find(s => s.setting_key === key);
    return setting?.setting_value;
  };

  const getSettingId = (key: string) => {
    const setting = settings.find(s => s.setting_key === key);
    return setting?.id;
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">시스템 관리</h1>
          <p className="text-muted-foreground">시스템 설정 및 로그를 관리합니다</p>
        </div>

        <Tabs defaultValue="settings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              시스템 설정
            </TabsTrigger>
            <TabsTrigger value="logs" className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              시스템 로그
            </TabsTrigger>
          </TabsList>

          <TabsContent value="settings" className="space-y-6">
            {settingsLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-48" />
                <Skeleton className="h-48" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 일반 설정 */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      일반 설정
                    </CardTitle>
                    <CardDescription>시스템 기본 동작을 설정합니다</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>자동 처리 활성화</Label>
                        <p className="text-sm text-muted-foreground">신고서 자동 처리 기능</p>
                      </div>
                      <Switch
                        checked={getSettingValue("auto_process_enabled") === "true" || getSettingValue("auto_process_enabled") === true}
                        onCheckedChange={() => {
                          const id = getSettingId("auto_process_enabled");
                          if (id) handleToggleSetting(id, getSettingValue("auto_process_enabled"));
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>최대 동시 처리 스레드</Label>
                      <Input 
                        type="number" 
                        value={String(getSettingValue("max_processing_threads") || "4").replace(/"/g, '')}
                        disabled
                        className="w-32"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>데이터 보관 기간 (일)</Label>
                      <Input 
                        type="number" 
                        value={String(getSettingValue("retention_days") || "365").replace(/"/g, '')}
                        disabled
                        className="w-32"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* 알림 설정 */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5" />
                      알림 설정
                    </CardTitle>
                    <CardDescription>알림 수신 설정을 관리합니다</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>알림 수신 이메일</Label>
                      <Input 
                        type="email"
                        value={String(getSettingValue("notification_email") || "").replace(/"/g, '')}
                        disabled
                        placeholder="이메일 주소"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* 시스템 상태 */}
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      시스템 상태
                    </CardTitle>
                    <CardDescription>현재 시스템 상태를 확인합니다</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 rounded-lg bg-[hsl(var(--success))]/10 border border-[hsl(var(--success))]/20">
                        <p className="text-sm text-muted-foreground">데이터베이스</p>
                        <p className="text-lg font-semibold text-[hsl(var(--success))]">정상</p>
                      </div>
                      <div className="p-4 rounded-lg bg-[hsl(var(--success))]/10 border border-[hsl(var(--success))]/20">
                        <p className="text-sm text-muted-foreground">에이전트 서비스</p>
                        <p className="text-lg font-semibold text-[hsl(var(--success))]">정상</p>
                      </div>
                      <div className="p-4 rounded-lg bg-[hsl(var(--success))]/10 border border-[hsl(var(--success))]/20">
                        <p className="text-sm text-muted-foreground">알림 서비스</p>
                        <p className="text-lg font-semibold text-[hsl(var(--success))]">정상</p>
                      </div>
                      <div className="p-4 rounded-lg bg-[hsl(var(--success))]/10 border border-[hsl(var(--success))]/20">
                        <p className="text-sm text-muted-foreground">API 서비스</p>
                        <p className="text-lg font-semibold text-[hsl(var(--success))]">정상</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="logs" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">최근 시스템 로그</h3>
                <p className="text-sm text-muted-foreground">최근 100개의 로그를 표시합니다</p>
              </div>
              <Button variant="outline" onClick={() => refetchLogs()}>
                <RefreshCw className="w-4 h-4 mr-2" />
                새로고침
              </Button>
            </div>

            <Card>
              <CardContent className="p-0">
                {logsLoading ? (
                  <div className="p-4 space-y-3">
                    <Skeleton className="h-16" />
                    <Skeleton className="h-16" />
                    <Skeleton className="h-16" />
                  </div>
                ) : logs.length === 0 ? (
                  <div className="py-12 text-center">
                    <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">로그가 없습니다</p>
                  </div>
                ) : (
                  <ScrollArea className="h-[600px]">
                    <div className="divide-y">
                      {logs.map((log) => {
                        const Icon = logLevelIcons[log.log_level];
                        return (
                          <div key={log.id} className="p-4 hover:bg-muted/50">
                            <div className="flex items-start gap-3">
                              <div className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                                logLevelStyles[log.log_level]
                              )}>
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <Badge variant="outline" className="text-xs">
                                    {categoryLabels[log.category as keyof typeof categoryLabels]}
                                  </Badge>
                                  <Badge className={cn("text-xs border-0", logLevelStyles[log.log_level])}>
                                    {log.log_level.toUpperCase()}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {new Date(log.created_at).toLocaleString("ko-KR")}
                                  </span>
                                </div>
                                <p className="text-sm text-foreground">{log.message}</p>
                                {log.details && (
                                  <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto max-h-32">
                                    {JSON.stringify(log.details, null, 2)}
                                  </pre>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
