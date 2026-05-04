"use server";

import { db } from "@/db";
import { aiConversations, users, moodLogs, assessments } from "@/db/schema";
import { auth } from "@/lib/auth";
import { groq, buildChatPrompt } from "@/lib/groq";
import { eq, desc } from "drizzle-orm";

export async function sendMessage(messages: { role: string; content: string }[]) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  try {
    // Get user context for system prompt
    const [user] = await db.select().from(users).where(eq(users.id, session.user.id as any));
    if (!user) return { error: "User profile not found" };

    const [lastMood] = await db.select().from(moodLogs).where(eq(moodLogs.userId, session.user.id as any)).orderBy(desc(moodLogs.createdAt)).limit(1);
    const [lastAssessment] = await db.select().from(assessments).where(eq(assessments.userId, session.user.id as any)).orderBy(desc(assessments.createdAt)).limit(1);

    const systemPrompt = await buildChatPrompt(user, lastMood?.moodScore || 5, lastAssessment);

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        ...messages as any,
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 500,
    });

    const assistantMessage = completion.choices[0].message;

    // Update conversation in DB
    // For simplicity, we'll just insert/update the most recent session
    const [existingSession] = await db
      .select()
      .from(aiConversations)
      .where(eq(aiConversations.userId, session.user.id as any))
      .orderBy(desc(aiConversations.createdAt))
      .limit(1);

    const updatedMessages = [...messages, assistantMessage];

    if (existingSession) {
      await db.update(aiConversations)
        .set({ messages: updatedMessages })
        .where(eq(aiConversations.id, existingSession.id));
    } else {
      await db.insert(aiConversations).values({
        userId: session.user.id as any,
        messages: updatedMessages,
        sessionType: "general",
      });
    }

    return { success: true, content: assistantMessage.content };
  } catch (error) {
    console.error("Chat action error:", error);
    return { error: "Failed to send message" };
  }
}
