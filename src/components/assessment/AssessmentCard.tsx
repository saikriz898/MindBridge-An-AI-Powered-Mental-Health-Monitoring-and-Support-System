import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Clock, FileText } from "lucide-react";

interface AssessmentCardProps {
  title: string;
  description: string;
  type: string;
  questions: number;
  time: string;
}

export function AssessmentCard({ title, description, type, questions, time }: AssessmentCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary">{type}</Badge>
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <FileText className="h-4 w-4" />
            {questions} Questions
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {time}
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/assessment/${type.toLowerCase()}`} className="w-full">
          <Button className="w-full">Start Assessment</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
