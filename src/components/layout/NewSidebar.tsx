import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Settings, ChevronLeft, ChevronRight, Package, ClipboardList } from 'lucide-react';

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside 
      className={cn(
        "h-full bg-sidebar border-r border-border flex flex-col transition-all duration-300 relative z-20 shadow-sm",
        collapsed ? "w-20" : "w-[250px]"
      )}
    >
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-border shrink-0 bg-white">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0 shadow-sm">
          <Package className="w-5 h-5 text-white" />
        </div>
        <span className={cn(
          "ml-3 font-display font-bold text-xl tracking-tight text-primary transition-opacity duration-300",
          collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100"
        )}>
          AI Customs
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar bg-white">
        <p className={cn(
          "px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 transition-opacity duration-300",
          collapsed && "opacity-0"
        )}>
          메인 메뉴
        </p>
        
        <NavItem to="/" icon={LayoutDashboard} label="대시보드" collapsed={collapsed} />
        <NavItem to="/import-status" icon={ClipboardList} label="수입 현황" collapsed={collapsed} />
        
        <div className="my-4 border-t border-border" />
        
        <NavItem to="/settings" icon={Settings} label="설정" collapsed={collapsed} />
      </nav>

      {/* Collapse Toggle */}
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="h-12 border-t border-border flex items-center justify-center text-slate-400 hover:text-primary hover:bg-slate-50 transition-colors bg-white"
      >
        {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
      </button>
    </aside>
  );
}

function NavItem({ to, icon: Icon, label, collapsed }: { to: string, icon: any, label: string, collapsed: boolean }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => cn(
        "flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group relative font-medium",
        isActive 
          ? "bg-slate-100 text-primary shadow-sm" 
          : "text-slate-500 hover:text-primary hover:bg-slate-50"
      )}
    >
      {({ isActive }) => (
        <>
          <Icon className={cn("w-5 h-5 shrink-0 transition-colors", collapsed ? "mx-auto" : "mr-3", isActive ? "text-primary" : "text-slate-400 group-hover:text-primary")} />
          <span className={cn(
            "transition-all duration-300 overflow-hidden whitespace-nowrap",
            collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
          )}>
            {label}
          </span>
          {collapsed && (
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
              {label}
            </div>
          )}
        </>
      )}
    </NavLink>
  );
}
