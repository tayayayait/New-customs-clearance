import { Search, Bell, User } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 z-10 sticky top-0 shadow-sm">
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search for BOL, Container, or declaration..." 
            className="w-full bg-slate-100/50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-display"
          />
        </div>
      </div>
      
      {/* Actions */}
      <div className="flex items-center gap-4 ml-6">
        <button className="relative p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-slate-50 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="h-8 w-px bg-slate-200"></div>
        
        <button className="flex items-center gap-3 pl-2 pr-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors group">
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center">
             <User className="w-4 h-4 text-slate-600" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors">Admin</p>
            <p className="text-xs text-slate-500">Customs Manager</p>
          </div>
        </button>
      </div>
    </header>
  );
}
