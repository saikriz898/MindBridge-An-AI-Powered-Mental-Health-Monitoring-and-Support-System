import { MoodSelector } from "@/components/mood/MoodSelector";
import { db } from "@/db";
import { moodLogs } from "@/db/schema";
import { auth } from "@/lib/auth";
import { eq, desc, sql } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { Flame } from "lucide-react";

export default async function MoodPage() {
  const session = await auth();
  const logs = session?.user?.id 
    ? await db
        .select()
        .from(moodLogs)
        .where(eq(moodLogs.userId, session.user.id as any))
        .orderBy(desc(moodLogs.createdAt))
        .limit(20)
    : [];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Mood Tracker</h1>
          <p className="text-muted-foreground">
            Monitor your emotional well-being and identify patterns over time.
          </p>
        </div>
        <Card className="p-4 flex items-center gap-3">
          <div className="bg-orange-100 p-2 rounded-full">
            <Flame className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm font-medium">Current Streak</p>
            <p className="text-2xl font-bold">5 Days</p>
          </div>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <MoodSelector />
        </div>
        
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Recent History</h2>
          <div className="space-y-4">
            {logs.length > 0 ? (
              logs.map((log) => (
                <Card key={log.id}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-bold text-lg">
                        {log.moodScore}
                      </div>
                      <div>
                        <p className="font-medium">{format(log.createdAt, "PPp")}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {log.emotions.map((emotion) => (
                            <span key={emotion} className="text-[10px] bg-muted px-1.5 py-0.5 rounded">
                              {emotion}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    {log.energyLevel && (
                      <div className="text-right hidden sm:block">
                        <p className="text-xs text-muted-foreground">Energy</p>
                        <p className="text-sm font-medium">{log.energyLevel}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-12">No logs yet. Start by logging your mood today.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
