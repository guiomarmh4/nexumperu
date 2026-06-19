
"use client";

import { useState } from "react";
import DashboardLayout from "../dashboard/layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Building2, Timer, DollarSign, Filter } from "lucide-react";

const JOBS_DATA = [
  { id: 1, title: "Prácticas Pre-Profesionales de Diseño", company: "Studio Creativo", location: "Lima (Remoto)", type: "Prácticas", category: "Diseño", salary: "S/ 1,025", date: "Hace 2h" },
  { id: 2, title: "Asistente de Marketing Digital", company: "Brandify", location: "San Isidro", type: "Full-time", category: "Marketing", salary: "S/ 1,500", date: "Hoy" },
  { id: 3, title: "Micro-empleo: Etiquetado de Datos", company: "DataPlus", location: "Remoto", type: "Micro-empleo", category: "Tech", salary: "S/ 300 x proyecto", date: "Ayer" },
  { id: 4, title: "Desarrollador Junior React", company: "Innova Soluciones", location: "Miraflores", type: "Full-time", category: "Tech", salary: "S/ 2,500", date: "Hace 1 día" },
  { id: 5, title: "Pasante de Recursos Humanos", company: "TalentCorp", location: "Surco", type: "Prácticas", category: "RRHH", salary: "S/ 1,025", date: "Hace 3 días" },
];

const CATEGORIES = ["Todos", "Tech", "Diseño", "Marketing", "RRHH", "Ventas"];

export default function JobsPage() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredJobs = JOBS_DATA.filter(job => {
    const matchesCategory = activeCategory === "Todos" || job.category === activeCategory;
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="space-y-4">
          <h1 className="text-3xl font-headline font-bold">Buscador de Vacantes</h1>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar cargo, empresa o palabra clave..." 
                className="pl-10 rounded-full h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button className="rounded-full h-12 px-8 flex gap-2">
              <Filter className="w-4 h-4" /> Filtros Avanzados
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {CATEGORIES.map(cat => (
              <Button 
                key={cat} 
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => setActiveCategory(cat)}
                className="rounded-full px-5 py-0 h-8 text-xs"
              >
                {cat}
              </Button>
            ))}
          </div>
        </header>

        <div className="grid gap-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <Card key={job.id} className="rounded-3xl border-none shadow-sm hover:shadow-md transition-all duration-300 group overflow-hidden bg-white">
                <CardHeader className="flex flex-row items-start justify-between">
                  <div className="space-y-1">
                    <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/10 mb-2">{job.type}</Badge>
                    <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">{job.title}</CardTitle>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground pt-1">
                      <span className="flex items-center gap-1"><Building2 className="w-4 h-4" /> {job.company}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                      <span className="flex items-center gap-1"><Timer className="w-4 h-4" /> {job.date}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-foreground flex items-center justify-end gap-1">
                      <DollarSign className="w-4 h-4 text-green-600" /> {job.salary}
                    </div>
                  </div>
                </CardHeader>
                <CardFooter className="bg-muted/30 pt-4 flex justify-between items-center">
                  <p className="text-xs text-muted-foreground">Más de 20 postulantes ya aplicaron</p>
                  <Button className="rounded-full px-8 bg-accent hover:bg-accent/90">Postular en un Clic</Button>
                </CardFooter>
              </Card>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-border">
              <p className="text-muted-foreground">No encontramos vacantes que coincidan con tu búsqueda.</p>
              <Button variant="link" onClick={() => { setSearchQuery(""); setActiveCategory("Todos"); }}>Limpiar filtros</Button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
