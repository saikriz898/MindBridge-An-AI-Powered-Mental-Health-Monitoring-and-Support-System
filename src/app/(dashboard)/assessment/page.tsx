import { AssessmentCard } from "@/components/assessment/AssessmentCard";
import { db } from "@/db";
import { assessments } from "@/db/schema";
import { auth } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AssessmentReport } from "@/components/assessment/AssessmentReport";
import { users } from "@/db/schema";

export default async function AssessmentSelectorPage() {
  const session = await auth();
  const history = session?.user?.id 
    ? await db
        .select()
        .from(assessments)
        .where(eq(assessments.userId, session.user.id as any))
        .orderBy(desc(assessments.createdAt))
        .limit(10)
    : [];

  const [userData] = session?.user?.id 
    ? await db.select().from(users).where(eq(users.id, session.user.id as any))
    : [null];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Assessments</h1>
          <p className="text-muted-foreground">
            Take clinically-backed assessments to better understand your mental wellness.
          </p>
        </div>
        {history.length > 0 && <AssessmentReport history={history} user={userData} />}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <AssessmentCard
          title="Depression (PHQ-9)"
          description="A standard 9-item tool used to screen for depression and monitor treatment."
          type="PHQ9"
          questions={9}
          time="3-5 mins"
        />
        <AssessmentCard
          title="Anxiety (GAD-7)"
          description="A 7-item scale used to screen for generalized anxiety disorder."
          type="GAD7"
          questions={7}
          time="2-4 mins"
        />
        <AssessmentCard
          title="Stress (PSS)"
          description="The Perceived Stress Scale measures the perception of stress in your life."
          type="PSS"
          questions={10}
          time="4-6 mins"
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Assessment History</h2>
        <div className="rounded-md border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Severity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.length > 0 ? (
                history.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{format(item.createdAt, "PPP")}</TableCell>
                    <TableCell>{item.type}</TableCell>
                    <TableCell>{item.totalScore}</TableCell>
                    <TableCell>
                      <Badge variant={item.severity === "Severe" || item.severity === "High" ? "destructive" : "secondary"}>
                        {item.severity}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                    No assessments taken yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
