import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";

const projects = [
  {
    title: "Pelita Smart Attendance",
    description:
      "AI face-recognition attendance system with biometric validation, admin reporting, and practical anti-fraud workflow design.",
    image: "/projects/pelita-attendance.svg",
    tech: ["Next.js", "Laravel", "Face Recognition", "MySQL"],
    demo: "https://example.com/pelita-smart-attendance",
    github: "https://github.com/aliefilham/pelita-smart-attendance"
  },
  {
    title: "SIMRS Mobile App",
    description:
      "Hospital management companion app for patient, schedule, and operational data access through a mobile-first interface.",
    image: "/projects/simrs-mobile.svg",
    tech: ["Flutter", "Kotlin", "REST API", "Android"],
    demo: "https://example.com/simrs-mobile-app",
    github: "https://github.com/aliefilham/simrs-mobile-app"
  },
  {
    title: "Abah Orchid E-Commerce",
    description:
      "Inventory and e-commerce platform for orchid catalog management, ordering workflows, and seller operations.",
    image: "/projects/abah-orchid.svg",
    tech: ["Laravel", "Livewire", "Tailwind", "Docker"],
    demo: "https://example.com/abah-orchid",
    github: "https://github.com/aliefilham/abah-orchid"
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work with measurable technical scope"
          description="Each project card highlights the domain problem, implementation stack, and quick links for recruiters or engineering reviewers."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.title} className="overflow-hidden">
              <div className="relative aspect-[16/10] border-b bg-secondary">
                <Image
                  src={project.image}
                  alt={`${project.title} project thumbnail`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                />
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription className="leading-6">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button asChild variant="outline" size="sm">
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
