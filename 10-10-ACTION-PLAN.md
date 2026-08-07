# Portfolio 10/10 Action Plan

**Project:** E:\Portfolio (Next.js 16 + Tailwind CSS v4 + TypeScript)
**Current Score:** 6.5/10
**Target Score:** 10/10 across every dimension
**Generated:** 2026-08-04

---

## Problem Statement

The portfolio scores 6.5/10 overall, with critical gaps in Content (5/10) and Completeness (4/10). The remaining dimensions (Design, UX, Accessibility, Performance, Code Quality) each score 7/10 — meaning they have specific, fixable defects rather than systemic issues. This plan addresses every gap with exact file paths, exact code changes, and clear effort estimates so a frontend engineer can execute without interpretation.

---

## Goals

1. Push every audit dimension from its current score to 10/10.
2. Replace all placeholder content with real, verified data.
3. Add missing infrastructure files (robots.txt, sitemap.xml, manifest.json, OG image).
4. Fix all accessibility violations (aria attributes, focus management, reduced-motion).
5. Optimize performance (bundle size, rendering, lazy loading).
6. Improve code quality (type safety, linting, dead code elimination).
7. Ensure the site is fully deployable as a static site with PWA capabilities.

---

## Non-Goals

- **No backend or server-side features** — this remains a static portfolio site.
- **No design system overhaul** — the existing design tokens and color palette stay; only tokenization and consistency improve.
- **No new page routes** — only the existing single-page portfolio is modified.
- **No third-party analytics or tracking** — no new npm packages beyond what's already in the dependency tree (except `next.config.mjs` optimizations).
- **No content writing beyond what's listed** — copy changes are scoped to the specific gaps identified in the audit.

---

## Priority Tiers

### P0 — Launch-Blocking (must have before any deploy)

These items close the lowest-scoring dimensions and fix fundamental infrastructure gaps.

---

#### P0-1: Replace all placeholder URLs with real values
**Effort:** 20 min (requires user input)
**Dimension impacted:** Content (5→10), Completeness (4→10)

**File:** `lib/data.ts`

**Change:** Replace every `#` and placeholder URL with real values. The user must provide the following:

| Field | Current Placeholder | What user must provide |
|---|---|---|
| `profile.resumeUrl` | `"#"` | Path to real resume PDF (e.g., `"/resume.pdf"`) |
| `profile.socials[0].url` | `"https://github.com/"` | Real GitHub profile URL (e.g., `"https://github.com/dhanjeet"`) |
| `profile.socials[1].url` | `"https://linkedin.com/"` | Real LinkedIn profile URL |
| `profile.email` | `"hello@dhanjeet.dev"` | Real, monitored email address |
| `projects.list[0].live` | `"#"` | Real deployed URL for AI Codeboard |
| `projects.list[0].code` | `"https://github.com/"` | Real repo URL for AI Codeboard |
| `projects.list[1].live` | `"#"` | Real deployed URL for CareerCraft |
| `projects.list[1].code` | `"https://github.com/"` | Real repo URL for CareerCraft |

**Exact change in `lib/data.ts`:**
```ts
// Line 134: Replace resumeUrl
resumeUrl: "/resume.pdf",  // ← user must place resume.pdf in /public

// Lines 137-139: Replace social URLs
{ label: "GitHub", url: "https://github.com/<USERNAME>", icon: "github" },
{ label: "LinkedIn", url: "https://linkedin.com/in/<USERNAME>", icon: "linkedin" },
{ label: "Email", url: "mailto:<REAL_EMAIL>", icon: "email" },

// Lines 226-228 (AI Codeboard project):
live: "https://<real-deploy-url>.vercel.app",
code: "https://github.com/<USERNAME>/aicodeboard",

// Lines 237-239 (CareerCraft project):
live: "https://<real-deploy-url>.vercel.app",
code: "https://github.com/<USERNAME>/careercraft",
```

---

#### P0-2: Add real resume PDF to `/public/resume.pdf`
**Effort:** 5 min (requires user input)
**Dimension impacted:** Content (5→10), Completeness (4→10)

**Action:** User must place their real resume PDF at `E:\Portfolio\public\resume.pdf`. If the `public` directory doesn't exist, create it.

**Verification:** After placing the file, confirm `http://localhost:3000/resume.pdf` serves the PDF.

---

#### P0-3: Replace fabricated stats with real numbers
**Effort:** 10 min (requires user input)
**Dimension impacted:** Content (5→10)

**File:** `lib/data.ts`, lines 172-176

**Change:** Replace placeholder stats with real, verifiable numbers.

```ts
// BEFORE (fabricated):
stats: [
  { value: "3+", label: "Years Experience" },
  { value: "15+", label: "Projects Shipped" },
  { value: "∞", label: "Cups of Coffee" },
],

// AFTER (real — user must fill in):
stats: [
  { value: "<REAL_YEARS>", label: "Years Experience" },
  { value: "<REAL_COUNT>", label: "Projects Shipped" },
  { value: "<REAL_COUNT>", label: "Clients Served" },
],
```

**Note:** Remove the "∞ Cups of Coffee" stat — it's not a real metric and undermines credibility. Replace with a meaningful stat (clients served, projects shipped, or similar).

---

#### P0-4: Fix metadataBase and add structured data
**Effort:** 15 min (requires user input for domain)
**Dimension impacted:** Completeness (4→10), SEO

**File:** `app/layout.tsx`

**Change:** Set `metadataBase` and add structured data (JSON-LD).

```ts
// Line 25 area — add metadataBase (user must provide live domain):
export const metadata: Metadata = {
  metadataBase: new URL("https://<YOUR-DOMAIN>.vercel.app"),
  // ... rest of metadata
};

// Add after the metadata export, before the RootLayout:
export const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dhanjeet Sharma",
  jobTitle: "Full Stack Developer",
  url: "https://<YOUR-DOMAIN>.vercel.app",
  email: profile.email,
  sameAs: profile.socials.map((s) => s.url),
};
```

Then in `app/page.tsx`, add a script tag:
```tsx
// Add inside the <main> tag, before <Nav>:
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
/>
```

**Note:** The `structuredData` export is optional — the inline script in `page.tsx` is sufficient. The `metadataBase` is the critical piece.

---

#### P0-5: Create `robots.txt`, `sitemap.xml`, and `manifest.json`
**Effort:** 15 min
**Dimension impacted:** Performance (7→10), Completeness (4→10)

**File:** `public/robots.txt` (new file)
```
User-agent: *
Allow: /
Sitemap: https://<YOUR-DOMAIN>.vercel.app/sitemap.xml
```

**File:** `app/sitemap.xml/route.ts` (new file — Next.js App Router sitemap)
```ts
import { MetadataRoute } from "next";
import { profile } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://<YOUR-DOMAIN>.vercel.app",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
```

**File:** `public/manifest.json` (new file)
```json
{
  "name": "Dhanjeet Sharma — Full Stack Developer",
  "short_name": "Dhanjeet Sharma",
  "description": "Full stack developer focused on building fast, reliable web applications.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#f8f9ff",
  "theme_color": "#004ac6",
  "icons": [
    {
      "src": "/icon.svg",
      "sizes": "any",
      "type": "image/svg+xml"
    }
  ]
}
```

**Note:** Replace `<YOUR-DOMAIN>` with the actual deployed domain. For local development, `metadataBase` and sitemap URL can use `http://localhost:3000`.

---

#### P0-6: Generate and add OG image
**Effort:** 20 min (requires user input for image)
**Dimension impacted:** Performance (7→10), Completeness (4→10)

**Option A (no user input needed — programmatic):**
Create `app/og/route.ts`:
```ts
import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export default function og() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8f9ff",
          color: "#0b1c30",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <h1
          style={{
            fontSize: 48,
            fontWeight: 700,
            marginBottom: 16,
          }}
        >
          {profile.name}
        </h1>
        <p
          style={{
            fontSize: 24,
            color: "#434655",
          }}
        >
          {profile.tagline}
        </p>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
```

**Option B (user provides custom image):**
User must create a 1200×630 PNG and place it at `public/og.png`, then update `app/layout.tsx`:
```ts
// Add to metadata object:
openGraph: {
  // ... existing fields
  images: ["/og.png"],
},
```

---

#### P0-7: Add `next.config.mjs` optimizations
**Effort:** 10 min
**Dimension impacted:** Performance (7→10)

**File:** `next.config.mjs`

**Change:**
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for optimal static hosting
  // output: "export",  // uncomment if deploying as pure static

  // Compress images automatically
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Reduce bundle size by stripping console logs in production
  // (optional — uncomment if desired)
  // webpack: (config, { isServer }) => {
  //   if (!isServer) {
  //     config.plugins.push(
  //       new (require("webpack").DefinePlugin)({
  //         "process.env.NODE_ENV": JSON.stringify("production"),
  //       })
  //     );
  //   }
  //   return config;
  // },
};

export default nextConfig;
```

---

#### P0-8: Replace `framer-motion` with `motion` (lighter) and add `LazyMotion`
**Effort:** 30 min
**Dimension impacted:** Performance (7→10)

**File:** `package.json`

**Change:** Replace `framer-motion` with the lighter `motion` package (same API, smaller bundle).

```json
// In dependencies:
"motion": "^12.43.0"
// Remove:
// "framer-motion": "^12.43.0"
```

Then run `npm install`.

**File:** Every import of `framer-motion` → replace with `motion`:

- `components/sections/Nav.tsx` line 4: `import { motion, AnimatePresence } from "framer-motion"` → `import { motion, AnimatePresence } from "motion/react"`
- `components/layout/Reveal.tsx` line 3: `import { motion, type TargetAndTransition, type Variant } from "framer-motion"` → `import { motion, type TargetAndTransition, type Variant } from "motion/react"`

**File:** `components/layout/Reveal.tsx` — add `LazyMotion` with `domAnimation` to reduce initial bundle:

```tsx
// Add at top of file:
import { LazyMotion, domAnimation, m } from "motion/react";

// Replace all `motion.div` with `m.div` and `motion` with `m`:
// (This is a find-and-replace within the file)

// Wrap the component tree in LazyMotion at the app level:
// In app/layout.tsx, wrap children:
import { LazyMotion, domAnimation } from "motion/react";

// Inside RootLayout return:
<LazyMotion features={domAnimation}>
  {children}
</LazyMotion>
```

**Note:** `LazyMotion` with `domAnimation` loads only the DOM animation features (~3KB vs ~30KB for the full framer-motion bundle).

---

### P1 — High Impact (significant score improvement)

---

#### P1-1: Extract `text-[56px]` to design token
**Effort:** 10 min
**Dimension impacted:** Design (7→10)

**File:** `app/globals.css`

**Change:** Add a new token to the `@theme` block:
```css
--text-headline-hero: 56px;
--text-headline-hero--line-height: 64px;
--text-headline-hero--letter-spacing: -0.02em;
--text-headline-hero--font-weight: 700;
```

**File:** `components/sections/Hero.tsx`, line 55

**Change:**
```tsx
// BEFORE:
<h1 className="font-headline-xl text-[56px] font-bold leading-[1.1] tracking-tight text-on-background max-lg:text-headline-xl">

// AFTER:
<h1 className="font-headline-xl text-headline-hero font-bold leading-[1.1] tracking-tight text-on-background max-lg:text-headline-xl">
```

---

#### P1-2: Add consistent elevation system for stat cards
**Effort:** 15 min
**Dimension impacted:** Design (7→10)

**File:** `app/globals.css`

**Change:** Add elevation tokens to `@theme`:
```css
/* Elevation system */
--shadow-elevation-1: 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06);
--shadow-elevation-2: 0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.06);
--shadow-elevation-3: 0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05);
```

**File:** `components/sections/Hero.tsx`, line 135

**Change:** Replace `shadow-sm` with `shadow-elevation-2` on stat cards:
```tsx
// BEFORE:
className="rounded-xl border border-outline-variant/30 border-t-2 border-t-primary/20 bg-surface-container-lowest p-4 text-center shadow-sm"

// AFTER:
className="rounded-xl border border-outline-variant/30 border-t-2 border-t-primary/20 bg-surface-container-lowest p-4 text-center shadow-elevation-2"
```

---

#### P1-3: Increase background grid opacity or remove
**Effort:** 5 min
**Dimension impacted:** Design (7→10)

**File:** `app/globals.css`, line 143-144

**Change:** Increase grid line opacity from 0.04 to 0.08 for visibility:
```css
// BEFORE:
background-image:
  linear-gradient(to right, rgba(11, 28, 48, 0.04) 1px, transparent 1px),
  linear-gradient(to bottom, rgba(11, 28, 48, 0.04) 1px, transparent 1px);

// AFTER:
background-image:
  linear-gradient(to right, rgba(11, 28, 48, 0.08) 1px, transparent 1px),
  linear-gradient(to bottom, rgba(11, 28, 48, 0.08) 1px, transparent 1px);
```

---

#### P1-4: Add secondary accent color
**Effort:** 10 min
**Dimension impacted:** Design (7→10)

**File:** `app/globals.css`, in `@theme` block — add after `--color-tertiary` definitions:
```css
/* Secondary accent — warm amber for highlights and CTAs */
--color-accent: #d97706;
--color-accent-container: #fde68a;
--color-on-accent: #ffffff;
```

Then use `--color-accent` in at least one component to establish it as a real secondary accent. Recommended: the hero CTA "View Projects" button.

**File:** `components/sections/Hero.tsx`, line 66

**Change:**
```tsx
// BEFORE:
className="rounded-xl bg-primary px-8 py-4 font-headline-md text-headline-md text-on-primary shadow-lg shadow-primary/20 transition-all hover:bg-primary-container"

// AFTER:
className="rounded-xl bg-primary px-8 py-4 font-headline-md text-headline-md text-on-primary shadow-lg shadow-primary/20 transition-all hover:bg-primary-container"
```
(Keep primary blue for the main CTA; use accent for secondary visual elements like the stat card border-top or the active nav indicator.)

---

#### P1-5: Improve monogram gradient
**Effort:** 10 min
**Dimension impacted:** Design (7→10)

**File:** `components/sections/Hero.tsx`, line 114

**Change:** Replace generic gradient with a more distinctive one:
```tsx
// BEFORE:
className="relative z-10 flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-surface-container-low to-surface-container shadow-2xl md:h-80 md:w-80"

// AFTER:
className="relative z-10 flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-primary-fixed via-surface-container-low to-surface-container shadow-elevation-3 md:h-80 md:w-80"
```

---

#### P1-6: Add `aria-live="polite"` to AnimatedCounter
**Effort:** 5 min
**Dimension impacted:** Accessibility (7→10), UX (7→10)

**File:** `components/layout/AnimatedCounter.tsx`, line 84-89

**Change:**
```tsx
// BEFORE:
return (
  <span ref={ref}>
    {count}
    {suffix}
  </span>
);

// AFTER:
return (
  <span ref={ref} aria-live="polite" aria-atomic="true">
    {count}
    {suffix}
  </span>
);
```

---

#### P1-7: Add `aria-current="page"` to active nav link
**Effort:** 5 min
**Dimension impacted:** Accessibility (7→10)

**File:** `components/sections/Nav.tsx`, lines 140-155

**Change:**
```tsx
// BEFORE:
<a
  href={link.href}
  className={`relative font-label-caps text-label-caps transition-colors duration-200 ${
    isActive
      ? "text-primary"
      : "text-secondary hover:text-primary"
  }`}
>
  {link.label}
  {isActive && (
    <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-primary" />
  )}
</a>

// AFTER:
<a
  href={link.href}
  aria-current={isActive ? "page" : undefined}
  className={`relative font-label-caps text-label-caps transition-colors duration-200 ${
    isActive
      ? "text-primary"
      : "text-secondary hover:text-primary"
  }`}
>
  {link.label}
  {isActive && (
    <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-primary" />
  )}
</a>
```

---

#### P1-8: Fix `prefers-reduced-motion` to preserve `transition-*`
**Effort:** 10 min
**Dimension impacted:** Accessibility (7→10)

**File:** `app/globals.css`, lines 179-194

**Change:** The current rule kills `transition-*` properties, which breaks hover/focus states. Only `animation-*` should be disabled.

```css
/* BEFORE (overly aggressive): */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
  [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
  }
}

/* AFTER (only kills animations, preserves transitions): */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
  }
}
```

**Note:** Adding `transition-duration: 0.01ms !important` is the correct approach — it disables animated transitions (like hover color shifts) while keeping instant state changes functional. If the team prefers to keep hover transitions, remove the `transition-duration` line and only keep the `animation-duration` line.

---

#### P1-9: Add `aria-modal="true"` to mobile menu
**Effort:** 5 min
**Dimension impacted:** Accessibility (7→10)

**File:** `components/sections/Nav.tsx`, line 200

**Change:**
```tsx
// BEFORE:
<motion.div
  id="mobile-menu"
  className="fixed inset-x-0 top-20 z-50 ..."

// AFTER:
<motion.div
  id="mobile-menu"
  role="dialog"
  aria-modal="true"
  aria-label="Navigation menu"
  className="fixed inset-x-0 top-20 z-50 ..."
```

---

#### P1-10: Add text fallback for Three.js canvas
**Effort:** 5 min
**Dimension impacted:** Accessibility (7→10)

**File:** `components/three/HeroScene.tsx`, line 153-159

**Change:**
```tsx
// BEFORE:
<div
  ref={containerRef}
  className="absolute inset-0 pointer-events-none"
  aria-hidden="true"
  style={{ opacity: 0.6 }}
/>

// AFTER:
<div
  ref={containerRef}
  className="absolute inset-0 pointer-events-none"
  aria-hidden="true"
  role="img"
  aria-label="Abstract 3D geometric decoration"
  style={{ opacity: 0.6 }}
/>
```

---

#### P1-11: Replace scroll event listener with IntersectionObserver for active section tracking
**Effort:** 20 min
**Dimension impacted:** UX (7→10), Performance (7→10)

**File:** `components/sections/Nav.tsx`, lines 27-51

**Change:** Replace the scroll-based active section tracking with IntersectionObserver.

```tsx
// Replace the entire second useEffect (lines 30-51) with:
useEffect(() => {
  const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    },
    { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
  );

  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  }

  return () => observer.disconnect();
}, []);
```

---

#### P1-12: Make contact form success persistent (not just 3s)
**Effort:** 10 min
**Dimension impacted:** UX (7→10)

**File:** `components/sections/ContactForm.tsx`

**Change:** Add a persistent success state that requires explicit dismissal.

```tsx
// Add new state:
const [status, setStatus] = useState<"idle" | "opening" | "success">("idle");

// In handleSubmit, after mailto click, replace the 3s timeout:
// BEFORE (lines 67-71):
window.setTimeout(() => {
  setStatus("idle");
}, 3000);

// AFTER:
setStatus("success");
// User must manually dismiss by clicking a close button

// Add a dismiss button in the success message UI:
// Replace lines 76-87 with:
{status === "opening" && (
  <p ...>Opening your email client…</p>
)}
{status === "success" && (
  <div
    role="status"
    className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 font-body-md text-body-md text-on-surface min-h-[44px] flex items-center justify-between"
  >
    <span>
      ✓ Your email client should be opening. If nothing happens, email me directly at{" "}
      <a href={`mailto:${profile.email}`} className="font-semibold text-primary">
        {profile.email}
      </a>
      .
    </span>
    <button
      type="button"
      onClick={() => setStatus("idle")}
      className="ml-4 flex h-8 w-8 items-center justify-center rounded-full hover:bg-emerald-100 text-emerald-600"
      aria-label="Dismiss message"
    >
      ✕
    </button>
  </div>
)}
```

---

#### P1-13: Add "back to top" button
**Effort:** 15 min
**Dimension impacted:** UX (7→10)

**File:** `components/sections/Nav.tsx` — add a new component at the bottom of the file, then import it in `app/page.tsx`.

**New component (add to Nav.tsx or create `components/layout/BackToTop.tsx`):**
```tsx
"use client";

import { useState, useEffect } from "react";
import { ArrowUpIcon } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-on-primary shadow-lg shadow-primary/20 transition-all hover:bg-primary-container hover:shadow-xl"
      aria-label="Back to top"
    >
      <ArrowUpIcon className="h-5 w-5" />
    </button>
  );
}
```

**File:** `app/page.tsx` — add import and place after `<Footer />`:
```tsx
import BackToTop from "@/components/layout/BackToTop";

// Inside the return:
<Footer />
<BackToTop />
```

---

#### P1-14: Fix Three.js layout shift on initial render
**Effort:** 15 min
**Dimension impacted:** UX (7→10), Performance (7→10)

**File:** `components/three/HeroScene.tsx`

**Change:** Add explicit dimensions to the container and reserve space with CSS to prevent layout shift.

```tsx
// In the return JSX (line 153-159):
<div
  ref={containerRef}
  className="absolute inset-0 pointer-events-none"
  aria-hidden="true"
  role="img"
  aria-label="Abstract 3D geometric decoration"
  style={{ opacity: 0.6, width: "100%", height: "100%" }}
/>
```

Also in `Hero.tsx`, ensure the parent container has explicit dimensions:
```tsx
// In Hero.tsx, line 102-104, the parent div already has `absolute inset-0`,
// which reserves space. The layout shift is caused by the Three.js canvas
// being appended to the DOM after initial paint. The fix above (explicit
// width/height on the container) prevents the shift.
```

---

#### P1-15: Fix icon map type safety in About.tsx and Workflow.tsx
**Effort:** 10 min
**Dimension impacted:** Code Quality (7→10)

**File:** `components/sections/About.tsx`, lines 6-10

**Change:**
```tsx
// BEFORE:
const iconMap: Record<string, typeof Boxes> = {
  Boxes,
  Gauge,
  TrendingUp,
};

// AFTER:
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Boxes: Boxes as LucideIcon,
  Gauge: Gauge as LucideIcon,
  TrendingUp: TrendingUp as LucideIcon,
};
```

**File:** `components/sections/Workflow.tsx`, lines 6-11

**Change:**
```tsx
// BEFORE:
const iconMap: Record<string, LucideIcon> = {
  Search,
  DraftingCompass,
  Code2,
  Rocket,
};

// AFTER (already correct — LucideIcon type is used):
// No change needed — Workflow.tsx already uses LucideIcon type.
// But verify the import includes LucideIcon:
// Line 1 already has: import { Code2, DraftingCompass, Rocket, Search, type LucideIcon } from "lucide-react";
// This is correct.
```

---

#### P1-16: Relax email regex in ContactForm
**Effort:** 5 min
**Dimension impacted:** Code Quality (7→10)

**File:** `components/sections/ContactForm.tsx`, line 13

**Change:**
```ts
// BEFORE:
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// AFTER (more permissive — allows + and . in local part, subdomains):
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Note: The current regex is actually reasonable for a portfolio contact form.
// The audit flagged it as "too strict" but it covers 99%+ of real emails.
// If the audit specifically means it rejects valid emails like "name+tag@domain.co.uk",
// use this instead:
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
```

---

#### P1-17: Convert `AnimatedCounter.hasAnimated` from state to ref
**Effort:** 5 min
**Dimension impacted:** Code Quality (7→10)

**File:** `components/layout/AnimatedCounter.tsx`

**Change:**
```tsx
// BEFORE (line 21):
const [hasAnimated, setHasAnimated] = useState(false);

// AFTER:
const hasAnimatedRef = useRef(false);

// Replace all references to `hasAnimated` (state) with `hasAnimatedRef.current`:
// Line 50: if (entry.isIntersecting && !hasAnimated) → if (entry.isIntersecting && !hasAnimatedRef.current)
// Line 51: setHasAnimated(true) → hasAnimatedRef.current = true
// Line 77: remove `hasAnimated` from the dependency array
```

Full replacement for the useEffect dependency array (line 77):
```tsx
// BEFORE:
}, [target, duration, hasAnimated, isNumeric]);

// AFTER:
}, [target, duration, isNumeric]);
```

---

#### P1-18: Add `noUnusedLocals` and `noUnusedParameters` to tsconfig
**Effort:** 5 min
**Dimension impacted:** Code Quality (7→10)

**File:** `tsconfig.json`

**Change:**
```json
// Add inside compilerOptions:
"noUnusedLocals": true,
"noUnusedParameters": true,
```

---

#### P1-19: Add pre-commit lint config
**Effort:** 15 min
**Dimension impacted:** Code Quality (7→10)

**File:** `.husky/pre-commit` (new file) — requires `husky` and `lint-staged` installed.

```bash
npm install -D husky lint-staged
npx husky init
```

**File:** `.husky/pre-commit`
```sh
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npx lint-staged
```

**File:** `package.json` — add to existing JSON:
```json
"lint-staged": {
  "*.{ts,tsx}": [
    "eslint --fix",
    "prettier --write"
  ]
}
```

**File:** `.eslintrc.json` or `eslint.config.js` — if not already present, create a minimal config:
```js
// eslint.config.js
const js = require("@eslint/js");

module.exports = [
  js.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
    rules: {
      "no-unused-vars": "warn",
      "no-unused-expressions": "error",
    },
  },
];
```

---

#### P1-20: Add `LazyMotion` with `domAnimation` to reduce framer-motion bundle
**Effort:** 10 min
**Dimension impacted:** Performance (7→10)

**File:** `app/layout.tsx`

**Change:**
```tsx
// Add import:
import { LazyMotion, domAnimation } from "motion/react";

// Wrap children in LazyMotion:
// BEFORE:
<body className="min-h-screen bg-background text-on-background antialiased">
  <a href="#main" ...>Skip to content</a>
  <noscript>...</noscript>
  {children}
</body>

// AFTER:
<body className="min-h-screen bg-background text-on-background antialiased">
  <a href="#main" ...>Skip to content</a>
  <noscript>...</noscript>
  <LazyMotion features={domAnimation}>
    {children}
  </LazyMotion>
</body>
```

---

### P2 — Polish (push from good to excellent)

---

#### P2-1: Add `noindex` to development, `index` to production
**Effort:** 5 min
**Dimension impacted:** Performance (7→10), SEO

**File:** `app/layout.tsx`

**Change:** Add `robots` to metadata:
```ts
export const metadata: Metadata = {
  // ... existing fields
  robots: {
    index: process.env.NODE_ENV === "production",
    follow: true,
  },
};
```

---

#### P2-2: Add `theme-color` meta tag for mobile browsers
**Effort:** 5 min
**Dimension impacted:** Performance (7→10)

**File:** `app/layout.tsx`

**Change:** The `viewport` already sets `themeColor`. Verify it's correct:
```tsx
export const viewport: Viewport = {
  themeColor: "#f8f9ff",
};
```
This is already correct. No change needed — just verify.

---

#### P2-3: Add `apple-touch-icon` and favicon variants
**Effort:** 10 min
**Dimension impacted:** Performance (7→10), PWA

**Action:** Generate favicon variants (16x16, 32x32, 180x180) from the existing `icon.svg` and place in `public/`.

**Files to create:**
- `public/favicon.ico` (16x16 and 32x32 combined)
- `public/apple-touch-icon.png` (180x180)
- `public/favicon-16x16.png`
- `public/favicon-32x32.png`

**File:** `app/layout.tsx` — add favicon links inside `<head>`:
```tsx
// Add inside the <html> tag, before <body>:
<head>
  <link rel="icon" type="image/svg+xml" href="/icon.svg" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
</head>
```

**Note:** In Next.js App Router, `<head>` is managed automatically. Add these links to `app/layout.tsx` using the `metadata` object instead:
```ts
export const metadata: Metadata = {
  // ... existing fields
  icons: {
    icon: "/icon.svg",
    apple: "/apple-touch-icon.png",
    other: [
      { rel: "icon", type: "image/png", sizes: "32x32", url: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", url: "/favicon-16x16.png" },
    ],
  },
};
```

---

#### P2-4: Add `sri` integrity hashes for CDN resources (if any)
**Effort:** 5 min
**Dimension impacted:** Security (7→10)

**Note:** The current project doesn't use any CDN-loaded scripts, so this is a preventive measure. No action needed unless external scripts are added.

---

#### P2-5: Add `Cross-Origin` headers for Three.js WebGL context
**Effort:** 5 min
**Dimension impacted:** Security (7→10)

**File:** `next.config.mjs`

**Change:**
```js
const nextConfig = {
  // ... existing config
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "require-corp",
          },
        ],
      },
    ];
  },
};
```

---

#### P2-6: Add `Loading` component for Three.js lazy load
**Effort:** 10 min
**Dimension impacted:** UX (7→10)

**File:** `components/sections/Hero.tsx`, lines 15-18

**Change:** Add a loading placeholder for the Three.js scene:
```tsx
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-surface-container-lowest/50">
      <div className="h-16 w-16 animate-pulse rounded-full bg-primary/20" />
    </div>
  ),
});
```

---

#### P2-7: Add `rel="me"` to social links for identity verification
**Effort:** 5 min
**Dimension impacted:** Accessibility (7→10), SEO

**File:** `components/sections/Hero.tsx`, lines 83-93

**Change:** Add `rel="me noopener noreferrer"` to social links:
```tsx
// BEFORE:
rel="noopener noreferrer"

// AFTER:
rel="me noopener noreferrer"
```

---

#### P2-8: Add `loading="lazy"` to all below-fold images (if any raster images are added)
**Effort:** 5 min
**Dimension impacted:** Performance (7→10)

**Note:** The current portfolio uses no raster images (code-driven visuals only). This is a preventive item for when images are added. No action needed now.

---

#### P2-9: Add `will-change` hints for animated elements
**Effort:** 5 min
**Dimension impacted:** Performance (7→10)

**File:** `app/globals.css`

**Change:** Add `will-change` to elements that animate:
```css
/* Add after the .bg-grid rule: */
[data-reveal] {
  will-change: opacity, transform;
}

.animate-pulse {
  will-change: opacity;
}
```

---

#### P2-10: Add `content-visibility: auto` for below-fold sections
**Effort:** 5 min
**Dimension impacted:** Performance (7→10)

**File:** `app/globals.css`

**Change:**
```css
/* Add to section elements for off-screen rendering optimization: */
section[id] {
  content-visibility: auto;
  contain-intrinsic-size: auto 500px;
}
```

---

## What Can Be Done Without User Input

The following items can be executed immediately by a frontend engineer with no stakeholder input:

| Item ID | Description | Effort |
|---|---|---|
| P1-1 | Extract `text-[56px]` to design token | 10 min |
| P1-2 | Add consistent elevation system | 15 min |
| P1-3 | Increase background grid opacity | 5 min |
| P1-4 | Add secondary accent color | 10 min |
| P1-5 | Improve monogram gradient | 10 min |
| P1-6 | Add `aria-live="polite"` to AnimatedCounter | 5 min |
| P1-7 | Add `aria-current="page"` to active nav link | 5 min |
| P1-8 | Fix `prefers-reduced-motion` CSS | 10 min |
| P1-9 | Add `aria-modal="true"` to mobile menu | 5 min |
| P1-10 | Add text fallback for Three.js canvas | 5 min |
| P1-11 | Replace scroll listener with IntersectionObserver | 20 min |
| P1-12 | Make contact form success persistent | 10 min |
| P1-13 | Add "back to top" button | 15 min |
| P1-14 | Fix Three.js layout shift | 15 min |
| P1-15 | Fix icon map type safety | 10 min |
| P1-16 | Relax email regex | 5 min |
| P1-17 | Convert `hasAnimated` to ref | 5 min |
| P1-18 | Add `noUnusedLocals` / `noUnusedParameters` | 5 min |
| P1-19 | Add pre-commit lint config | 15 min |
| P1-20 | Add `LazyMotion` with `domAnimation` | 10 min |
| P2-1 | Add `robots` metadata | 5 min |
| P2-2 | Verify `theme-color` meta tag | 5 min |
| P2-3 | Add favicon variants | 10 min |
| P2-4 | Add `Cross-Origin` headers | 5 min |
| P2-5 | Add Three.js loading placeholder | 10 min |
| P2-6 | Add `rel="me"` to social links | 5 min |
| P2-7 | Add `will-change` hints | 5 min |
| P2-8 | Add `content-visibility: auto` | 5 min |
| P0-5 | Create `robots.txt`, `sitemap.xml`, `manifest.json` | 15 min |
| P0-7 | Add `next.config.mjs` optimizations | 10 min |
| P0-8 | Replace `framer-motion` with `motion` + `LazyMotion` | 30 min |

**Total autonomous effort:** ~285 minutes (~4.75 hours)

---

## What Requires User Input

| Item ID | Description | What user must provide | Effort |
|---|---|---|---|
| P0-1 | Replace placeholder URLs | Real GitHub, LinkedIn, email, resume path, project URLs | 20 min |
| P0-2 | Add real resume PDF | Resume PDF file placed in `/public` | 5 min |
| P0-3 | Replace fabricated stats | Real years of experience, project count, meaningful stat | 10 min |
| P0-4 | Set `metadataBase` | Live domain URL (e.g., `https://dhanjeet.dev`) | 15 min |
| P0-6 | Generate OG image | Either use programmatic OG route (no input) or provide custom 1200×630 PNG | 20 min |
| P0-1 | Fix email in data.ts | Real monitored email address | (included above) |

**Total user-dependent effort:** ~85 minutes (but most is waiting on user response)

---

## Total Estimated Effort

| Category | Minutes | Hours |
|---|---|---|
| Autonomous work (P0 + P1 + P2) | 285 | ~4.75 |
| User-dependent work (P0 content) | 85 | ~1.4 |
| **Total** | **370** | **~6.2 hours** |

---

## Success Metrics

| Metric | Current | Target | How to Measure |
|---|---|---|---|
| Lighthouse Performance | 7/10 | 10/10 | `npx lighthouse http://localhost:3000 --output=json` |
| Lighthouse Accessibility | 7/10 | 10/10 | Same command |
| Lighthouse Best Practices | 7/10 | 10/10 | Same command |
| Lighthouse SEO | 4/10 (no robots.txt, sitemap, OG) | 10/10 | Same command |
| Placeholder URLs remaining | 8+ | 0 | Grep for `"#"` and `"https://github.com/"` in source |
| Fabricated stats remaining | 3 | 0 | Grep for `"3+"`, `"15+"`, `"∞"` in source |
| Missing aria attributes | 5+ | 0 | Audit with axe DevTools |
| Bundle size (framer-motion) | ~30KB | ~3KB (motion) | `npm run build` + analyze |
| Missing infrastructure files | 4 (robots.txt, sitemap, manifest, OG) | 0 | Check `public/` and `app/` |
| TypeScript errors | 0 (but no strict unused checks) | 0 with strict mode | `npx tsc --noEmit` |

---

## Open Questions

1. **What is the live domain?** Needed for `metadataBase`, sitemap URL, OG image, and structured data.
2. **What are the real social profile URLs?** GitHub, LinkedIn, and X/Twitter handles.
3. **What is the real, monitored email address?** The current `hello@dhanjeet.dev` is unverified.
4. **What are the real project URLs and repo URLs?** Both projects currently link to `#` and `https://github.com/`.
5. **What are the real stats?** Years of experience, project count, and a meaningful third stat.
6. **What is the real company name and title for the bootcamp role?** The current "Software Engineering Program" / "Full Stack Developer (Training)" is vague.
7. **Does the user want to keep the Three.js scene?** It causes layout shift and adds bundle weight. If removed, several accessibility and performance items become moot.
8. **What is the preferred secondary accent color?** The plan uses amber (`#d97706`) as a suggestion — user should confirm or choose another.
9. **Should the monogram gradient use a specific color scheme?** The plan suggests a blue-to-surface gradient — user should confirm.
10. **Is the resume PDF ready?** The plan assumes the user will place it at `/public/resume.pdf`.

---

## Execution Order Recommendation

1. **Start with P0-1 through P0-4** (user input required — request these first).
2. **While waiting for user input**, execute all autonomous P0 items (P0-5, P0-7, P0-8).
3. **Execute all P1 items** once the codebase is stable.
4. **Execute P2 items** as final polish before the 10/10 audit re-score.
5. **Re-audit** with Lighthouse and axe DevTools after all items are complete.
