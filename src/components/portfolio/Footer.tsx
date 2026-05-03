export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono uppercase tracking-widest text-muted-foreground">
        <p>© {new Date().getFullYear()} Dhayalan R — All rights reserved</p>
        <p>Crafted with care · Coimbatore</p>
      </div>
    </footer>
  );
}
