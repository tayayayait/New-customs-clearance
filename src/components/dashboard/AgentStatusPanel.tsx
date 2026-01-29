import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Activity, CheckCircle, XCircle } from "lucide-react";
import type { Agent } from "@/types/customs";
import { cn } from "@/lib/utils";

interface AgentStatusPanelProps {
  agents: Agent[];
}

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
  classifier: "분류",
  validator: "검증",
  processor: "처리",
  notifier: "알림",
};

export function AgentStatusPanel({ agents }: AgentStatusPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Bot className="w-5 h-5" />
          에이전트 상태
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {agents.map((agent) => {
            const successRate = agent.total_processed > 0 
              ? Math.round((agent.success_count / agent.total_processed) * 100)
              : 0;

            return (
              <div
                key={agent.id}
                className="flex items-center justify-between p-3 rounded-lg border border-border bg-card"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    agent.status === "active" ? "bg-[hsl(var(--success))]/10" : "bg-muted"
                  )}>
                    {agent.status === "active" ? (
                      <Activity className="w-5 h-5 text-[hsl(var(--success))]" />
                    ) : agent.status === "error" ? (
                      <XCircle className="w-5 h-5 text-destructive" />
                    ) : (
                      <Bot className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{agent.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {typeLabels[agent.agent_type]} • 처리: {agent.total_processed}건
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {agent.total_processed > 0 && (
                    <div className="flex items-center gap-1 text-sm">
                      <CheckCircle className="w-4 h-4 text-[hsl(var(--success))]" />
                      <span className="text-muted-foreground">{successRate}%</span>
                    </div>
                  )}
                  <Badge className={cn("border", statusStyles[agent.status])}>
                    {statusLabels[agent.status]}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
