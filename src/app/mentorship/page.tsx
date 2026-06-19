
"use client";

import DashboardLayout from "../dashboard/layout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MessageCircle, Calendar as CalendarIcon, Users } from "lucide-react";
import Image from "next/image";

const MENTORS = [
  { id: 1, name: "Ana García", role: "Product Manager en TechPerú", bio: "Experta en estrategia de producto y networking. 5+ años ayudando a jóvenes a entrar al sector tech.", image: "https://picsum.photos/seed/mentor1/200/200", rating: 4.9, reviews: 124, skills: ["Networking", "LinkedIn", "Gestión"] },
  { id: 2, name: "Roberto Vaca", role: "Senior Developer en GlobalSoft", bio: "Mentor especializado en arquitectura de software y entrevistas técnicas de código.", image: "https://picsum.photos/seed/mentor2/200/200", rating: 5.0, reviews: 89, skills: ["React", "Arquitectura", "Backend"] },
  { id: 3, name: "Elena Ramos", role: "Head of Talent en Innova", bio: "Reclutadora con visión humana. Te ayudo a que tu CV sea irresistible para cualquier empresa.", image: "https://picsum.photos/seed/mentor3/200/200", rating: 4.8, reviews: 215, skills: ["CV", "Entrevistas", "Salarios"] },
];

export default function MentorshipPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
              <Users className="w-8 h-8 text-primary" /> Agenda de Mentorías
            </h1>
            <p className="text-muted-foreground">Reserva sesiones cortas gratuitas con profesionales voluntarios.</p>
          </div>
          <Button className="rounded-full bg-accent hover:bg-accent/90 flex gap-2">
            <CalendarIcon className="w-4 h-4" /> Mis Sesiones
          </Button>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          {MENTORS.map(mentor => (
            <Card key={mentor.id} className="rounded-3xl border-none shadow-sm hover:shadow-md transition-all overflow-hidden bg-white">
              <CardHeader className="text-center pb-2">
                <Avatar className="w-24 h-24 mx-auto border-4 border-primary/10 shadow-sm mb-4">
                  <AvatarImage src={mentor.image} />
                  <AvatarFallback>{mentor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <CardTitle className="font-headline text-lg">{mentor.name}</CardTitle>
                <p className="text-xs text-primary font-medium">{mentor.role}</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-bold">{mentor.rating}</span>
                  <span className="text-[10px] text-muted-foreground">({mentor.reviews} reseñas)</span>
                </div>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-xs text-muted-foreground line-clamp-3">{mentor.bio}</p>
                <div className="flex flex-wrap justify-center gap-1">
                  {mentor.skills.map(s => <Badge key={s} variant="secondary" className="text-[10px] px-2">{s}</Badge>)}
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-2 pt-0">
                <Button className="w-full rounded-full text-xs">Agendar Sesión (15 min)</Button>
                <Button variant="ghost" className="w-full rounded-full text-xs gap-2">
                  <MessageCircle className="w-3 h-3" /> Enviar mensaje
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <section className="bg-primary/5 rounded-3xl p-8 border border-dashed border-primary/20">
          <div className="max-w-xl mx-auto text-center space-y-4">
            <h2 className="text-xl font-headline font-bold">¿Eres profesional y quieres ayudar?</h2>
            <p className="text-sm text-muted-foreground">Únete a nuestra red de mentores voluntarios y ayuda a un joven a dar su primer paso profesional. Solo necesitas 30 minutos a la semana.</p>
            <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/10">Quiero ser Mentor</Button>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
