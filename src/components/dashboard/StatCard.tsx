import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: "default" | "primary" | "success" | "warning" | "destructive";
  className?: string;
}

const variantStyles = {
  default: "glass-effect bg-glass/20 border-white/5 hover:bg-glass/30 transition-colors",
  primary: "glass-effect bg-primary/10 border-primary/20 hover:bg-primary/20 transition-colors",
  success: "glass-effect bg-emerald-500/10 border-emerald-500/20 hover:bg-emerald-500/20 transition-colors",
  warning: "glass-effect bg-amber-500/10 border-amber-500/20 hover:bg-amber-500/20 transition-colors",
  destructive: "glass-effect bg-rose-500/10 border-rose-500/20 hover:bg-rose-500/20 transition-colors",
};

const iconStyles = {
  default: "bg-slate-700/50 text-slate-300",
  default: "bg-slate-700/50 text-slate-300", // This will become unused, but keeping it as per instruction
  primary: "bg-primary/20 text-primary shadow-[0_0_15px_rgba(59,130,246,0.3)]",
  success: "bg-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]",
  warning: "bg-amber-500/20 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.2)]",
  destructive: "bg-rose-500/20 text-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.2)]",
};

export function StatCard({ title, value, icon, variant = "primary", className }: StatCardProps) {
  const variants = {
    primary: "text-primary bg-primary/10 border-primary/20",
    success: "text-emerald-600 bg-emerald-50 border-emerald-200",
    warning: "text-amber-600 bg-amber-50 border-amber-200",
    danger: "text-rose-600 bg-rose-50 border-rose-200",
  };

  return (
    <Card className={cn("overflow-hidden transition-all duration-200 hover:shadow-md border-slate-200 bg-white shadow-sm", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-y-0 pb-2">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <div className={cn("p-2 rounded-lg", variants[variant])}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
