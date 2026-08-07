import { Cloud, Database, Globe, Server, Wrench, type LucideIcon } from "lucide-react";

import type { Skill } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

const groupIcons: Record<Skill["icon"], LucideIcon> = {
  frontend: Globe,
  backend: Server,
  database: Database,
  devops: Cloud,
  tools: Wrench,
};

interface SkillGroupProps {
  group: Skill;
  className?: string;
}

/** One category card in the skills grid — icon, title, compact pills. */
export default function SkillGroup({ group, className }: SkillGroupProps) {
  const Icon = groupIcons[group.icon] ?? Wrench;

  return (
    <Card hover className={className}>
      <div className="mb-5 flex items-center gap-2.5">
        <Icon className="h-5 w-5 text-primary" strokeWidth={1.75} aria-hidden="true" />
        <h3 className="font-headline-md text-headline-md text-on-surface">
          {group.name}
        </h3>
      </div>
      <ul className="flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li key={item}>
            <Badge>{item}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}
