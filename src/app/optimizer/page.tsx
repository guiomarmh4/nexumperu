
"use client";

import { useState } from "react";
import DashboardLayout from "../dashboard/layout";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BrainCircuit, Upload, FileCheck, Info, Sparkles, Loader2, CheckCircle2 } from "lucide-react";
import { getProfileOptimizerSuggestions, type ProfileOptimizerSuggestionsOutput } from "@/ai/flows/profile-optimizer-suggestions";
import { useToast } from "@/hooks/use-toast";

export default function OptimizerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<ProfileOptimizerSuggestionsOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const analyzeCV = async () => {
    if (!file) {
      toast({ title: "Error", description: "Por favor selecciona un archivo PDF.", variant: "destructive" });
      return;
    }

    setIsAnalyzing(true);
    setResults(null);
    try {
      const base64 = await convertToBase64(file);
      const suggestions = await getProfileOptimizerSuggestions({ cvDataUri: base64 });
      setResults(suggestions);
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Hubo un problema analizando tu CV. Inténtalo de nuevo.", variant: "destructive" });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
              <BrainCircuit className="w-8 h-8 text-primary" /> Optimizador de Perfil IA
            </h1>
            <p className="text-muted-foreground">Utiliza inteligencia artificial para que tu CV destaque ante los reclutadores.</p>
          </div>
        </header>

        {!results && !isAnalyzing && (
          <div className="max-w-2xl mx-auto py-12">
            <Card className="rounded-3xl border-2 border-dashed border-primary/20 bg-primary/5 hover:border-primary/40 transition-all text-center p-12">
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-md">
                  <Upload className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-headline font-bold">Sube tu CV en PDF</h3>
                  <p className="text-muted-foreground mt-2 max-w-xs mx-auto">Nuestro algoritmo analizará estructura, palabras clave y redacción.</p>
                </div>
                <input 
                  type="file" 
                  id="cv-upload" 
                  className="hidden" 
                  accept=".pdf" 
                  onChange={handleFileChange}
                />
                <div className="mt-4 flex flex-col gap-3 w-full max-w-sm">
                  <Button variant="outline" className="rounded-full h-12 bg-white" asChild>
                    <label htmlFor="cv-upload" className="cursor-pointer">
                      {file ? file.name : "Seleccionar archivo"}
                    </label>
                  </Button>
                  <Button 
                    className="rounded-full h-12 bg-primary hover:bg-primary/90" 
                    disabled={!file}
                    onClick={analyzeCV}
                  >
                    Iniciar Análisis IA
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {isAnalyzing && (
          <div className="max-w-xl mx-auto text-center space-y-8 py-20">
            <div className="relative">
              <Loader2 className="w-24 h-24 text-primary animate-spin mx-auto" />
              <Sparkles className="w-8 h-8 text-accent absolute top-0 right-1/4 animate-pulse" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-headline font-bold">Analizando tu perfil...</h2>
              <p className="text-muted-foreground">Nuestra IA está revisando cada sección de tu CV para encontrar oportunidades de mejora.</p>
            </div>
            <Progress value={45} className="h-2" />
          </div>
        )}

        {results && (
          <div className="grid lg:grid-cols-3 gap-8 slide-up">
            <div className="lg:col-span-2 space-y-6">
              <Card className="rounded-3xl border-none shadow-sm bg-white overflow-hidden">
                <CardHeader className="bg-primary text-primary-foreground">
                  <CardTitle className="font-headline flex items-center gap-2">
                    <FileCheck className="w-5 h-5" /> Resumen General del Análisis
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="leading-relaxed text-foreground/80 whitespace-pre-wrap">{results.overallSummary}</p>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="rounded-3xl border-none shadow-sm bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg font-headline text-primary">Palabras Clave</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{results.keywordOptimizationSuggestions}</p>
                  </CardContent>
                </Card>
                <Card className="rounded-3xl border-none shadow-sm bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg font-headline text-accent">Mejora de Redacción</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{results.phrasingEnhancementSuggestions}</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="rounded-3xl border-none shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-lg font-headline text-purple-600">Secciones Faltantes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{results.missingSectionsSuggestions}</p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="rounded-3xl border-none shadow-lg bg-white sticky top-24">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="font-headline">Pasos a seguir</CardTitle>
                  <CardDescription>Acciones recomendadas para hoy mismo</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {results.actionableSteps.split('\n').filter(s => s.trim()).map((step, idx) => (
                      <div key={idx} className="flex gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground/80">{step.replace(/^[*-]\s*/, '')}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button className="w-full rounded-full bg-accent hover:bg-accent/90" onClick={() => { setResults(null); setFile(null); }}>
                    Analizar otro archivo
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
