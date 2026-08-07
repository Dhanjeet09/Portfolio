"use client";

import { about, profile, heroCta } from "@/lib/data";
import Reveal from "@/components/layout/Reveal";
import AnimatedCounter from "@/components/layout/AnimatedCounter";
import CodeEditor from "@/components/sections/CodeEditor";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
  MailIcon,
  DownloadIcon,
} from "@/components/icons";
import dynamic from "next/dynamic";

const CharacterScene = dynamic(() => import("@/components/three/CharacterScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="h-14 w-14 animate-pulse rounded-full bg-primary/15" />
    </div>
  ),
});

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  email: MailIcon,
} as const;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto max-w-[75rem] overflow-hidden px-4 pt-20 pb-24 md:px-10 md:pt-28"
    >
      <div className="relative z-10 flex flex-col items-center gap-16 md:flex-row md:items-start md:justify-between">
        {/* Copy */}
        <Reveal className="w-full max-w-xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-outline-variant/50 bg-surface px-3.5 py-1.5 font-label-caps text-label-caps text-secondary">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            {profile.badge}
          </div>

          <h1 className="mt-6 font-headline-xl text-headline-hero font-bold leading-[1.08] tracking-tight text-on-background max-lg:text-headline-xl">
            {profile.headline.split(" ").map((word, i) => (
              <span
                key={i}
                className={
                  profile.highlightWords.includes(word)
                    ? "text-primary"
                    : undefined
                }
              >
                {word}{" "}
              </span>
            ))}
          </h1>

          <p className="mt-5 max-w-lg font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="btn-shine inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3.5 min-h-[48px] font-label-caps text-label-caps font-semibold text-on-primary shadow-sm shadow-primary/15 transition-all duration-200 hover:bg-primary-dark active:scale-[0.98]"
            >
              {heroCta.projects}
            </a>
            <a
              href={profile.resumeUrl}
              className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface px-7 py-3.5 min-h-[48px] font-label-caps text-label-caps font-semibold text-on-surface transition-all duration-200 hover:border-primary/40 hover:bg-surface-container-low active:scale-[0.98]"
            >
              <DownloadIcon className="h-4 w-4" aria-hidden="true" />
              {heroCta.resume}
            </a>
          </div>

          {/* Socials */}
          <div className="mt-10 flex items-center gap-2.5">
            <span className="mr-1 font-label-caps text-label-caps uppercase tracking-[0.14em] text-on-surface-variant/70">
              Find me on
            </span>
            {profile.socials.map((social) => {
              const Icon = socialIcons[social.icon] ?? GitHubIcon;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-outline-variant/40 text-secondary transition-colors duration-200 hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </Reveal>

        {/* Visual — code editor scene */}
        <Reveal delay={120} className="w-full max-w-md">
          <div className="relative">
            {/* Large gray circle behind the editor */}
            <div
              className="absolute -inset-8 rounded-full bg-outline-variant/25 blur-sm md:-inset-14"
              aria-hidden="true"
            />

            {/* Floating tech badges */}
            <div className="absolute -left-1 top-4 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-outline-variant/40 bg-surface shadow-elevation-2 transition-transform duration-300 hover:scale-110 md:-left-8" aria-hidden="true">
              <span className="font-mono text-sm font-bold text-on-surface">&lt;/&gt;</span>
            </div>
            <div className="absolute -right-1 top-2 z-20 flex h-14 items-center gap-1.5 rounded-xl border border-outline-variant/40 bg-surface px-3 shadow-elevation-2 transition-transform duration-300 hover:scale-110 md:-right-6" aria-hidden="true">
              <span className="text-lg font-bold text-on-surface">N</span>
              <span className="font-label-caps text-[10px] text-on-surface-variant">NEXT.js</span>
            </div>
            <div className="absolute -right-2 bottom-24 z-20 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 shadow-elevation-2 transition-transform duration-300 hover:scale-110 md:-right-8" aria-hidden="true">
              <span className="text-lg font-bold text-white">N</span>
            </div>
            <div className="absolute -left-1 bottom-32 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-outline-variant/40 bg-surface shadow-elevation-2 transition-transform duration-300 hover:scale-110 md:-left-6" aria-hidden="true">
              <span className="text-lg font-bold text-[#61dafb]">⚛</span>
            </div>
            <div className="absolute left-1/2 -top-3 z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-xl border border-outline-variant/40 bg-surface shadow-elevation-2 transition-transform duration-300 hover:scale-110" aria-hidden="true">
              <span className="text-sm font-bold text-primary">◇</span>
            </div>

            {/* Code editor window — animated typing */}
            <CodeEditor />

            {/* Three.js background — character scene (falls back to a subtle mesh) */}
            <div className="absolute inset-0 z-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
              <CharacterScene />
            </div>
          </div>
        </Reveal>
      </div>

      {/* Stats row below hero */}
      <Reveal delay={200}>
        <dl className="mt-20 grid grid-cols-3 gap-6 border-t border-outline-variant/40 pt-8">
          {about.stats.slice(0, 3).map((stat) => (
            <div key={stat.label} className="text-center">
              <dd className="font-headline-md text-headline-md font-bold text-on-surface">
                <AnimatedCounter value={stat.value} />
              </dd>
              <dt className="mt-1.5 font-label-caps text-label-caps text-on-surface-variant">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
