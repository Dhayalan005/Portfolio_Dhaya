import { SectionHeader } from "./About";
import { Video, Image as ImageIcon } from "lucide-react";

const technical = [
  { name: "Java", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "React", level: 78 },
  { name: "HTML & CSS", level: 90 },
  { name: "SQL", level: 75 },
];

const additional = [
  { name: "Video Editing", icon: Video },
  { name: "Photo Editing", icon: ImageIcon },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader eyebrow="A-002" title="Skills" />
        <div className="grid md:grid-cols-2 gap-12 mt-16">
          <div className="space-y-6">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
              Technical
            </h3>
            {technical.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium uppercase tracking-wide">{s.name}</span>
                  <span className="text-muted-foreground font-mono text-xs">{s.level}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-1000"
                    style={{ width: `${s.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-6">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
              Additional
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {additional.map((s) => (
                <div
                  key={s.name}
                  className="hover-lift p-6 rounded-md bg-card border border-border flex flex-col items-center text-center gap-3"
                >
                  <s.icon className="w-8 h-8 text-primary" />
                  <span className="font-medium text-sm uppercase tracking-wide">{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
