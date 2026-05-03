import { GraduationCap, Briefcase, Code2 } from "lucide-react";

const timeline = [
  {
    icon: GraduationCap,
    title: "Bachelor of Computer Applications (BCA)",
    sub: "Maharaja Arts and Science College · 2023",
  },
  {
    icon: Code2,
    title: "Java Full Stack Developer Training",
    sub: "IDM Tech Park, Coimbatore",
  },
  {
    icon: Briefcase,
    title: "Flow Link Systems Pvt Ltd — Commercial",
    sub: "1 year of professional experience",
  },
  {
    icon: Briefcase,
    title: "MRF Paints — Sales & Marketing",
    sub: "1 year of professional experience",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader eyebrow="A-001" title="About" />
        <div className="grid md:grid-cols-2 gap-16 mt-16">
          <div>
            <p className="text-2xl md:text-3xl font-display uppercase leading-tight tracking-tight">
              Hello, I'm <span className="text-primary">Dhayalan R</span> — turning ideas into{" "}
              <span className="text-primary">scalable</span>, user-friendly web applications.
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              With a background in non-IT professional roles, I bring discipline, adaptability, and
              a problem-solving mindset into the tech field — ready to grow alongside ambitious
              teams.
            </p>
          </div>
          <ol className="relative border-l border-border space-y-8 pl-6">
            {timeline.map((t, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[34px] flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <t.icon className="w-4 h-4" />
                </span>
                <h3 className="font-semibold text-foreground text-base font-sans tracking-normal normal-case">
                  {t.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{t.sub}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-border pb-6">
      <div className="flex items-baseline gap-4">
        <span className="text-xs text-muted-foreground font-mono tracking-widest">{eyebrow}</span>
        <h2 className="display-xl text-5xl md:text-7xl">{title}</h2>
      </div>
      <span className="text-primary text-2xl font-thin select-none">+</span>
    </div>
  );
}
