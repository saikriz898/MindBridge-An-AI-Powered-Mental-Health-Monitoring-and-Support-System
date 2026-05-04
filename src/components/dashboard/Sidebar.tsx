"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ClipboardCheck,
  Smile,
  BookOpen,
  MessageSquare,
  TrendingUp,
  Users,
  Settings,
  LogOut,
  Brain,
  ChevronRight
} from "lucide-react";
import { signOut } from "next-auth/react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Assessments", href: "/assessment", icon: ClipboardCheck },
  { name: "Mood Tracker", href: "/mood", icon: Smile },
  { name: "Journal", href: "/journal", icon: BookOpen },
  { name: "AI Chat", href: "/chat", icon: MessageSquare },
  { name: "Analytics", href: "/analytics", icon: TrendingUp },
  { name: "Therapists", href: "/therapists", icon: Users },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  const handleSignOut = async () => {
    await signOut({ 
      callbackUrl: "/login",
      redirect: true 
    });
  };

  return (
    <div className="hidden md:flex h-[calc(100vh-2rem)] w-72 flex-col glass-panel m-4 rounded-[2.5rem] overflow-hidden sticky top-4 border-white/5">
      <div className="p-8">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="bg-primary p-2 rounded-2xl shadow-lg shadow-primary/20 transition-transform group-hover:scale-110 duration-500">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-white italic text-shadow-sm">MINDBRIDGE</span>
            <span className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase opacity-80">Compass v4.0</span>
          </div>
        </Link>
      </div>
      
      <nav className="flex-1 space-y-2 px-6 py-4 overflow-y-auto scrollbar-hide">
        <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-6 px-4">Navigation Hub</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group relative flex items-center justify-between rounded-2xl px-5 py-3.5 text-sm font-bold transition-all duration-300",
                isActive
                  ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20"
                  : "text-white/40 hover:bg-white/5 hover:text-white"
              )}
            >
              <div className="flex items-center gap-4">
                <item.icon className={cn(
                  "h-5 w-5 transition-all duration-300",
                  isActive ? "scale-110" : "opacity-50 group-hover:opacity-100"
                )} />
                <span className="tracking-tight">{item.name}</span>
              </div>
              {isActive && (
                <div className="absolute left-0 w-1.5 h-1/2 bg-white rounded-full -translate-x-1" />
              )}
              <ChevronRight className={cn(
                "h-4 w-4 transition-all opacity-0 -translate-x-2",
                !isActive && "group-hover:opacity-40 group-hover:translate-x-0"
              )} />
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5">
        <button
          onClick={handleSignOut}
          className="flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-sm font-bold text-red-400/60 transition-all duration-300 hover:bg-red-500/10 hover:text-red-400 group"
        >
          <div className="p-2 rounded-xl bg-red-500/5 group-hover:bg-red-500/10 transition-colors">
            <LogOut className="h-5 w-5" />
          </div>
          <span className="tracking-tight">System Sign Out</span>
        </button>
      </div>
    </div>
  );
}
