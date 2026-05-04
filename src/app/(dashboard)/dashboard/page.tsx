import { auth } from "@/lib/auth";
export const dynamic = "force-dynamic";
import { db } from "@/db";
import { users, moodLogs, assessments, journalEntries } from "@/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Smile,
  Flame,
  ClipboardCheck,
  Bell,
  MessageSquare,
  BookOpen,
  ArrowRight,
  ShieldAlert,
  BarChart3,
  TrendingUp,
  Sparkles,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, session.user.id as any));

  const [lastMood] = await db
    .select()
    .from(moodLogs)
    .where(eq(moodLogs.userId, session.user.id as any))
    .orderBy(desc(moodLogs.createdAt))
    .limit(1);

  const [lastAssessment] = await db
    .select()
    .from(assessments)
    .where(eq(assessments.userId, session.user.id as any))
    .orderBy(desc(assessments.createdAt))
    .limit(1);

  const recentJournals = await db
    .select()
    .from(journalEntries)
    .where(eq(journalEntries.userId, session.user.id as any))
    .orderBy(desc(journalEntries.createdAt))
    .limit(3);

  return (
    <div className="max-w-[1400px] mx-auto space-y-12 pb-12">
      {/* Hero Greeting */}
      <div className="relative p-10 rounded-[2.5rem] glass-panel border-white/5 overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity duration-1000">
          <Sparkles className="h-48 w-48 text-primary" />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2 text-primary font-bold tracking-widest text-xs uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            System Active
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            Welcome home, <br/>
            <span className="text-gradient">{user?.name?.split(" ")[0] || "Friend"}</span>
          </h1>
          <p className="text-xl text-white/40 max-w-xl font-medium">
            It's {format(new Date(), "EEEE, MMMM do")}. Take a deep breath. How are you feeling in this moment?
          </p>
          <div className="pt-6">
            <Button size="lg" className="rounded-full px-8 bg-white text-black hover:bg-white/90 font-bold" asChild>
              <Link href="/mood">Log My Mood</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Dynamic Analytics Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Current Vibe" 
          value={lastMood ? `${lastMood.moodScore}/10` : "—"} 
          description={lastMood ? `Captured at ${format(lastMood.createdAt, "p")}` : "No data logged today"}
          icon={Smile}
          trend="+12%"
        />
        <StatCard 
          title="Active Streak" 
          value="5" 
          description="Consistent wellness journey"
          icon={Flame}
          iconClass="text-orange-500"
          trend="Strong"
        />
        <StatCard 
          title="Clinical State" 
          value={lastAssessment ? lastAssessment.severity : "None"} 
          description={lastAssessment ? `${lastAssessment.type} - ${format(lastAssessment.createdAt, "PP")}` : "Assessment required"}
          icon={ClipboardCheck}
        />
        <StatCard 
          title="Next Check-in" 
          value="8:00 PM" 
          description="Stay focused on your goals"
          icon={Bell}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Experience Hub */}
        <div className="lg:col-span-8 space-y-8">
          <section className="glass-panel rounded-[2rem] p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold tracking-tight">Experience Hub</h3>
              <p className="text-xs font-bold text-white/30 uppercase tracking-widest">Interactive Modules</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <HubAction href="/mood" title="Mood Mapping" desc="Visualize your emotional landscape" icon={Smile} color="blue" />
              <HubAction href="/assessment" title="Clinical Sync" desc="Professional wellness check-in" icon={ClipboardCheck} color="purple" />
              <HubAction href="/journal" title="Thought Archive" desc="Secure personal reflection space" icon={BookOpen} color="indigo" />
              <HubAction href="/chat" title="AI Companion" desc="Talk to MindBridge Compass" icon={MessageSquare} color="cyan" />
            </div>
          </section>

          {/* Recent Reflections */}
          <section className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-2xl font-bold tracking-tight">Recent Reflections</h3>
              <Button variant="ghost" size="sm" className="font-bold text-primary hover:text-primary/80" asChild>
                <Link href="/journal">View Archive <ChevronRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="grid gap-4">
              {recentJournals.length > 0 ? (
                recentJournals.map((entry) => (
                  <div key={entry.id} className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-white/30 uppercase tracking-widest">
                          {format(entry.createdAt, "PPP")}
                        </p>
                        <h4 className="font-bold text-white/90">Entry Reflection</h4>
                      </div>
                      <Badge className="bg-primary/10 text-primary border-primary/20 backdrop-blur-md uppercase text-[10px]">
                        {entry.moodTag}
                      </Badge>
                    </div>
                    <p className="text-white/60 leading-relaxed italic line-clamp-2">"{entry.content}"</p>
                  </div>
                ))
              ) : (
                <div className="py-20 text-center glass-panel rounded-3xl opacity-40">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p className="font-medium italic">Your thought archive is currently empty.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar Insights */}
        <div className="lg:col-span-4 space-y-8">
          <section className="glass-panel rounded-[2rem] p-8 border-primary/10">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Growth Insights
            </h3>
            <div className="space-y-8">
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="relative h-32 w-32 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-white/5" />
                  <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin-slow" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black italic">84</span>
                    <span className="text-[10px] font-bold text-white/40 uppercase">Wellness</span>
                  </div>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">
                  Your emotional resilience has increased by <span className="text-primary font-bold">12%</span> this week. Keep up the consistent reflections.
                </p>
              </div>
            </div>
          </section>

          <section className="p-8 rounded-[2rem] bg-red-500/5 border border-red-500/10 space-y-4">
            <h3 className="text-lg font-bold text-red-400 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5" />
              Safety & Crisis
            </h3>
            <p className="text-sm text-red-400/60 leading-relaxed">
              If you are experiencing immediate distress, our professional crisis resources are available 24/7.
            </p>
            <Button variant="destructive" className="w-full rounded-2xl h-12 font-bold shadow-lg shadow-red-500/20" asChild>
              <Link href="/resources?crisis=true">Immediate Help</Link>
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, description, icon: Icon, iconClass, trend }: any) {
  return (
    <div className="glass-panel p-6 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-300">
      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon className={cn("h-16 w-16", iconClass || "text-white")} />
      </div>
      <div className="relative z-10 space-y-4">
        <div className="flex justify-between items-start">
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest">{title}</p>
          {trend && (
            <Badge className="bg-primary/10 text-primary border-0 text-[10px] font-black">
              {trend}
            </Badge>
          )}
        </div>
        <div className="space-y-1">
          <h4 className="text-4xl font-black italic text-white tracking-tight">{value}</h4>
          <p className="text-xs text-white/30 font-medium">{description}</p>
        </div>
      </div>
    </div>
  );
}

function HubAction({ href, title, desc, icon: Icon, color }: any) {
  const themes: any = {
    blue: "hover:border-blue-500/40 hover:bg-blue-500/5 text-blue-400",
    purple: "hover:border-purple-500/40 hover:bg-purple-500/5 text-purple-400",
    indigo: "hover:border-indigo-500/40 hover:bg-indigo-500/5 text-indigo-400",
    cyan: "hover:border-cyan-500/40 hover:bg-cyan-500/5 text-cyan-400",
  };

  return (
    <Link href={href} className={cn(
      "p-6 rounded-3xl bg-white/[0.02] border border-white/5 transition-all duration-300 group",
      themes[color]
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
          <Icon className="h-5 w-5" />
        </div>
        <ChevronRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
      </div>
      <div className="space-y-1">
        <h4 className="font-bold text-white">{title}</h4>
        <p className="text-xs text-white/40 group-hover:text-white/60 transition-colors leading-relaxed">
          {desc}
        </p>
      </div>
    </Link>
  );
}
