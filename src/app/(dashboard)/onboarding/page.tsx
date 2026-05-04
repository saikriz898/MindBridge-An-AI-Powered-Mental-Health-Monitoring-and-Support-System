"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { updateOnboarding } from "@/actions/auth.actions";

const goals = [
  "Reduce Anxiety",
  "Sleep Better",
  "Manage Stress",
  "Build Resilience",
  "Improve Focus",
  "Process Trauma"
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    occupation: "",
    selectedGoals: [] as string[],
    reminderTime: "20:00",
    anonymousMode: false,
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = async () => {
    const result = await updateOnboarding(formData);
    if (result.success) {
      toast.success("Profile setup complete!");
      router.push("/dashboard");
    } else {
      toast.error(result.error);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-medium text-muted-foreground">Step {step} of 4</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4].map(s => (
                <div key={s} className={cn("h-1 w-8 rounded-full", s <= step ? "bg-primary" : "bg-muted")} />
              ))}
            </div>
          </div>
          <CardTitle className="text-2xl">
            {step === 1 && "Personalize your experience"}
            {step === 2 && "What are your goals?"}
            {step === 3 && "Setting your routine"}
            {step === 4 && "Privacy & Final touches"}
          </CardTitle>
          <CardDescription>
            {step === 1 && "Help us understand you better to provide relevant support."}
            {step === 2 && "Select the areas you want to focus on."}
            {step === 3 && "We'll help you stay consistent with your check-ins."}
            {step === 4 && "Your privacy is our top priority."}
          </CardDescription>
        </CardHeader>
        <CardContent className="py-6 min-h-[300px]">
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="age">How old are you?</Label>
                <Input 
                  id="age" 
                  type="number" 
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="gender">Gender Identity</Label>
                <Input 
                  id="gender" 
                  value={formData.gender}
                  onChange={(e) => setFormData({...formData, gender: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="occupation">Occupation</Label>
                <Input 
                  id="occupation" 
                  value={formData.occupation}
                  onChange={(e) => setFormData({...formData, occupation: e.target.value})}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {goals.map(goal => (
                <div key={goal} className="flex items-center space-x-2 border p-3 rounded-md hover:bg-accent cursor-pointer">
                  <Checkbox 
                    id={goal} 
                    checked={formData.selectedGoals.includes(goal)}
                    onCheckedChange={(checked) => {
                      if (checked) setFormData({...formData, selectedGoals: [...formData.selectedGoals, goal]});
                      else setFormData({...formData, selectedGoals: formData.selectedGoals.filter(g => g !== goal)});
                    }}
                  />
                  <label htmlFor={goal} className="text-sm font-medium leading-none cursor-pointer">{goal}</label>
                </div>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="reminder">Daily Check-in Reminder Time</Label>
                <Input 
                  id="reminder" 
                  type="time" 
                  value={formData.reminderTime}
                  onChange={(e) => setFormData({...formData, reminderTime: e.target.value})}
                />
                <p className="text-xs text-muted-foreground mt-1">Consistency is key to identifying long-term patterns.</p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-md">
                <div className="space-y-0.5">
                  <Label>Anonymous Mode</Label>
                  <p className="text-xs text-muted-foreground">Hide your identity when sharing reports.</p>
                </div>
                <Switch 
                  checked={formData.anonymousMode}
                  onCheckedChange={(checked) => setFormData({...formData, anonymousMode: checked})}
                />
              </div>
              <p className="text-sm text-muted-foreground text-center">
                By completing this setup, you agree to our terms and privacy policy.
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="ghost" onClick={prevStep} disabled={step === 1}>
            Previous
          </Button>
          {step < 4 ? (
            <Button onClick={nextStep}>Next</Button>
          ) : (
            <Button onClick={handleSubmit}>Complete Setup</Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}

import { cn } from "@/lib/utils";
