import { Boxes, Gauge, TrendingUp, type LucideIcon } from "lucide-react";

import { about } from "@/lib/data";
import Reveal from "@/components/layout/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const iconMap: Record<string, LucideIcon> = {
  Boxes: Boxes,
  Gauge: Gauge,
  TrendingUp: TrendingUp,
};

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-[75rem] px-4 py-24 md:px-10">
      <SectionHeading
        eyebrow={about.eyebrow}
        title={about.heading}
        description={about.summary}
      />

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {about.capabilities.map((capability, i) => {
          const Icon = iconMap[capability.icon] ?? Boxes;
          return (
            <Reveal key={capability.title} delay={i * 80}>
              <Card hover className="h-full">
                <Icon
                  className="mb-4 h-6 w-6 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="mb-2 font-headline-md text-headline-md text-on-surface">
                  {capability.title}
                </h3>
                <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant">
                  {capability.description}
                </p>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
