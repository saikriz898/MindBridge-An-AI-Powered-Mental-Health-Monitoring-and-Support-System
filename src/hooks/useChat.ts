import { useState } from "react";
import { toast } from "sonner";

export function useChat() {
  const [loading, setLoading] = useState(false);

  // Add more chat-specific logic here if needed
  
  return {
    loading,
    setLoading,
  };
}
