import { db } from "@/db";
import { moodLogs, users } from "@/db/schema";
import { eq, desc, sql } from "drizzle-orm";

export async function calculateStreak(userId: string) {
  const logs = await db
    .select({ createdAt: moodLogs.createdAt })
    .from(moodLogs)
    .where(eq(moodLogs.userId, userId))
    .orderBy(desc(moodLogs.createdAt));

  if (logs.length === 0) return 0;

  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const log of logs) {
    const logDate = new Date(log.createdAt);
    logDate.setHours(0, 0, 0, 0);

    const diffTime = Math.abs(currentDate.getTime() - logDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else if (diffDays === 1) {
      // Already handled by subtraction
    } else {
      break;
    }
  }

  return streak;
}

export function getStreakBadge(streak: number) {
  if (streak >= 100) return "Champion";
  if (streak >= 30) return "Dedicated";
  if (streak >= 7) return "Consistent";
  if (streak >= 3) return "Starter";
  return null;
}
