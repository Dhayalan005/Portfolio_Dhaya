import { useEffect, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";

const roles = ["Java Full Stack Developer", "Frontend Enthusiast", "Problem Solver"];

export function Hero() {
  const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const speed = deleting ? 35 : 80;
    const t = setTimeout(() => {
      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), 1500);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
        return;
      }
      setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, roleIdx]);

  const tags = ["Java", "React", "Spring", "SQL", "REST API"];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col bg-hero-glow pt-24 pb-12 overflow-hidden"
      style={{
        backgroundImage: "url(/hero-bg.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col">
        <div className="animate-fade-up flex-1 flex flex-col">
          {/* Big name block */}
          <div className="relative text-center">
            <span className="absolute -top-4 left-0 text-primary text-3xl font-thin select-none">
              +
            </span>
            <span className="absolute -top-4 right-0 text-primary text-3xl font-thin select-none">
              +
            </span>
            <h1 className="display-xl text-[clamp(3.5rem,15vw,12rem)] font-bold">
              DHAYALAN<span className="text-primary">R</span>
            </h1>
          </div>

          {/* Tagline */}
          <p className="mt-8 text-center text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            An aspiring Java Full Stack Developer based in Coimbatore — building scalable web
            applications with clean design, performance, and thoughtful user experiences.
          </p>

          {/* Tag chips */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {tags.map((t) => (
              <span
                key={t}
                className="px-4 py-2 text-xs font-medium tracking-wide border border-border rounded-md text-muted-foreground hover:border-primary hover:text-foreground transition-colors"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Meta info row */}
          <div className="mt-10 grid grid-cols-3 gap-4 text-xs md:text-sm border-y border-border py-4">
            <div className="flex flex-col md:flex-row gap-1 md:gap-3">
              <span className="text-muted-foreground">Role :</span>
              <span className="font-medium">Full Stack Dev</span>
            </div>
            <div className="flex flex-col md:flex-row gap-1 md:gap-3 justify-center md:justify-self-center">
              <span className="text-muted-foreground">Year :</span>
              <span className="font-medium text-primary">2025</span>
            </div>
            <div className="flex flex-col md:flex-row gap-1 md:gap-3 justify-self-end">
              <span className="text-muted-foreground">Region :</span>
              <span className="font-medium">Coimbatore, IN</span>
            </div>
          </div>

          {/* Profile Section with Two Columns */}
          <div className="relative mt-10 grid md:grid-cols-2 gap-8 items-center">
            {/* Profile Photo - Left */}
            <div className="relative rounded-2xl border border-border bg-card/40 overflow-hidden h-[280px] md:h-[420px] flex items-center justify-center order-2 md:order-1">
              <img
                src="/FAV2.png"
                alt="Dhayalan R - Profile Photo"
                className="w-full h-full object-contain rounded-2xl"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fallback = e.currentTarget.parentElement?.querySelector(".fallback-orb");
                  if (fallback) (fallback as HTMLElement).style.display = "block";
                }}
              />
              <div className="fallback-orb absolute inset-0" style={{ display: "none" }}>
                <div className="absolute inset-0 bg-orb opacity-90" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[100%] rounded-[50%] bg-gradient-to-b from-foreground/20 via-transparent to-transparent blur-3xl" />
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 text-foreground/80 text-sm tracking-widest font-mono">
                  <span className="w-2 h-2 rounded-full bg-primary animate-blink" />
                  <span>{text}</span>
                </div>
              </div>
            </div>

            {/* Animated Self-Introduction - Right */}
            <div className="order-1 md:order-2 space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl md:text-4xl font-bold leading-tight">
                  Crafting
                  <span className="text-primary"> scalable solutions</span>
                  <br />
                  with clean code &<br />
                  exceptional design
                </h2>
                <p
                  className="text-base md:text-lg text-muted-foreground leading-relaxed animate-fade-up"
                  style={{ animationDelay: "0.2s" }}
                >
                  I transform ideas into robust full-stack applications that drive real business
                  value
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div
                  className="p-4 rounded-lg border border-border bg-card/40 hover:border-primary transition-colors animate-fade-up"
                  style={{ animationDelay: "0.4s" }}
                >
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                    Backend
                  </p>
                  <p className="font-semibold text-foreground">Java • Spring</p>
                </div>
                <div
                  className="p-4 rounded-lg border border-border bg-card/40 hover:border-primary transition-colors animate-fade-up"
                  style={{ animationDelay: "0.5s" }}
                >
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                    Frontend
                  </p>
                  <p className="font-semibold text-foreground">React • TypeScript</p>
                </div>
                <div
                  className="p-4 rounded-lg border border-border bg-card/40 hover:border-primary transition-colors animate-fade-up"
                  style={{ animationDelay: "0.6s" }}
                >
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                    Database
                  </p>
                  <p className="font-semibold text-foreground">MySQL • SQL</p>
                </div>
                <div
                  className="p-4 rounded-lg border border-border bg-card/40 hover:border-primary transition-colors animate-fade-up"
                  style={{ animationDelay: "0.7s" }}
                >
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                    Tools
                  </p>
                  <p className="font-semibold text-foreground">REST API • Git</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-md bg-primary text-primary-foreground font-medium text-sm tracking-wide hover:opacity-90 transition-all"
            >
              View Projects
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-md border border-border text-foreground font-medium text-sm tracking-wide hover:border-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
