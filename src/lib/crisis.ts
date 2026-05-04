export function calculateRiskLevel(
  phq9Score: number,
  phq9Q9Answer: number, // suicidal ideation question
  recentMoodAvg: number,
  gad7Score?: number
): 'low' | 'moderate' | 'high' | 'critical' {
  if (phq9Q9Answer > 0) return 'critical';
  if (phq9Score >= 20) return 'high';
  if (phq9Score >= 15 || recentMoodAvg <= 2) return 'moderate';
  return 'low';
}

export const CRISIS_RESOURCES = {
  iCall: "9152987821",
  vandrevala: "1860-2662-345",
  iMind: "4422-0181",
  aasra: "9820466627",
};
