import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import type { DashboardStats } from "@/types/customs";

interface StatusChartProps {
  stats: DashboardStats;
}

const COLORS = {
  pending: "hsl(var(--warning))",
  processing: "hsl(var(--primary))",
  completed: "hsl(var(--success))",
  rejected: "hsl(var(--destructive))",
};

export function StatusChart({ stats }: StatusChartProps) {
  const data = [
    { name: "대기중", value: stats.pendingCount, color: COLORS.pending },
    { name: "처리중", value: stats.processingCount, color: COLORS.processing },
    { name: "완료", value: stats.completedCount, color: COLORS.completed },
    { name: "반려", value: stats.rejectedCount, color: COLORS.rejected },
  ].filter(item => item.value > 0);

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">처리 현황</CardTitle>
        </CardHeader>
        <CardContent className="h-64 flex items-center justify-center">
          <p className="text-muted-foreground">데이터가 없습니다</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">처리 현황</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => [`${value}건`, ""]}
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
