import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const introPhrases = [
  "As a student",
  "developer, I enjoy",
  "learning through real",
  "projects and turning",
  "ideas into practical",
  "web and mobile",
  "applications, while continuously",
  "improving my understanding",
  "of clean code,",
  "user experience,",
  "system design,",
  "and secure application",
  "development."
];

export function HeroSection() {
  return (
    <section id="home" className="border-b">
      <div className="container flex min-h-[calc(100vh-5rem)] items-center py-10 sm:py-12">
        <div className="max-w-4xl">
          <Badge variant="accent" className="reveal-left mb-4">
            Available for internship, full-time, and freelance roles
          </Badge>
          <h1 className="reveal-left reveal-delay-1 max-w-4xl text-4xl font-bold leading-tight tracking-normal sm:text-6xl">
            <span className="block">Alief Ilham</span>
            <span className="block">Ramadhimas</span>
          </h1>
          <p className="reveal-left reveal-delay-2 mt-3 text-2xl font-semibold text-primary">
            Full-Stack & Mobile Developer
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground" aria-label={introPhrases.join(" ")}>
            {introPhrases.map((phrase, index) => (
              <span
                key={phrase}
                aria-hidden="true"
                className="word-reveal mr-[0.25em] inline-block last:mr-0"
                style={{ animationDelay: `${160 + index * 260}ms` }}
              >
                {phrase}
              </span>
            ))}
          </p>
          <div className="reveal-left reveal-delay-4 mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#projects">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/Alief Ilham Ramadhimas-resume.pdf" download>
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
