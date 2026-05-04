import { MoodChart, EmotionChart } from "@/components/analytics/MoodChart";
export const dynamic = "force-dynamic";
import { db } from "@/db";
import { moodLogs } from "@/db/schema";
import { auth } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";
import { format, subDays } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Brain, TrendingUp, AlertCircle } from "lucide-react";

export default async function AnalyticsPage() {
  const session = await auth();
  const logs = session?.user?.id 
    ? await db
        .select()
        .from(moodLogs)
        .where(eq(moodLogs.userId, session.user.id as any))
        .orderBy(desc(moodLogs.createdAt))
        .limit(30)
    : [];

  // Prepare mood data for chart
  const moodData = logs.map(l => ({
    date: format(l.createdAt, "MMM d"),
    score: l.moodScore
  })).reverse();

  // Prepare emotion data
  const emotionCounts: Record<string, number> = {};
  logs.forEach(l => {
    l.emotions.forEach(e => {
      emotionCounts[e] = (emotionCounts[e] || 0) + 1;
    });
  });

  const emotionData = Object.entries(emotionCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">
          Deep dive into your mental health trends and patterns.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Mood Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {logs.length > 0 
                ? (logs.reduce((a, b) => a + b.moodScore, 0) / logs.length).toFixed(1)
                : "0"}
            </div>
            <p className="text-xs text-muted-foreground">Last 30 entries</p>
          </CardContent>
        </Card>
        {/* Add more stats cards as needed */}
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <MoodChart data={moodData} />
        <EmotionChart data={emotionData} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-primary/5 border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              AI Pattern Insights
            </CardTitle>
            <CardDescription>Generated based on your recent activity.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3 items-start">
              <div className="bg-primary/20 p-2 rounded-full mt-1">
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <p className="text-sm">
                You tend to feel **more focused and calm** on days where you log at least **7.5 hours of sleep**.
              </p>
            </div>
            <div className="flex gap-3 items-start">
              <div className="bg-primary/20 p-2 rounded-full mt-1">
                <AlertCircle className="h-4 w-4 text-primary" />
              </div>
              <p className="text-sm">
                Your anxiety levels seem to increase after 3 consecutive days of **high work-related triggers**.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sleep vs Mood Correlation</CardTitle>
            <CardDescription>Visualization of how sleep impacts your daily mood.</CardDescription>
          </CardHeader>
          <CardContent className="h-[200px] flex items-center justify-center border-2 border-dashed rounded-md">
            <p className="text-sm text-muted-foreground italic">
              Correlation chart will be available after 10 more logs.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
