export interface User {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  age: number | null;
  gender: string | null;
  occupation: string | null;
  goals: string[] | null;
  anonymousMode: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Assessment {
  id: string;
  userId: string;
  type: "PHQ9" | "GAD7" | "PSS";
  answers: any;
  totalScore: number;
  severity: string;
  createdAt: Date;
}

export interface MoodLog {
  id: string;
  userId: string;
  moodScore: number;
  emotions: string[];
  sleepHours: number | null;
  energyLevel: "Low" | "Medium" | "High" | null;
  socialActivity: "None" | "Light" | "Active" | null;
  triggers: string[] | null;
  notes: string | null;
  createdAt: Date;
}

export interface JournalEntry {
  id: string;
  userId: string;
  content: string;
  sentimentScore: number | null;
  sentimentLabel: "positive" | "neutral" | "negative" | null;
  aiSummary: string | null;
  moodTag: string | null;
  isPrivate: boolean;
  createdAt: Date;
}
