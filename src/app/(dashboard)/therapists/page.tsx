import { db } from "@/db";
import { therapists } from "@/db/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Calendar } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default async function TherapistsPage() {
  const allTherapists = await db.select().from(therapists);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Therapist Connect</h1>
        <p className="text-muted-foreground">
          Find and connect with licensed professionals who can support your journey.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {allTherapists.map((therapist) => (
          <Card key={therapist.id} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={therapist.imageUrl || ""} alt={therapist.name} />
                <AvatarFallback>{therapist.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <CardTitle>{therapist.name}</CardTitle>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {therapist.location}
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn("h-3 w-3", i < (therapist.rating || 0) ? "text-yellow-500 fill-yellow-500" : "text-muted")} />
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div className="flex flex-wrap gap-1">
                {therapist.specialization.map((spec) => (
                  <Badge key={spec} variant="secondary" className="text-[10px]">
                    {spec}
                  </Badge>
                ))}
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {therapist.bio}
              </p>
            </CardContent>
            <CardFooter className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="w-full text-xs" asChild>
                <Link href={`/therapists/${therapist.id}`}>View Profile</Link>
              </Button>
              <Button size="sm" className="w-full text-xs" asChild>
                <a href={therapist.calendarLink || "#"} target="_blank" rel="noopener noreferrer">
                  <Calendar className="h-3 w-3 mr-1" />
                  Book Session
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

