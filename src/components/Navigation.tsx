
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, BookOpen, BrainCircuit, Users, LayoutDashboard, BriefcaseBusiness } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Inicio", href: "/dashboard", icon: LayoutDashboard },
  { name: "Empleos", href: "/jobs", icon: BriefcaseBusiness },
  { name: "Mentorías", href: "/mentorship", icon: Users },
  { name: "Capacitación", href: "/training", icon: BookOpen },
  { name: "Optimizador IA", href: "/optimizer", icon: BrainCircuit },
  { name: "Reclutador", href: "/recruiter", icon: User },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full bg-white border-t border-border md:relative md:top-0 md:h-screen md:w-64 md:border-r md:border-t-0 p-4">
      <div className="hidden md:flex flex-col mb-8 px-2">
        <h1 className="text-2xl font-headline font-bold text-primary tracking-tight">NexumPeru</h1>
        <p className="text-xs text-muted-foreground">Talento joven en acción</p>
      </div>

      <div className="flex justify-around md:flex-col md:gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col md:flex-row items-center gap-2 p-2 md:px-4 md:py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "text-primary bg-primary/10 font-medium" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              <span className="text-[10px] md:text-sm">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
