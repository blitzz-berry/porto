"use client";

import { useState } from "react";
import { Code2, Cpu, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";

const skillGroups = [
  {
    key: "web",
    label: "Web & Backend",
    icon: Code2,
    skills: ["Next.js", "Laravel", "Go", "Livewire", "REST API", "MySQL"]
  },
  {
    key: "mobile",
    label: "Mobile App",
    icon: Smartphone,
    skills: ["Flutter", "Kotlin", "Jetpack Compose", "Android SDK", "State Management"]
  },
  {
    key: "infra",
    label: "Tools & Infra",
    icon: Cpu,
    skills: ["Docker", "WSL 2", "Git", "Cloudflare Tunnel", "Linux", "CI/CD"]
  }
];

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
              <div className="flex flex-wrap gap-3">
                {active.skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="px-3 py-1 text-sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
