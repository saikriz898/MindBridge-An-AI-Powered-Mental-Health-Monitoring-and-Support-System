import { JournalEditor } from "@/components/journal/JournalEditor";
import { db } from "@/db";
import { journalEntries } from "@/db/schema";
import { auth } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Sparkles } from "lucide-react";

export default async function JournalPage() {
  const session = await auth();
  const entries = session?.user?.id 
    ? await db
        .select()
        .from(journalEntries)
        .where(eq(journalEntries.userId, session.user.id as any))
        .orderBy(desc(journalEntries.createdAt))
    : [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Journal</h1>
        <p className="text-muted-foreground">
          A safe, private space to reflect on your day and thoughts.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <JournalEditor />
          
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Past Entries</h2>
            {entries.length > 0 ? (
              entries.map((entry) => (
                <Card key={entry.id}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <CardTitle className="text-sm font-medium">
                          {format(entry.createdAt, "PPPP")}
                        </CardTitle>
                        <CardDescription>{format(entry.createdAt, "p")}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        {entry.moodTag && <Badge variant="secondary">{entry.moodTag}</Badge>}
                        {entry.sentimentLabel && (
                          <Badge variant={
                            entry.sentimentLabel === "positive" ? "default" :
                            entry.sentimentLabel === "negative" ? "destructive" : "outline"
                          } className="capitalize">
                            {entry.sentimentLabel}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm whitespace-pre-wrap">{entry.content}</p>
                    {entry.aiSummary && (
                      <div className="bg-muted/50 p-3 rounded-md border border-dashed text-xs text-muted-foreground flex gap-2">
                        <Sparkles className="h-4 w-4 shrink-0 text-primary" />
                        <div>
                          <span className="font-bold text-primary block mb-1">AI Summary</span>
                          {entry.aiSummary}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-12">No entries yet. Express yourself!</p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-primary/5 border-primary/10">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Weekly Reflection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground italic">
                AI reflection is generated every Sunday to summarize your week. Check back soon for insights!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
