"use server";

import { db } from "@/db";
import { journalEntries } from "@/db/schema";
import { auth } from "@/lib/auth";
import { buildJournalSentimentPrompt } from "@/lib/groq";
import { revalidatePath } from "next/cache";

export async function saveJournalEntry(data: {
  content: string;
  moodTag: string;
  isPrivate: boolean;
}) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  try {
    // Analyze sentiment using AI
    let aiAnalysis = { score: 0, label: "neutral", summary: "" };
    try {
      aiAnalysis = await buildJournalSentimentPrompt(data.content);
    } catch (error) {
      console.error("AI Analysis failed:", error);
    }

    await db.insert(journalEntries).values({
      userId: session.user.id as any,
      content: data.content,
      moodTag: data.moodTag,
      sentimentScore: Math.round(aiAnalysis.score * 10), // Scale to integer if needed or adjust schema
      sentimentLabel: aiAnalysis.label,
      aiSummary: aiAnalysis.summary,
      isPrivate: data.isPrivate,
    });

    revalidatePath("/journal");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error("Error saving journal entry:", error);
    return { error: "Failed to save journal entry" };
  }
}
