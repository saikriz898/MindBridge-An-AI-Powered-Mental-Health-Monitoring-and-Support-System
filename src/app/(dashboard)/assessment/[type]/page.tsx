"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { PHQ9_QUESTIONS, GAD7_QUESTIONS, PSS_QUESTIONS, getPHQ9Severity, getGAD7Severity, getPSSSeverity } from "@/lib/assessments";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { saveAssessment } from "@/actions/assessment.actions";
import { ShieldAlert } from "lucide-react";
import { calculateRiskLevel, CRISIS_RESOURCES } from "@/lib/crisis";

export default function AssessmentFormPage() {
  const { type } = useParams();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCrisisModal, setShowCrisisModal] = useState(false);

  const assessmentType = (type as string).toUpperCase();
  const questions = assessmentType === "PHQ9" ? PHQ9_QUESTIONS : 
                    assessmentType === "GAD7" ? GAD7_QUESTIONS : 
                    assessmentType === "PSS" ? PSS_QUESTIONS : [];

  const options = [
    { label: "Not at all", value: 0 },
    { label: "Several days", value: 1 },
    { label: "More than half the days", value: 2 },
    { label: "Nearly every day", value: 3 },
  ];

  const pssOptions = [
    { label: "Never", value: 0 },
    { label: "Almost Never", value: 1 },
    { label: "Sometimes", value: 2 },
    { label: "Fairly Often", value: 3 },
    { label: "Very Often", value: 4 },
  ];

  const currentOptions = assessmentType === "PSS" ? pssOptions : options;

  const handleNext = () => {
    if (answers[currentStep] === undefined) {
      toast.error("Please select an answer");
      return;
    }
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      submitAssessment();
    }
  };

  const submitAssessment = async () => {
    setLoading(true);
    const totalScore = answers.reduce((a, b) => a + b, 0);
    let severity = "";
    
    if (assessmentType === "PHQ9") severity = getPHQ9Severity(totalScore);
    else if (assessmentType === "GAD7") severity = getGAD7Severity(totalScore);
    else if (assessmentType === "PSS") severity = getPSSSeverity(totalScore);

    // Crisis Detection
    if (assessmentType === "PHQ9" && answers[8] > 0) {
      setShowCrisisModal(true);
    }

    const result = await saveAssessment({
      type: assessmentType,
      answers,
      totalScore,
      severity,
    });

    if (result.success) {
      toast.success("Assessment completed!");
      if (!showCrisisModal) {
        router.push("/assessment");
      }
    } else {
      toast.error("Failed to save assessment");
      setLoading(false);
    }
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

  if (showCrisisModal) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md border-destructive">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <ShieldAlert className="h-12 w-12 text-destructive" />
            </div>
            <CardTitle className="text-2xl font-bold text-destructive">You are not alone</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <p>It seems you're going through a very difficult time. Please reach out for help immediately.</p>
            <div className="grid gap-2 text-left bg-muted p-4 rounded-md font-medium">
              <p>iCall: {CRISIS_RESOURCES.iCall}</p>
              <p>Vandrevala Foundation: {CRISIS_RESOURCES.vandrevala}</p>
              <p>AASRA: {CRISIS_RESOURCES.aasra}</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={() => router.push("/assessment")}>
              Close & Go Back
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">{assessmentType} Assessment</h1>
        <Progress value={progress} className="h-2" />
        <p className="text-sm text-muted-foreground">Question {currentStep + 1} of {questions.length}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg leading-relaxed">{questions[currentStep]}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup 
            value={answers[currentStep]?.toString() || ""} 
            onValueChange={(val) => {
              const newAnswers = [...answers];
              newAnswers[currentStep] = parseInt(val);
              setAnswers(newAnswers);
            }}
            className="space-y-3"
          >
            {currentOptions.map((option) => (
              <div key={option.value} className="flex items-center space-x-3 space-y-0 border p-4 rounded-md hover:bg-accent cursor-pointer transition-colors">
                <RadioGroupItem value={option.value.toString()} id={`option-${option.value}`} />
                <Label htmlFor={`option-${option.value}`} className="flex-1 cursor-pointer font-medium">{option.label}</Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="ghost" onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} disabled={currentStep === 0}>
            Previous
          </Button>
          <Button onClick={handleNext} disabled={loading}>
            {currentStep === questions.length - 1 ? (loading ? "Saving..." : "Finish") : "Next"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
