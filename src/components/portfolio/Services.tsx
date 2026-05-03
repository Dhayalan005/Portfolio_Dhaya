import { SectionHeader } from "./About";
import { Code, Palette, Layers } from "lucide-react";

const services = [
  {
    id: "S-001",
    icon: Code,
    title: "Web Development",
    desc: "Building responsive, fast and accessible websites using modern web standards.",
  },
  {
    id: "S-002",
    icon: Palette,
    title: "Frontend Design",
    desc: "Crafting clean, intuitive user interfaces with React, HTML and CSS.",
  },
  {
    id: "S-003",
    icon: Layers,
    title: "Full Stack",
    desc: "End-to-end solutions with Java, REST APIs and SQL database integration.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader eyebrow="A-003" title="Services" />
        <div className="grid md:grid-cols-3 gap-4 mt-16">
          {services.map((s) => (
            <div
              key={s.title}
              className="hover-lift group relative p-8 rounded-md bg-card border border-border min-h-[260px] flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-xs font-mono text-muted-foreground tracking-widest">
                  {s.id}
                </span>
                <span className="text-primary text-xl font-thin">+</span>
              </div>
              <s.icon className="w-8 h-8 text-primary mb-6" />
              <h3 className="text-2xl font-display uppercase mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mt-auto">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
