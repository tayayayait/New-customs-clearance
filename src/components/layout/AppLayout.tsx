import { ReactNode } from "react";
import { Sidebar } from "./NewSidebar";
import { Header } from "./NewHeader";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground font-display selection:bg-primary/10">
       <Sidebar />
       <div className="flex-1 flex flex-col overflow-hidden relative z-10 transition-colors duration-300">
         <Header />
         <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50/50 p-6 relative">
            <div className="max-w-[1920px] mx-auto">
              {children}
            </div>
         </main>
       </div>
    </div>
  );
}
