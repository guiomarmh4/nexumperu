"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Briefcase, Users, BrainCircuit, Rocket, ChevronRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-image");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-headline font-bold text-primary">NexumPeru</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Ingresar</Link>
            </Button>
            <Button className="rounded-full px-6" asChild>
              <Link href="/dashboard">Empezar ahora</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Rocket className="w-4 h-4" />
              <span>Plataforma #1 de Empleo Joven en Perú</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-headline font-bold text-foreground leading-tight">
              Impulsa tu <span className="text-primary">Carrera</span> con el Nexo Correcto.
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg">
              Conecta con vacantes exclusivas, mentorías voluntarias y capacitación express para jóvenes talentos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="rounded-full text-lg h-14 px-8" asChild>
                <Link href="/dashboard">Soy Candidato <ChevronRight className="ml-2 w-5 h-5" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full text-lg h-14 px-8" asChild>
                <Link href="/recruiter">Soy Reclutador</Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl slide-up" style={{ animationDelay: '0.2s' }}>
            {heroImage && (
              <Image 
                src={heroImage.imageUrl} 
                alt={heroImage.description} 
                fill 
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-white py-24 border-y border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Todo lo que necesitas para crecer</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Diseñado específicamente para las necesidades del mercado laboral juvenil actual.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-background hover:shadow-xl transition-all duration-300 border border-border group">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">Vacantes Express</h3>
              <p className="text-muted-foreground">Encuentra prácticas, micro-empleos y puestos entry-level filtrados por expertos.</p>
            </div>
            <div className="p-8 rounded-3xl bg-background hover:shadow-xl transition-all duration-300 border border-border group">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">Mentorías Voluntarias</h3>
              <p className="text-muted-foreground">Aprende de profesionales reales que desean compartir su experiencia contigo.</p>
            </div>
            <div className="p-8 rounded-3xl bg-background hover:shadow-xl transition-all duration-300 border border-border group">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BrainCircuit className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">Optimizador IA</h3>
              <p className="text-muted-foreground">Recibe consejos instantáneos basados en IA para mejorar tu CV y perfil profesional.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
