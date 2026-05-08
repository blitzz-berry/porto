import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
];

export function Navbar() {
  return (
    <header className="sticky top-4 z-50">
      <div className="container flex flex-wrap items-center justify-center gap-2 sm:grid sm:min-h-16 sm:grid-cols-[1fr_auto_1fr]">
        <div aria-hidden="true" className="hidden sm:block" />
        <nav
          className="reveal-left flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-border/70 bg-background/85 p-1 shadow-lg shadow-foreground/5 backdrop-blur-xl"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <Button
              key={item.href}
              asChild
              variant="ghost"
              size="sm"
              className="h-9 shrink-0 rounded-full px-3 text-xs font-semibold text-muted-foreground hover:bg-secondary/80 hover:text-foreground sm:px-4 sm:text-sm"
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>
        <div className="reveal-left reveal-delay-1 flex items-center justify-end gap-1 rounded-full border border-border/70 bg-background/85 p-1 shadow-lg shadow-foreground/5 backdrop-blur-xl sm:justify-self-end">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="h-9 rounded-full px-3 text-xs font-semibold text-muted-foreground hover:bg-secondary/80 hover:text-foreground sm:px-4 sm:text-sm"
          >
            <a href="/Alief Ilham Ramadhimas-resume.pdf" download>
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </a>
          </Button>
          <span aria-hidden="true" className="h-5 w-px bg-border/80" />
          <ThemeToggle className="h-9 w-9 rounded-full border-0 bg-transparent text-muted-foreground hover:bg-secondary/80 hover:text-foreground" />
        </div>
      </div>
    </header>
  );
}
