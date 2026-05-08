"use client";

import { useState } from "react";
import Image from "next/image";
import { Code2, Cpu, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";

type Skill = {
  name: string;
  icon: string;
  description: string;
};

const skillGroups = [
  {
    key: "web",
    label: "Web & Backend",
    icon: Code2,
    skills: [
      { name: "Next.js", icon: "nextdotjs", description: "React framework" },
      { name: "Laravel", icon: "laravel", description: "PHP backend" },
      { name: "Go", icon: "go", description: "Backend services" },
      { name: "Livewire", icon: "livewire", description: "Laravel UI" },
      { name: "REST API", icon: "openapiinitiative", description: "API design" },
      { name: "MySQL", icon: "mysql", description: "Relational database" }
    ] satisfies Skill[]
  },
  {
    key: "mobile",
    label: "Mobile App",
    icon: Smartphone,
    skills: [
      { name: "Flutter", icon: "flutter", description: "Cross-platform UI" },
      { name: "Kotlin", icon: "kotlin", description: "Android language" },
      { name: "Jetpack Compose", icon: "jetpackcompose", description: "Native UI toolkit" },
      { name: "Android SDK", icon: "android", description: "Mobile platform" },
      { name: "State Management", icon: "redux", description: "Predictable app state" }
    ] satisfies Skill[]
  },
  {
    key: "infra",
    label: "Tools & Infra",
    icon: Cpu,
    skills: [
      { name: "Docker", icon: "docker", description: "Containers" },
      { name: "WSL 2", icon: "windows", description: "Windows dev env" },
      { name: "Git", icon: "git", description: "Version control" },
      { name: "Cloudflare Tunnel", icon: "cloudflare", description: "Secure tunneling" },
      { name: "Linux", icon: "linux", description: "Server workflow" },
      { name: "CI/CD", icon: "githubactions", description: "Automated delivery" }
    ] satisfies Skill[]
  }
];

function skillIconUrl(icon: string) {
  return `/skills/${icon}.svg`;
}

export function SkillsSection() {
  const [activeKey, setActiveKey] = useState(skillGroups[0].key);
  const active = skillGroups.find((group) => group.key === activeKey) ?? skillGroups[0];
  const Icon = active.icon;

  return (
    <section id="skills" className="border-y bg-secondary/45 py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="Practical stack for shipping complete products"
          description="The stack is organized by delivery area so recruiters can scan quickly and technical reviewers can see where each capability fits."
        />
        <div className="mx-auto max-w-4xl">
          <div
            className="mb-5 grid gap-2 rounded-lg border bg-background p-2 sm:grid-cols-3"
            role="tablist"
            aria-label="Skill categories"
          >
            {skillGroups.map((group) => (
              <Button
                key={group.key}
                type="button"
                variant={activeKey === group.key ? "default" : "ghost"}
                onClick={() => setActiveKey(group.key)}
                role="tab"
                aria-selected={activeKey === group.key}
              >
                <group.icon className="h-4 w-4" />
                {group.label}
              </Button>
            ))}
          </div>
          <Card>
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <div className="rounded-md bg-primary/10 p-3 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <CardTitle>{active.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {active.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex min-h-28 items-center gap-4 rounded-lg border bg-background/70 p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-lg hover:shadow-primary/10"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border bg-white p-3 shadow-sm transition duration-300 group-hover:scale-105">
                      <Image
                        src={skillIconUrl(skill.icon)}
                        alt={`${skill.name} logo`}
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold leading-tight">{skill.name}</h3>
                      <p className="mt-1 text-sm leading-5 text-muted-foreground">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
