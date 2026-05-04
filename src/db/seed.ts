import * as dotenv from 'dotenv';
dotenv.config();
import { db } from "./index";
import { resources, therapists } from "./schema";

async function seed() {
  console.log("Seeding resources...");
  await db.insert(resources).values([
    {
      title: "Understanding Mental Health Basics",
      category: "general",
      type: "article",
      content: "Mental health includes our emotional, psychological, and social well-being. It affects how we think, feel, and act...",
      readTime: "5 min",
    },
    {
      title: "Introduction to CBT",
      category: "general",
      type: "article",
      content: "Cognitive Behavioral Therapy (CBT) is a common type of talk therapy. You work with a mental health counselor...",
      readTime: "7 min",
    },
    {
      title: "Sleep Hygiene Tips",
      category: "sleep",
      type: "article",
      content: "Good sleep hygiene is about having both a bedroom environment and daily routines that promote consistent, uninterrupted sleep...",
      readTime: "4 min",
    },
    {
      title: "Box Breathing Exercise",
      category: "stress",
      type: "exercise",
      content: "Box breathing, also known as four-square breathing, is a technique used when taking slow, deep breaths. It can heighten performance and concentration...",
      readTime: "3 min",
    },
    {
      title: "5-4-3-2-1 Grounding Technique",
      category: "anxiety",
      type: "exercise",
      content: "This grounding technique helps you pull yourself away from a panic attack, trauma, or flashback by refocusing on your five senses...",
      readTime: "5 min",
    },
    {
      title: "Morning Calm Meditation",
      category: "mindfulness",
      type: "meditation",
      content: "A 10-minute guided meditation to start your day with intention and peace...",
      readTime: "10 min",
    },
    {
      title: "Stress Relief Meditation",
      category: "stress",
      type: "meditation",
      content: "Release the tension of the day with this focused breathing meditation...",
      readTime: "15 min",
    },
  ]);

  console.log("Seeding therapists...");
  await db.insert(therapists).values([
    {
      name: "Dr. Sarah Mitchell",
      specialization: ["Anxiety", "CBT"],
      bio: "Dr. Mitchell is a clinical psychologist with over 15 years of experience specializing in anxiety disorders and cognitive behavioral therapy.",
      rating: 5,
      location: "New York, NY",
      calendarLink: "https://calendly.com/sarah-mitchell",
    },
    {
      name: "James Wilson, LCSW",
      specialization: ["Depression", "Mindfulness"],
      bio: "James is a licensed clinical social worker who focuses on depression and integrating mindfulness into daily life.",
      rating: 4,
      location: "San Francisco, CA",
      calendarLink: "https://calendly.com/james-wilson",
    },
    {
      name: "Dr. Elena Rodriguez",
      specialization: ["Trauma", "Relationships"],
      bio: "Dr. Rodriguez specializes in trauma-informed care and helping individuals navigate complex relationship dynamics.",
      rating: 5,
      location: "Austin, TX",
      calendarLink: "https://calendly.com/elena-rodriguez",
    },
  ]);

  console.log("Seeding completed!");
}

seed().catch((err) => {
  console.error("Seeding failed!");
  console.error(err);
  process.exit(1);
});
