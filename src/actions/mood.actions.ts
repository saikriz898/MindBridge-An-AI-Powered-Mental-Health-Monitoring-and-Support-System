"use server";

import { db } from "@/db";
import { moodLogs } from "@/db/schema";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function saveMoodLog(data: {
  moodScore: number;
  emotions: string[];
  sleepHours: number;
  energyLevel: string;
  socialActivity: string;
  triggers: string[];
  notes: string;
}) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  try {
    await db.insert(moodLogs).values({
      userId: session.user.id as any,
      moodScore: data.moodScore,
      emotions: data.emotions,
      sleepHours: data.sleepHours,
      energyLevel: data.energyLevel as any,
      socialActivity: data.socialActivity as any,
      triggers: data.triggers,
      notes: data.notes,
    });

    revalidatePath("/mood");
    revalidatePath("/dashboard");
    revalidatePath("/analytics");
    return { success: true };
  } catch (error) {
    console.error("Error saving mood log:", error);
    return { error: "Failed to save mood log" };
  }
}
