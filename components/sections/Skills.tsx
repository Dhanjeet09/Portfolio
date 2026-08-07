"use client";

import { useState, type KeyboardEvent } from "react";
import { skills } from "@/lib/data";
import Reveal from "@/components/layout/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const groupColors: Record<string, string> = {
  frontend: "bg-primary/10 text-primary",
  backend: "bg-emerald-500/10 text-emerald-600",
  database: "bg-amber-500/10 text-amber-600",
  devops: "bg-rose-500/10 text-rose-600",
  tools: "bg-violet-500/10 text-violet-600",
};

const techIcons: Record<string, string> = {
  "JavaScript (ES6+)": "JS",
  TypeScript: "TS",
  "React.js": "⚛",
  "Next.js": "N",
  "Tailwind CSS": "≋",
  "Framer Motion": "△",
  "HTML5 & CSS3": "◇",
  "Node.js": "N",
  "Express.js": "E",
  "RESTful APIs": "≡",
  "JWT Authentication": "🔑",
  MongoDB: "M",
  "Firebase (Firestore, Auth)": "🔥",
  Docker: "🐳",
  "Docker Compose": "🐳",
  "GitHub Actions": "⚙",
  Git: "⎇",
  Jest: "J",
  Postman: "P",
  JIRA: "✦",
  "Agile (Scrum/Kanban)": "⟲",
  "VS Code": "◇",
};

export default function Skills() {
  const categories = skills.groups.map((g) => g.name);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeGroup = skills.groups[activeIndex];

  const tabId = (i: number) => `skills-tab-${i}`;
  const panelId = (i: number) => `skills-panel-${i}`;

  // WAI-ARIA tabs: arrow keys + Home/End move between tabs.
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next: number | null = null;
    switch (event.key) {
      case "ArrowRight":
        next = (i + 1) % categories.length;
        break;
      case "ArrowLeft":
        next = (i - 1 + categories.length) % categories.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = categories.length - 1;
        break;
    }
    if (next !== null) {
      event.preventDefault();
      setActiveIndex(next);
      document.getElementById(tabId(next))?.focus();
    }
  };

  return (
    <section id="skills" className="mx-auto max-w-[75rem] px-4 py-24 md:px-10">
      <SectionHeading
        eyebrow={skills.eyebrow}
        title={skills.subheading}
        description={skills.blurb}
        className="mb-10"
      />

      {/* Tab filter */}
      <Reveal delay={80}>
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-10 flex flex-wrap gap-2 border-b border-outline-variant/40"
        >
          {categories.map((cat, i) => {
            const isActive = activeIndex === i;
            return (
              <button
                key={cat}
                id={tabId(i)}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={panelId(i)}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(i)}
                onKeyDown={(event) => onTabKeyDown(event, i)}
                className={`relative px-4 py-2.5 font-label-caps text-label-caps font-semibold tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-primary"
                    : "text-secondary hover:text-on-surface"
                }`}
              >
                {cat}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Tech grid */}
      <Reveal delay={100}>
        {activeGroup && (
          <div
            key={activeIndex}
            id={panelId(activeIndex)}
            role="tabpanel"
            aria-labelledby={tabId(activeIndex)}
            className="tab-panel-enter grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
          >
            {activeGroup.items.map((item) => (
              <div
                key={item}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-outline-variant/40 bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevation-2"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold ${
                    groupColors[activeGroup.icon] ?? "bg-primary/10 text-primary"
                  }`}
                  aria-hidden="true"
                >
                  {techIcons[item] ?? item.charAt(0)}
                </div>
                <span className="text-center font-label-caps text-label-caps text-on-surface">
                  {item}
                </span>
              </div>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}
