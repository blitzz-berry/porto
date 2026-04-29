import { GraduationCap, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";

const infoCards = [
  {
    icon: GraduationCap,
    title: "Education",
    value: "FTI Universitas Pamulang"
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Indonesia, open to remote collaboration"
  },
  {
    icon: ShieldCheck,
    title: "Current Focus",
    value: "Web security, clean architecture, and resilient systems"
  },
  {
    icon: Sparkles,
    title: "Availability",
    value: "Ready for internship, full-time roles, and freelance projects"
  }
];

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="Engineer with product sense and implementation depth"
          description="I work across frontend, backend, and mobile layers, with a habit of validating ideas through working systems and clear delivery artifacts."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {infoCards.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title}>
                <CardHeader className="flex-row items-center gap-3 space-y-0">
                  <div className="rounded-md bg-primary/10 p-2 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-7 text-muted-foreground">{item.value}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
