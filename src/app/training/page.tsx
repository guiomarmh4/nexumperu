
"use client";

import DashboardLayout from "../dashboard/layout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, PlayCircle, Award, Clock } from "lucide-react";
import Image from "next/image";

const MODULES = [
  { id: 1, title: "Redacción de CV de Impacto", duration: "15 min", lessons: 5, progress: 85, image: "https://picsum.photos/seed/cv-course/400/300", tag: "Carrera" },
  { id: 2, title: "Soft Skills: Comunicación Asertiva", duration: "25 min", lessons: 8, progress: 0, image: "https://picsum.photos/seed/softskills/400/300", tag: "Personal" },
  { id: 3, title: "Preparación para Entrevistas IT", duration: "30 min", lessons: 6, progress: 0, image: "https://picsum.photos/seed/it-interview/400/300", tag: "Tech" },
  { id: 4, title: "LinkedIn para Principiantes", duration: "20 min", lessons: 4, progress: 0, image: "https://picsum.photos/seed/linkedin/400/300", tag: "Networking" },
];

export default function TrainingPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-primary" /> Centro de Capacitación Express
          </h1>
          <p className="text-muted-foreground">Aprende habilidades clave en sesiones de menos de 30 minutos.</p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {MODULES.map(module => (
            <Card key={module.id} className="rounded-3xl border-none shadow-sm overflow-hidden bg-white flex flex-col md:flex-row group">
              <div className="relative w-full md:w-48 h-48 md:h-auto shrink-0 overflow-hidden">
                <Image 
                  src={module.image} 
                  alt={module.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  data-ai-hint="learning"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">{module.tag}</span>
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock className="w-3 h-3" /> {module.duration}
                    </div>
                  </div>
                  <CardTitle className="font-headline text-lg mb-2 leading-tight">{module.title}</CardTitle>
                  <p className="text-xs text-muted-foreground">{module.lessons} lecciones cortas de video y texto.</p>
                </div>
                
                <div className="mt-4 space-y-4">
                  {module.progress > 0 && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px]">
                        <span>Tu progreso</span>
                        <span>{module.progress}%</span>
                      </div>
                      <Progress value={module.progress} className="h-1.5" />
                    </div>
                  )}
                  <Button className="w-full rounded-full text-xs h-9">
                    {module.progress > 0 ? "Continuar Módulo" : "Empezar Módulo"}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col md:flex-row items-center gap-8 border border-border">
          <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
            <Award className="w-10 h-10 text-accent" />
          </div>
          <div className="flex-1 space-y-2">
            <h3 className="text-xl font-headline font-bold">Insignias de Logro</h3>
            <p className="text-sm text-muted-foreground">Al completar cada módulo, obtendrás una insignia que se mostrará en tu perfil de NexumPeru para validar tus habilidades ante los reclutadores.</p>
          </div>
          <Button variant="outline" className="rounded-full px-8">Ver mis logros</Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
