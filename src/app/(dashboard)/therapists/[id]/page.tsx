import { db } from "@/db";
import { therapists } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Calendar, Mail, Globe, ShieldCheck, Clock } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default async function TherapistProfilePage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  const [therapist] = await db
    .select()
    .from(therapists)
    .where(eq(therapists.id, id));

  if (!therapist) return notFound();

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/therapists">← Back to Directory</Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardContent className="pt-6 text-center space-y-4">
              <Avatar className="h-32 w-32 mx-auto">
                <AvatarImage src={therapist.imageUrl || ""} alt={therapist.name} />
                <AvatarFallback className="text-2xl">{therapist.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-bold">{therapist.name}</h2>
                <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {therapist.location}
                </div>
              </div>
              <div className="flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("h-4 w-4", i < (therapist.rating || 0) ? "text-yellow-500 fill-yellow-500" : "text-muted")} />
                ))}
                <span className="text-sm font-medium ml-1">{therapist.rating}.0</span>
              </div>
              <Button className="w-full" asChild>
                <a href={therapist.calendarLink || "#"} target="_blank" rel="noopener noreferrer">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Session
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Specialization</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {therapist.specialization.map((spec) => (
                <Badge key={spec} variant="secondary">
                  {spec}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>About Me</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {therapist.bio}
              </p>
              <div className="grid gap-4 pt-4 border-t">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Verified Professional</p>
                    <p className="text-xs text-muted-foreground">Licensed clinical practitioner with active certification.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Typical Availability</p>
                    <p className="text-xs text-muted-foreground">Mon - Fri, 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Session Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-muted-foreground">Consultation Fee</span>
                <span className="font-semibold">$120 / Session</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-muted-foreground">Session Duration</span>
                <span className="font-semibold">50 Minutes</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-muted-foreground">Platforms Supported</span>
                <span className="font-semibold">Zoom, Google Meet</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

