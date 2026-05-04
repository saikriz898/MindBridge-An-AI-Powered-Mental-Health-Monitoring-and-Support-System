"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Brain, Send, User, Sparkles, AlertCircle } from "lucide-react";
import { sendMessage } from "@/actions/chat.actions";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function ChatWindow({ initialMessages = [] }: { initialMessages?: Message[] }) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const result = await sendMessage([...messages, userMessage]);
      if (result.success && result.content) {
        setMessages((prev) => [...prev, { role: "assistant", content: result.content! }]);
      } else {
        toast.error(result.error || "Failed to get AI response");
        // Remove the user message if it failed or keep it? 
        // For better UX, we'll keep it but show an error indicator.
      }
    } catch (error) {
      console.error("Chat error:", error);
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-[75vh] glass-card border-0 overflow-hidden shadow-2xl">
      <CardHeader className="border-b border-white/10 bg-white/[0.02]">
        <CardTitle className="flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded-lg shadow-lg shadow-primary/20">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-white">MindBridge AI</span>
            <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Active Support</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0 relative">
        <ScrollArea className="h-full p-6" ref={scrollRef}>
          <div className="space-y-6">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse" />
                  <Sparkles className="h-16 w-16 text-primary relative" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">How can I support you today?</h3>
                  <p className="text-sm text-white/40 max-w-[280px]">I'm here to listen, provide coping strategies, or just talk.</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2 max-w-md">
                  <SuggestedPrompt text="I'm feeling anxious" onClick={() => setInput("I'm feeling anxious today")} />
                  <SuggestedPrompt text="Help me sleep" onClick={() => setInput("I need help with my sleep routine")} />
                  <SuggestedPrompt text="Stress management" onClick={() => setInput("Give me a quick stress relief exercise")} />
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={cn("flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300", m.role === "user" ? "justify-end" : "justify-start")}>
                {m.role === "assistant" && (
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20 mt-1">
                    <Brain className="h-4 w-4 text-white" />
                  </div>
                )}
                <div className={cn(
                  "max-w-[80%] rounded-3xl px-5 py-3 text-sm leading-relaxed shadow-sm",
                  m.role === "user" 
                    ? "bg-primary text-white rounded-tr-none font-medium" 
                    : "bg-white/10 text-white/90 border border-white/5 rounded-tl-none backdrop-blur-sm"
                )}>
                  {m.content}
                </div>
                {m.role === "user" && (
                  <div className="h-8 w-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="h-4 w-4 text-white/60" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start gap-4">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20 animate-pulse">
                  <Brain className="h-4 w-4 text-white" />
                </div>
                <div className="bg-white/10 border border-white/5 rounded-3xl rounded-tl-none px-5 py-3 backdrop-blur-sm">
                  <div className="flex gap-1.5 py-1">
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-6 border-t border-white/10 bg-white/[0.01]">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
          className="flex w-full items-center gap-3"
        >
          <Input 
            placeholder="Share your thoughts..." 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="h-12 rounded-2xl glass-dark border-white/10 text-white focus-visible:ring-primary focus-visible:ring-offset-0 placeholder:text-white/20"
          />
          <Button 
            type="submit" 
            size="icon" 
            disabled={loading || !input.trim()}
            className="h-12 w-12 rounded-2xl shadow-lg shadow-primary/20"
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}

function SuggestedPrompt({ text, onClick }: { text: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-medium hover:bg-white/10 hover:text-white transition-all duration-200 hover:scale-[1.05]"
    >
      {text}
    </button>
  );
}
