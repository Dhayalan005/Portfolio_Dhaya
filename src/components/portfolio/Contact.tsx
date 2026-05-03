import { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageCircle } from "lucide-react";
import { SectionHeader } from "./About";
import { toast } from "sonner";

export function Contact() {
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    // Construct WhatsApp message
    const whatsappMessage = encodeURIComponent(
      `Hi, I'm ${name}\n\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    // Your WhatsApp number (with country code, no + or spaces)
    const whatsappNumber = "918925207524";

    // Open WhatsApp Web with the message
    try {
      window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, "_blank");

      toast.success("Opening WhatsApp... Your message is ready to send!");
      form.reset();
    } catch (error) {
      console.error("WhatsApp link failed:", error);
      toast.error("Please open WhatsApp manually and message us.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader eyebrow="A-006" title="Contact" />

        <div className="mt-16 grid md:grid-cols-2 gap-12">
          <div>
            <p className="display-xl text-3xl md:text-5xl">
              Let's build something <span className="text-primary">together.</span>
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
              Have a project in mind, or just want to say hello? Feel free to reach out — I'd love
              to hear from you.
            </p>

            <div className="mt-10 space-y-3">
              <a
                href="mailto:ddbrothers.in@gmail.com"
                className="flex items-center gap-4 p-4 rounded-md bg-card border border-border hover-lift"
              >
                <div className="w-10 h-10 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest">
                    Email
                  </p>
                  <p className="font-medium">ddbrothers.in@gmail.com</p>
                </div>
              </a>
              <a
                href="tel:+918925207524"
                className="flex items-center gap-4 p-4 rounded-md bg-card border border-border hover-lift"
              >
                <div className="w-10 h-10 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest">
                    Phone
                  </p>
                  <p className="font-medium">+91 8925207524</p>
                </div>
              </a>
              <div className="flex items-center gap-4 p-4 rounded-md bg-card border border-border">
                <div className="w-10 h-10 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest">
                    Location
                  </p>
                  <p className="font-medium">Coimbatore, India</p>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="mt-8 flex gap-3">
                <a
                  href="https://github.com/Dhayalan005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-md bg-card border border-border text-foreground hover:border-primary hover:text-primary transition-colors"
                  title="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/dhayalan-r-a386343bb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-md bg-card border border-border text-foreground hover:border-primary hover:text-primary transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:ddbrothers.in@gmail.com"
                  className="flex items-center justify-center w-12 h-12 rounded-md bg-card border border-border text-foreground hover:border-primary hover:text-primary transition-colors"
                  title="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 p-6 md:p-8 rounded-md bg-card border border-border h-fit"
          >
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">
                Name
              </label>
              <input
                required
                name="name"
                type="text"
                className="w-full px-4 py-3 rounded-md bg-input/40 border border-border focus:outline-none focus:border-primary transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">
                Email
              </label>
              <input
                required
                name="email"
                type="email"
                className="w-full px-4 py-3 rounded-md bg-input/40 border border-border focus:outline-none focus:border-primary transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">
                Message
              </label>
              <textarea
                required
                name="message"
                rows={5}
                className="w-full px-4 py-3 rounded-md bg-input/40 border border-border focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-md bg-primary text-primary-foreground font-medium tracking-wide hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {sending ? (
                "Opening WhatsApp..."
              ) : (
                <>
                  Send to WhatsApp <MessageCircle className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Big footer wordmark */}
        <div className="mt-24 border-t border-border pt-12 text-center">
          <p className="text-xs font-mono text-muted-foreground tracking-widest mb-4">
            A · DEV · FOR · CLEAN · CODE
          </p>
          <h2 className="display-xl text-[clamp(3rem,12vw,9rem)] text-primary">DHAYALAN R</h2>
        </div>
      </div>
    </section>
  );
}
