import { ChatWindow } from "@/components/chat/ChatWindow";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { aiConversations } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export default async function ChatPage() {
  const session = await auth();
  const recentChat = session?.user?.id 
    ? await db
        .select()
        .from(aiConversations)
        .where(eq(aiConversations.userId, session.user.id as any))
        .orderBy(desc(aiConversations.createdAt))
        .limit(1)
    : null;

  const messages = recentChat?.[0]?.messages as any[] || [];

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Companion</h1>
        <p className="text-muted-foreground">
          Chat with MindBridge for support, coping strategies, and mindfulness.
        </p>
      </div>

      <div className="flex-1">
        <ChatWindow initialMessages={messages} />
      </div>
      
      <p className="text-[10px] text-center text-muted-foreground">
        Note: This is an AI and not a substitute for professional medical advice. If you are in crisis, please use the resources in the dashboard.
      </p>
    </div>
  );
}
