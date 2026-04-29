import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <section id="home" className="border-b">
      <div className="container grid min-h-[calc(100vh-4rem)] items-center gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Badge variant="accent" className="mb-5">
            Available for internship, full-time, and freelance roles
          </Badge>
          <h1 className="max-w-4xl text-4xl font-bold tracking-normal sm:text-6xl">
            Alief Ilham Ramadhimas
          </h1>
          <p className="mt-4 text-2xl font-semibold text-primary">
            Full-Stack & Mobile Developer
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            I build performant web and mobile products with practical attention to
            web security, system architecture, and reliable user workflows.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#projects">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/alief-ilham-resume.pdf" download>
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
          <div className="mt-8 flex items-center gap-2" aria-label="Social links">
            <Button asChild variant="ghost" size="icon">
              <a href="https://github.com/aliefilham" aria-label="GitHub profile">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <a href="https://www.linkedin.com/in/alief-ilham" aria-label="LinkedIn profile">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <a href="mailto:alief.ilham@example.com" aria-label="Send email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-lg border bg-card p-5 shadow-soft">
            <div className="grid gap-3 text-sm">
              {[
                ["Focus", "Web Security, System Architecture"],
                ["Core Stack", "Next.js, Laravel, Go, Flutter"],
                ["Education", "FTI Universitas Pamulang"],
                ["Location", "Indonesia"]
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-5 rounded-md bg-secondary p-4"
                >
                  <span className="font-semibold">{label}</span>
                  <span className="max-w-[15rem] text-right text-muted-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
