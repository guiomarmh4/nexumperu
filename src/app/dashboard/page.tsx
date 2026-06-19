
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FileText, MapPin, Briefcase, Star, Clock } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar className="w-20 h-20 border-4 border-white shadow-lg">
            <AvatarImage src="https://picsum.photos/seed/user1/200/200" alt="Usuario" />
            <AvatarFallback>JP</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-headline font-bold">¡Hola, Juan Pérez!</h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Lima, Perú • Estudiante de Ingeniería
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-full">Editar Perfil</Button>
          <Button className="rounded-full bg-accent hover:bg-accent/90">Descargar CV</Button>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 rounded-3xl border-none shadow-sm overflow-hidden bg-white">
          <CardHeader className="bg-primary/5">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-headline">Resumen Profesional</CardTitle>
                <CardDescription>Tu carta de presentación para el mundo</CardDescription>
              </div>
              <Badge className="bg-primary hover:bg-primary">Nivel: Junior</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Estudiante de últimos ciclos apasionado por el desarrollo web y la transformación digital. Busco mi primera experiencia en el sector tech para aplicar mis conocimientos en React, Node.js y diseño de interfaces. Comprometido con el aprendizaje continuo y el trabajo en equipo.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["React", "TypeScript", "UI/UX Design", "Español (Nativo)", "Inglés (B2)"].map(skill => (
                <Badge key={skill} variant="secondary" className="px-3 py-1 rounded-full">{skill}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-headline">Tu Progreso</CardTitle>
            <CardDescription>Capacitación express</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Redacción de CV</span>
                <span className="font-bold">85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Habilidades Blandas</span>
                <span className="font-bold">40%</span>
              </div>
              <Progress value={40} className="h-2" />
            </div>
            <Button className="w-full rounded-full" variant="outline" asChild>
              <Link href="/training">Continuar aprendiendo</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="rounded-3xl border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-headline flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" /> Postulaciones Recientes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { company: "Innova Tech", role: "Prácticas Frontend", status: "En revisión", date: "Hoy" },
              { company: "Banco Local", role: "Asistente IT", status: "Entrevista", date: "Hace 2 días" },
            ].map((job, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-2xl hover:bg-muted transition-colors border border-transparent hover:border-border">
                <div>
                  <h4 className="font-bold text-sm">{job.role}</h4>
                  <p className="text-xs text-muted-foreground">{job.company}</p>
                </div>
                <div className="text-right">
                  <Badge className={job.status === "Entrevista" ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-blue-100 text-blue-700 hover:bg-blue-100"}>
                    {job.status}
                  </Badge>
                  <p className="text-[10px] text-muted-foreground mt-1">{job.date}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-headline flex items-center gap-2">
              <Star className="w-5 h-5 text-accent" /> Mentorías Agendadas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { mentor: "Ana García", topic: "LinkedIn & Networking", time: "Mañana, 10:00 AM" },
            ].map((session, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl border border-dashed border-accent/50 bg-accent/5">
                <Avatar className="w-10 h-10">
                  <AvatarImage src="https://picsum.photos/seed/mentor1/100/100" />
                  <AvatarFallback>AG</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold text-sm">{session.topic}</h4>
                  <p className="text-xs text-muted-foreground">{session.mentor}</p>
                  <p className="text-xs font-medium text-accent mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {session.time}
                  </p>
                </div>
              </div>
            ))}
            <Button className="w-full rounded-full border-accent text-accent hover:bg-accent/10" variant="outline" asChild>
              <Link href="/mentorship">Agendar nueva sesión</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
