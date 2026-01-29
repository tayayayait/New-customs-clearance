import { useState } from "react";
import { Bot, Activity, Settings, Plus, Zap, CheckCircle, XCircle, Trash2 } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAgents, useUpdateAgent, useAutomationRules, useCreateAutomationRule, useDeleteAutomationRule } from "@/hooks/useAgents";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { classifyHSCode, type HSCodeResult } from "@/lib/openai";
import { Loader2, Play } from "lucide-react";

const statusStyles = {
  active: "bg-[hsl(var(--success))]/20 text-[hsl(var(--success))] border-[hsl(var(--success))]/30",
  inactive: "bg-muted text-muted-foreground border-border",
  error: "bg-destructive/20 text-destructive border-destructive/30",
};

const statusLabels = {
  active: "활성",
  inactive: "비활성",
  error: "오류",
};

const typeLabels = {
  classifier: "분류 에이전트",
  validator: "검증 에이전트",
  processor: "처리 에이전트",
  notifier: "알림 에이전트",
};

const actionTypeLabels = {
  auto_approve: "자동 승인",
  flag_review: "검토 요청",
  send_notification: "알림 발송",
  reject: "자동 반려",
};

export default function AgentsPage() {
  const { data: agents = [], isLoading: agentsLoading } = useAgents();
  const { data: rules = [], isLoading: rulesLoading } = useAutomationRules();
  const updateAgent = useUpdateAgent();
  const createRule = useCreateAutomationRule();
  const deleteRule = useDeleteAutomationRule();
  
  const [isCreateRuleOpen, setIsCreateRuleOpen] = useState(false);
  const [newRule, setNewRule] = useState({
    name: "",
    description: "",
    action_type: "auto_approve",
    agent_id: "",
  });

  const [isTestOpen, setIsTestOpen] = useState(false);
  const [testAgentType, setTestAgentType] = useState<string>("");
  const [testInput, setTestInput] = useState("");
  const [testResult, setTestResult] = useState<HSCodeResult | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const handleRunTest = async () => {
    if (!testInput.trim()) return;
    
    setIsTesting(true);
    setTestResult(null);
    
    try {
      if (testAgentType === 'classifier') {
        const result = await classifyHSCode(testInput);
        setTestResult(result);
      } else {
        toast({ title: "준비 중", description: "이 에이전트 유형은 아직 테스트를 지원하지 않습니다." });
      }
    } catch (error) {
      console.error(error);
      toast({ title: "테스트 실패", description: "AI 서비스 응답 오류", variant: "destructive" });
    } finally {
      setIsTesting(false);
    }
  };

  const openTestDialog = (type: string) => {
    setTestAgentType(type);
    setTestInput(type === 'classifier' ? "ex) 100% Cotton T-Shirt, Mens" : "");
    setTestResult(null);
    setIsTestOpen(true);
  };

  const handleToggleAgent = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    try {
      await updateAgent.mutateAsync({ id, status: newStatus });
      toast({
        title: "상태 변경",
        description: `에이전트가 ${statusLabels[newStatus as keyof typeof statusLabels]} 상태로 변경되었습니다.`,
      });
    } catch (error) {
      toast({ title: "오류 발생", variant: "destructive" });
    }
  };

  const handleCreateRule = async () => {
    try {
      await createRule.mutateAsync({
        name: newRule.name,
        description: newRule.description,
        action_type: newRule.action_type,
        agent_id: newRule.agent_id || undefined,
        trigger_condition: {},
        is_active: true,
      });
      setIsCreateRuleOpen(false);
      setNewRule({ name: "", description: "", action_type: "auto_approve", agent_id: "" });
      toast({ title: "규칙 생성 완료" });
    } catch (error) {
      toast({ title: "오류 발생", variant: "destructive" });
    }
  };

  const handleDeleteRule = async (id: string) => {
    try {
      await deleteRule.mutateAsync(id);
      toast({ title: "규칙 삭제 완료" });
    } catch (error) {
      toast({ title: "오류 발생", variant: "destructive" });
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">에이전트 설정</h1>
          <p className="text-muted-foreground">AI 에이전트 및 자동화 규칙을 관리합니다</p>
        </div>

        <Tabs defaultValue="agents" className="space-y-6">
          <TabsList>
            <TabsTrigger value="agents" className="flex items-center gap-2">
              <Bot className="w-4 h-4" />
              에이전트
            </TabsTrigger>
            <TabsTrigger value="rules" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              자동화 규칙
            </TabsTrigger>
          </TabsList>

          <TabsContent value="agents" className="space-y-4">
            {agentsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Skeleton className="h-48" />
                <Skeleton className="h-48" />
                <Skeleton className="h-48" />
                <Skeleton className="h-48" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {agents.map((agent) => {
                  const successRate = agent.total_processed > 0
                    ? Math.round((agent.success_count / agent.total_processed) * 100)
                    : 0;

                  return (
                    <Card key={agent.id} className="relative">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className={cn(
                              "w-12 h-12 rounded-xl flex items-center justify-center",
                              agent.status === "active" ? "bg-primary/10" : "bg-muted"
                            )}>
                              <Bot className={cn(
                                "w-6 h-6",
                                agent.status === "active" ? "text-primary" : "text-muted-foreground"
                              )} />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{agent.name}</CardTitle>
                              <CardDescription>{agent.description}</CardDescription>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="h-8"
                              onClick={() => openTestDialog(agent.agent_type)}
                            >
                              <Play className="w-3 h-3 mr-1" />
                              테스트
                            </Button>
                            <Switch
                              checked={agent.status === "active"}
                              onCheckedChange={() => handleToggleAgent(agent.id, agent.status)}
                            />
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">상태</span>
                            <Badge className={cn("border", statusStyles[agent.status])}>
                              {statusLabels[agent.status]}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">유형</span>
                            <span className="text-sm">{typeLabels[agent.agent_type]}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">처리 건수</span>
                            <span className="text-sm font-medium">{agent.total_processed}건</span>
                          </div>
                          {agent.total_processed > 0 && (
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">성공률</span>
                              <div className="flex items-center gap-2">
                                <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-[hsl(var(--success))]" 
                                    style={{ width: `${successRate}%` }}
                                  />
                                </div>
                                <span className="text-sm font-medium">{successRate}%</span>
                              </div>
                            </div>
                          )}
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">평균 처리시간</span>
                            <span className="text-sm">{agent.avg_processing_time_ms}ms</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="rules" className="space-y-4">
            <div className="flex justify-end">
              <Dialog open={isCreateRuleOpen} onOpenChange={setIsCreateRuleOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    규칙 추가
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>자동화 규칙 추가</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>규칙명 *</Label>
                      <Input
                        value={newRule.name}
                        onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="규칙명 입력"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>설명</Label>
                      <Input
                        value={newRule.description}
                        onChange={(e) => setNewRule(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="규칙 설명 입력"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>액션 유형</Label>
                      <Select value={newRule.action_type} onValueChange={(v) => setNewRule(prev => ({ ...prev, action_type: v }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="auto_approve">자동 승인</SelectItem>
                          <SelectItem value="flag_review">검토 요청</SelectItem>
                          <SelectItem value="send_notification">알림 발송</SelectItem>
                          <SelectItem value="reject">자동 반려</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>연결 에이전트</Label>
                      <Select value={newRule.agent_id} onValueChange={(v) => setNewRule(prev => ({ ...prev, agent_id: v }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="선택" />
                        </SelectTrigger>
                        <SelectContent>
                          {agents.map(agent => (
                            <SelectItem key={agent.id} value={agent.id}>{agent.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={handleCreateRule} disabled={!newRule.name || createRule.isPending} className="w-full">
                      {createRule.isPending ? "생성 중..." : "규칙 생성"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {rulesLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-20" />
                <Skeleton className="h-20" />
              </div>
            ) : rules.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Zap className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">등록된 자동화 규칙이 없습니다</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {rules.map((rule) => (
                  <Card key={rule.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center",
                            rule.is_active ? "bg-primary/10" : "bg-muted"
                          )}>
                            <Zap className={cn(
                              "w-5 h-5",
                              rule.is_active ? "text-primary" : "text-muted-foreground"
                            )} />
                          </div>
                          <div>
                            <p className="font-medium">{rule.name}</p>
                            <p className="text-sm text-muted-foreground">{rule.description || "설명 없음"}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge variant="outline">
                            {actionTypeLabels[rule.action_type as keyof typeof actionTypeLabels]}
                          </Badge>
                          <Badge className={cn("border", rule.is_active ? statusStyles.active : statusStyles.inactive)}>
                            {rule.is_active ? "활성" : "비활성"}
                          </Badge>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteRule(rule.id)}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        <Dialog open={isTestOpen} onOpenChange={setIsTestOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>에이전트 성능 테스트</DialogTitle>
              <CardDescription>
                {testAgentType === 'classifier' ? '물품 설명을 입력하면 HS코드를 추천합니다.' : '에이전트를 테스트합니다.'}
              </CardDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>테스트 입력값 (Item Description)</Label>
                <Input 
                  value={testInput} 
                  onChange={(e) => setTestInput(e.target.value)} 
                  placeholder="물품 영문/국문 설명 입력..."
                />
              </div>

              {testResult && (
                <div className="rounded-lg border bg-muted/50 p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-lg">{testResult.hsCode}</span>
                    <Badge variant={testResult.confidence > 0.8 ? "default" : "secondary"}>
                      신뢰도: {Math.round(testResult.confidence * 100)}%
                    </Badge>
                  </div>
                  <p className="text-sm text-foreground">{testResult.reasoning}</p>
                </div>
              )}

              <Button onClick={handleRunTest} disabled={isTesting || !testInput} className="w-full">
                {isTesting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    분석 중...
                  </>
                ) : (
                  "테스트 실행"
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
