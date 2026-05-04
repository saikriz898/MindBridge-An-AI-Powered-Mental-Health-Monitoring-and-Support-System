"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  Smile, 
  BookOpen, 
  MessageSquare, 
  TrendingUp, 
  Users, 
  Settings, 
  Menu, 
  X,
  Brain,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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

export function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleSignOut = async () => {
    await signOut({ 
      callbackUrl: "/login",
      redirect: true 
    });
  };

  return (
    <div className="md:hidden">
      {/* Mobile Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-40 flex h-16 items-center justify-between px-6 glass-panel m-2 rounded-2xl border-white/5">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-black tracking-tight text-white italic">MINDBRIDGE</span>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="text-white hover:bg-white/10"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      {/* Sidebar Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#020203] p-6 animate-in slide-in-from-right duration-300">
          <div className="flex items-center justify-between mb-8">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-xl">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-black text-white italic">MINDBRIDGE</span>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="text-white hover:bg-white/10"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          <nav className="flex-1 space-y-2 overflow-y-auto pr-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-4 rounded-2xl px-5 py-4 text-lg font-bold transition-all duration-300",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20"
                      : "text-white/40 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <item.icon className={cn(
                    "h-6 w-6",
                    isActive ? "scale-110" : "opacity-50"
                  )} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 pt-6 border-t border-white/5">
            <button
              onClick={handleSignOut}
              className="flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-lg font-bold text-red-400/60 hover:bg-red-500/10 hover:text-red-400 transition-all"
            >
              <LogOut className="h-6 w-6" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
