import { Groq } from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function buildChatPrompt(user: any, recentMood: number, lastAssessment: any) {
  const systemPrompt = `You are MindBridge, a compassionate AI mental health companion. You are NOT a licensed therapist. 
You provide empathetic support, evidence-based coping strategies (CBT, mindfulness, behavioral activation), 
and psychoeducation. Always validate emotions before advising. Keep responses concise (max 3 paragraphs). 
If the user expresses suicidal ideation, self-harm thoughts, or severe distress, IMMEDIATELY provide 
crisis resources and encourage professional help. User context: ${user.name}, recent mood: ${recentMood}/10, 
last assessment: ${lastAssessment?.type} score ${lastAssessment?.totalScore} (${lastAssessment?.severity}).`;

  return systemPrompt;
}

export async function buildJournalSentimentPrompt(content: string) {
  const prompt = `Analyze the sentiment of the following journal entry and provide a JSON response with:
  - score: a number between -1 (very negative) and 1 (very positive)
  - label: "positive", "neutral", or "negative"
  - summary: a short 1-sentence summary of the entry
  
  Entry: "${content}"`;

  const completion = await groq.chat.completions.create({
    messages: [
      { role: "system", content: "You are a sentiment analysis expert. Return only valid JSON." },
      { role: "user", content: prompt },
    ],
    model: "llama-3.3-70b-versatile",
    temperature: 0.3,
    max_tokens: 500,
    response_format: { type: "json_object" },
  });

  return JSON.parse(completion.choices[0].message.content || "{}");
}

export async function buildWeeklyInsightPrompt(moodLogs: any[], journalEntries: any[]) {
  const prompt = `Based on the following data, provide a supportive weekly insight (2-3 sentences) for the user.
  Mood Logs: ${JSON.stringify(moodLogs)}
  Journal Entries: ${JSON.stringify(journalEntries)}`;

  const completion = await groq.chat.completions.create({
    messages: [
      { role: "system", content: "You are MindBridge, providing weekly insights." },
      { role: "user", content: prompt },
    ],
    model: "llama-3.3-70b-versatile",
    temperature: 0.7,
    max_tokens: 500,
  });

  return completion.choices[0].message.content;
}

export async function buildAssessmentFeedbackPrompt(type: string, score: number, severity: string) {
  const prompt = `Provide personalized feedback for a user who just completed a ${type} assessment.
  Score: ${score}
  Severity: ${severity}`;

  const completion = await groq.chat.completions.create({
    messages: [
      { role: "system", content: "You are MindBridge, providing assessment feedback." },
      { role: "user", content: prompt },
    ],
    model: "llama-3.3-70b-versatile",
    temperature: 0.7,
    max_tokens: 500,
  });

  return completion.choices[0].message.content;
}

export { groq };
