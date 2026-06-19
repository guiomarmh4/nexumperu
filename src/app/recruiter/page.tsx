
"use client";

import DashboardLayout from "../dashboard/layout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Search, Users, Briefcase, TrendingUp, Check, X, Eye } from "lucide-react";

const CANDIDATES = [
  { id: 1, name: "María López", role: "Junior Frontend", status: "Nuevo", match: "95%", score: "A" },
  { id: 2, name: "Carlos Ruiz", role: "Prácticas UX", status: "Entrevista", match: "88%", score: "B+" },
  { id: 3, name: "Ana Torres", role: "Junior Frontend", status: "Rechazado", match: "72%", score: "C" },
  { id: 4, name: "Diego Solis", role: "Asistente IT", status: "Nuevo", match: "91%", score: "A-" },
];

export default function RecruiterConsole() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline font-bold">Consola del Reclutador</h1>
            <p className="text-muted-foreground">Gestiona tus vacantes y candidatos de forma centralizada.</p>
          </div>
          <Button className="rounded-full bg-primary hover:bg-primary/90 flex gap-2 h-12 px-6">
            <PlusCircle className="w-5 h-5" /> Publicar Vacante
          </Button>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="rounded-3xl border-none shadow-sm bg-white">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Vacantes Activas</p>
                <h4 className="text-2xl font-bold">12</h4>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-3xl border-none shadow-sm bg-white">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Postulantes este mes</p>
                <h4 className="text-2xl font-bold">342</h4>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-3xl border-none shadow-sm bg-white">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Tasa de Contratación</p>
                <h4 className="text-2xl font-bold">18%</h4>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-3xl border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline text-xl">Flujo de Candidatos</CardTitle>
              <CardDescription>Candidatos filtrados por IA NexumPeru</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Buscar candidato..." className="pl-10 rounded-full h-10 text-sm" />
            </div>
          </CardHeader>
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Candidato</TableHead>
                <TableHead>Vacante</TableHead>
                <TableHead>Match IA</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {CANDIDATES.map((candidate) => (
                <TableRow key={candidate.id} className="hover:bg-muted/30">
                  <TableCell className="font-medium">{candidate.name}</TableCell>
                  <TableCell>{candidate.role}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: candidate.match }} />
                      </div>
                      <span className="text-xs font-bold text-primary">{candidate.match}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-primary text-primary font-bold">{candidate.score}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      candidate.status === "Nuevo" ? "bg-blue-100 text-blue-700 hover:bg-blue-100" :
                      candidate.status === "Entrevista" ? "bg-green-100 text-green-700 hover:bg-green-100" :
                      "bg-red-100 text-red-700 hover:bg-red-100"
                    }>
                      {candidate.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-primary"><Eye className="w-4 h-4" /></Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-green-600"><Check className="w-4 h-4" /></Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-red-600"><X className="w-4 h-4" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </DashboardLayout>
  );
}
