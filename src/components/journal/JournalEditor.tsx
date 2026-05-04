"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { saveJournalEntry } from "@/actions/journal.actions";
import { useRouter } from "next/navigation";

const moodTags = ["Grateful", "Productive", "Relaxed", "Anxious", "Stressed", "Sad", "Excited"];

export function JournalEditor() {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [moodTag, setMoodTag] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) {
      toast.error("Please write something first");
      return;
    }
    setLoading(true);
    const result = await saveJournalEntry({
      content,
      moodTag,
      isPrivate: true,
    });

    if (result.success) {
      toast.success("Entry saved and analyzed!");
      setContent("");
      setMoodTag("");
      router.refresh();
    } else {
      toast.error(result.error);
    }
    setLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Write a new entry</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>How are you feeling?</Label>
          <div className="flex flex-wrap gap-2">
            {moodTags.map(tag => (
              <Badge
                key={tag}
                variant={moodTag === tag ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => setMoodTag(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <Label>Your thoughts</Label>
          <Textarea 
            placeholder="Write your heart out..." 
            className="min-h-[200px]"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={handleSubmit} disabled={loading}>
          {loading ? "Analyzing & Saving..." : "Save Journal Entry"}
        </Button>
      </CardFooter>
    </Card>
  );
}
