"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { saveMoodLog } from "@/actions/mood.actions";
import { useRouter } from "next/navigation";

const emotions = [
  "Happy", "Calm", "Sad", "Anxious", "Angry", "Tired", "Focused", "Overwhelmed"
];

const triggers = [
  "Work", "Relationships", "Health", "Finance", "Weather", "Other"
];

export function MoodSelector() {
  const router = useRouter();
  const [moodScore, setMoodScore] = useState(5);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>([]);
  const [sleepHours, setSleepHours] = useState("7");
  const [energyLevel, setEnergyLevel] = useState("Medium");
  const [socialActivity, setSocialActivity] = useState("Light");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions(prev => 
      prev.includes(emotion) ? prev.filter(e => e !== emotion) : [...prev, emotion]
    );
  };

  const toggleTrigger = (trigger: string) => {
    setSelectedTriggers(prev => 
      prev.includes(trigger) ? prev.filter(t => t !== trigger) : [...prev, trigger]
    );
  };

  const handleSubmit = async () => {
    setLoading(true);
    const result = await saveMoodLog({
      moodScore,
      emotions: selectedEmotions,
      sleepHours: parseFloat(sleepHours),
      energyLevel,
      socialActivity,
      triggers: selectedTriggers,
      notes,
    });

    if (result.success) {
      toast.success("Mood logged successfully!");
      router.refresh();
      // Reset form
      setSelectedEmotions([]);
      setSelectedTriggers([]);
      setNotes("");
    } else {
      toast.error(result.error);
    }
    setLoading(false);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>How are you feeling today?</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Label>Mood Score (1-10)</Label>
          <div className="flex items-center gap-4">
            <Slider 
              value={[moodScore]} 
              onValueChange={(val) => setMoodScore(Array.isArray(val) ? val[0] : val)} 
              max={10} 
              min={1} 
              step={1} 
              className="flex-1"
            />
            <span className="text-xl font-bold w-8">{moodScore}</span>
          </div>
        </div>

        <div className="space-y-3">
          <Label>Emotions</Label>
          <div className="flex flex-wrap gap-2">
            {emotions.map(emotion => (
              <Badge
                key={emotion}
                variant={selectedEmotions.includes(emotion) ? "default" : "outline"}
                className="cursor-pointer py-1.5 px-3"
                onClick={() => toggleEmotion(emotion)}
              >
                {emotion}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Sleep Hours</Label>
            <Input 
              type="number" 
              value={sleepHours} 
              onChange={(e) => setSleepHours(e.target.value)} 
              step="0.5" 
              min="0" 
              max="24"
            />
          </div>
          <div className="space-y-2">
            <Label>Energy Level</Label>
            <select 
              value={energyLevel} 
              onChange={(e) => setEnergyLevel(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Social Activity</Label>
            <select 
              value={socialActivity} 
              onChange={(e) => setSocialActivity(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option>None</option>
              <option>Light</option>
              <option>Active</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          <Label>Triggers</Label>
          <div className="flex flex-wrap gap-2">
            {triggers.map(trigger => (
              <Badge
                key={trigger}
                variant={selectedTriggers.includes(trigger) ? "secondary" : "outline"}
                className="cursor-pointer"
                onClick={() => toggleTrigger(trigger)}
              >
                {trigger}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Notes (Optional)</Label>
          <Textarea 
            placeholder="Anything else on your mind?" 
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <Button className="w-full" onClick={handleSubmit} disabled={loading}>
          {loading ? "Logging..." : "Log Mood"}
        </Button>
      </CardContent>
    </Card>
  );
}
