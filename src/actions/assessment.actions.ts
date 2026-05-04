"use server";

import { db } from "@/db";
import { assessments } from "@/db/schema";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function saveAssessment(data: {
  type: string;
  answers: number[];
  totalScore: number;
  severity: string;
}) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  try {
    await db.insert(assessments).values({
      userId: session.user.id as any,
      type: data.type,
      answers: data.answers,
      totalScore: data.totalScore,
      severity: data.severity,
    });

    revalidatePath("/assessment");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error("Error saving assessment:", error);
    return { error: "Failed to save assessment" };
  }
}
