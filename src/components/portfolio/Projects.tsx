import { SectionHeader } from "./About";
import { ChefHat, Lock, ArrowUpRight } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader eyebrow="A-004" title="Projects" />

        {/* Featured project */}
        <article className="mt-16 rounded-md border border-border overflow-hidden">
          <div className="grid md:grid-cols-3 text-xs font-mono border-b border-border">
            <div className="p-4 border-r border-border">
              <span className="text-muted-foreground">Duration : </span>
              <span className="text-foreground">3 Months</span>
            </div>
            <div className="p-4 border-r border-border text-center">
              <span className="text-muted-foreground">Year : </span>
              <span className="text-primary">2024</span>
            </div>
            <div className="p-4 text-right">
              <span className="text-muted-foreground">Stack : </span>
              <span className="text-foreground">Java · React · SQL</span>
            </div>
          </div>

          <div className="relative h-[260px] md:h-[420px] bg-orb flex items-end justify-center overflow-hidden">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[120%] h-[60%] rounded-[50%] bg-gradient-to-b from-foreground/15 to-transparent blur-2xl" />
            <div className="relative z-10 mb-10 flex items-center gap-3 text-foreground">
              <ChefHat className="w-6 h-6 text-primary" />
              <span className="font-display text-xl uppercase tracking-wide">Rasoi</span>
            </div>
          </div>

          <div className="p-8 md:p-12 grid md:grid-cols-3 gap-8">
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                Project Overview
              </p>
            </div>
            <div className="md:col-span-2">
              <h3 className="display-xl text-3xl md:text-5xl">
                <span className="text-primary">Rasoi</span> turns home cooking into a guided,
                interactive recipe experience.
              </h3>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                A full-stack platform where users can search recipes by food name, follow
                step-by-step cooking guidance, and upload & share their own creations through a
                clean, responsive interface.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Java", "React", "SQL", "REST API"].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs rounded-md border border-border text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Highlight cards */}
          <div className="grid md:grid-cols-3 border-t border-border">
            <div className="p-8 border-r border-border">
              <h4 className="text-base font-display uppercase">Search by Food Name</h4>
              <p className="mt-2 text-sm text-muted-foreground">
                Quickly discover recipes by ingredient or dish.
              </p>
            </div>
            <div className="p-8 border-r border-border bg-primary text-primary-foreground">
              <h4 className="text-base font-display uppercase">Step-by-Step Cooking</h4>
              <p className="mt-2 text-sm opacity-90">
                Guided instructions designed for clarity in the kitchen.
              </p>
            </div>
            <div className="p-8">
              <h4 className="text-base font-display uppercase">Community Recipes</h4>
              <p className="mt-2 text-sm text-muted-foreground">
                Users upload, share, and discover new dishes.
              </p>
            </div>
          </div>
        </article>

        {/* Confidential */}
        <article className="mt-6 hover-lift rounded-md bg-card border border-border p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex items-center gap-4 md:flex-1">
            <div className="w-12 h-12 rounded-md bg-primary/10 text-primary flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono text-muted-foreground tracking-widest">A-005</p>
              <h3 className="text-2xl font-display uppercase mt-1">Confidential Projects</h3>
            </div>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed md:max-w-md">
            Built multiple full-stack applications during training — integrating frontend, backend,
            and database layers to deliver complete functional solutions.
          </p>
          <ArrowUpRight className="w-6 h-6 text-primary hidden md:block" />
        </article>
      </div>
    </section>
  );
}
