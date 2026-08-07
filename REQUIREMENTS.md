# Requirements Spec: "Modern 10/10" Portfolio Polish

**Product Manager:** requirements-pm  
**Date:** 2026-08-04  
**Status:** DRAFT — pending stakeholder review on content inputs

---

## Problem Statement

The portfolio is structurally complete and builds clean, but reads like a template with a real name on it. The content is placeholder/fabricated, the interactions are minimal (scroll-reveal only), and the design language — while correct — lacks the micro-interactions, typographic craft, and motion depth that distinguish a senior engineer's portfolio from a bootcamp project. The user wants it to feel like a site they'd be proud to share with a hiring manager in 2026.

---

## Non-Goals (What This Spec Deliberately Does NOT Cover)

1. **No new dependencies.** Use what's installed: framer-motion, Tailwind v4, lucide-react, clsx/tailwind-merge. No GSAP, no Three.js, no new animation libs.
2. **No raster images.** Everything stays code-driven (gradients, grids, monograms, lucide icons).
3. **No backend/API work.** Static portfolio only. The mailto form stays mailto.
4. **No new sections.** The section order (Nav → Hero → About → Experience → Projects → Skills → Workflow → Contact → Footer) is locked.
5. **No CMS or dynamic data.** data.ts remains the single source of truth.
6. **No dark mode.** The M3 light theme is the design language. Period.
7. **No i18n.** English only.
8. **No analytics or tracking.** Not in scope.
9. **No SEO meta tags, OG images, or structured data.** Out of scope for this pass (but flagged as open question).
10. **No responsive breakpoint additions.** The existing md: breakpoints are sufficient.

---

## A. Content Requirements (lib/data.ts)

### A1. `profile`

| Field | Current Value | Change? | New Value / Guidance | Rationale |
|-------|---------------|---------|----------------------|-----------|
| `firstName` | `"Dhanjeet"` | NO | — | Correct. Used in nav logo + footer. |
| `name` | `"Dhanjeet Sharma"` | NO | — | Correct. Used in hero monogram + footer. |
| `role` | `"Full Stack (MERN) Developer"` | **YES** | `"Full Stack Developer"` | Drop "(MERN)" — the stack speaks for itself in the skills section. Role should be clean and scannable. "MERN" in a job title reads as bootcamp-ish. |
| `badge` | `"Available for freelance"` | **[USER INPUT REQUIRED]** | Confirm this is accurate. Options: `"Open to opportunities"`, `"Available for freelance"`, `"Actively looking"` — or whatever matches reality. | The badge is the first thing a recruiter sees. Must be truthful. |
| `tagline` | `"I build high-performance, user-centric web applications that solve real-world problems."` | **YES** | `"I build fast, reliable web applications — from database to deployment."` | Current tagline is generic template copy. The replacement is specific, concise, and signals full-stack capability without buzzwords. "user-centric" and "real-world problems" are filler. |
| `location` | `"Remote · Worldwide"` | **[USER INPUT REQUIRED]** | Confirm or change to actual location (e.g., `"India · Remote"` or `"Open to remote"`). | Must reflect reality. |
| `email` | `"hello@dhanjeet.dev"` | **[USER INPUT REQUIRED]** | Confirm this is a real, monitored email address. If not, replace with actual email. | A dead email on a portfolio is worse than no email. |
| `resumeUrl` | `"#"` | **[USER INPUT REQUIRED]** | Path to a real PDF in `/public/` (e.g., `"/resume.pdf"`). The user attempted to attach "Dhanjeet_sharma_resume s.pdf" — needs to be placed in `/public/resume.pdf`. | Currently a dead link. Two CTAs point here (hero + nav). |
| `socials[0].url` | `"https://github.com/"` | **[USER INPUT REQUIRED]** | Real GitHub profile URL (e.g., `"https://github.com/dhanjeet-sharma"`). | Placeholder. Links in hero, footer, and projects section. |
| `socials[1].url` | `"https://linkedin.com/"` | **[USER INPUT REQUIRED]** | Real LinkedIn profile URL. | Placeholder. |
| `socials[2].url` | `"mailto:hello@dhanjeet.dev"` | **YES** (if email changes) | Update to match the confirmed email. | Keep in sync with `profile.email`. |
| `socials` — add X/Twitter? | Not present | **[USER INPUT REQUIRED]** | Ask user if they have an X/Twitter handle. If yes, add `{ label: "X", url: "https://x.com/...", icon: "x" }`. The type already supports `"x"`. | Optional — only if the user actually uses X. |

### A2. `about`

| Field | Current Value | Change? | New Value / Guidance | Rationale |
|-------|---------------|---------|----------------------|-----------|
| `eyebrow` | `"About Me"` | **YES** | `"About"` | Shorter. "About Me" is slightly informal for a senior-leaning portfolio. |
| `heading` | `"Passionate about building the future of the web."` | **YES** | `"I write code that ships."` | "Passionate about" is the #1 template cliché. The replacement is confident, short, and signals action over aspiration. |
| `summary` | `"Full Stack (MERN) Developer driven by the intersection of user-centric design and technical scalability, building scalable and responsive web applications with React.js, Next.js, Node.js, Express.js, and MongoDB."` | **YES** | `"Full stack developer focused on building fast, maintainable web applications. I work across the entire stack — React and Next.js on the front, Node.js and PostgreSQL on the back — with a bias toward shipping over theorizing."` | Current is keyword-stuffed and reads like an SEO meta description. The replacement is conversational, specific (names PostgreSQL over MongoDB if that's the real stack — **[USER INPUT REQUIRED]** on actual primary DB), and signals seniority through tone. |
| `readMoreLabel` | `"Read More About Me"` | **YES** | `"Learn more"` | Shorter, cleaner. The "About Me" repetition is unnecessary. |
| `stats` | `[ { value: "5+", label: "Years Experience" }, { value: "20+", label: "Projects Completed" }, { value: "500+", label: "Pull Requests Merged" } ]` | **[USER INPUT REQUIRED]** | These numbers are from the Stitch reference persona. User must provide: (1) Actual years of experience, (2) Approximate project count, (3) Any other stat they're proud of (e.g., "10k+ lines", "3 open-source contribs", "99 Lighthouse score"). If the user can't quantify, replace with: `[ { value: "3+", label: "Years Experience" }, { value: "15+", label: "Projects Shipped" }, { value: "∞", label: "Cups of Coffee" } ]` — the last one is self-deprecating honesty. | Fabricated stats destroy credibility instantly. A recruiter will notice. |

### A3. `skills`

| Field | Current Value | Change? | New Value / Guidance | Rationale |
|-------|---------------|---------|----------------------|-----------|
| `eyebrow` | `"Technologies"` | **YES** | `"Skills"` | Simpler. "Technologies" is slightly clinical. |
| `subheading` | `"I work with"` | NO | — | Clean and confident. |
| `blurb` | `"A modern, battle-tested stack I use to design, build and ship production-grade applications end to end."` | **YES** | `"Tools I reach for when building production applications."` | "Battle-tested" is overused. The replacement is plain-spoken. |
| `groups` (items) | 5 groups with specific technologies | **[USER INPUT REQUIRED]** | Confirm each item is something the user can speak to in an interview. Remove any they haven't used professionally or in serious projects. Add any missing core skills. Specifically: Does the user actually use PostgreSQL and Redis? Do they use Framer Motion in production or just this portfolio? | A skills section that lists technologies you can't whiteboard on is a liability, not an asset. |
| `groups[4].items` | `["Framer Motion", "Figma", "Postman"]` | **YES** | Consider: `["Figma", "VS Code", "Postman"]` — "Framer Motion" is a library, not a tool category. "VS Code" or their actual IDE is more honest. | Framer Motion belongs in Frontend, not Tools. Tools should be developer utilities. |

### A4. `projects`

| Field | Current Value | Change? | New Value / Guidance | Rationale |
|-------|---------------|---------|----------------------|-----------|
| `eyebrow` | `"Projects"` | **YES** | `"Work"` | One word. "Projects" sounds like homework. "Work" sounds professional. |
| `heading` | `"Solutions that make an impact."` | **YES** | `"Selected work."` | "Solutions that make an impact" is corporate-speak. Two words, period. |
| `viewAllLabel` | `"View All Projects"` | **YES** | `"See all on GitHub"` | More specific — tells the user exactly where they're going. |
| `showcaseCaption` | `"Animated 3D Developer follows your journey"` | **YES** | Remove this field or set to `""`. There is no 3D developer animation on the site. This is a leftover from the Stitch reference and is misleading. | Dead copy that references a feature that doesn't exist. |
| `list[0].title` | `"AI Codeboard"` | **[USER INPUT REQUIRED]** | Confirm this is a real project. If yes, keep. If not, replace with an actual project. | Must be verifiable. A recruiter will click the link. |
| `list[0].description` | `"A real-time code assistant dashboard with live syntax highlighting, runnable previews and AI-powered suggestions."` | **[USER INPUT REQUIRED]** | Rewrite to be specific and result-oriented. Template: "Built [X] that does [Y] for [Z users/outcome]. Used [key tech]." Example: "Real-time code collaboration dashboard with AI-assisted editing. Handles 50+ concurrent sessions via WebSockets." The user should provide the real description. | Current reads like a feature list. A project description should tell a story: problem → solution → result. |
| `list[0].tags` | `["React", "Node.js", "MongoDB", "OpenAI"]` | **[USER INPUT REQUIRED]** | Confirm these are accurate. | Must match the actual tech used. |
| `list[0].monogram` | `"A"` | NO | — | Matches title. |
| `list[0].live` | `"#"` | **[USER INPUT REQUIRED]** | Real deployed URL. | Dead link. |
| `list[0].code` | `"https://github.com/"` | **[USER INPUT REQUIRED]** | Real repo URL. | Placeholder. |
| `list[1].title` | `"CareerCraft"` | **[USER INPUT REQUIRED]** | Same as above — confirm real project. | |
| `list[1].description` | `"A full-stack platform for building and sharing career portfolios, with resume builders and recruiter-friendly profiles."` | **[USER INPUT REQUIRED]** | Same rewrite guidance as list[0]. | |
| `list[1].tags` | `["Next.js", "Express", "MongoDB", "Tailwind CSS"]` | **[USER INPUT REQUIRED]** | Confirm accuracy. | |
| `list[1].monogram` | `"C"` | NO | — | |
| `list[1].live` | `"#"` | **[USER INPUT REQUIRED]** | Real deployed URL. | |
| `list[1].code` | `"https://github.com/"` | **[USER INPUT REQUIRED]** | Real repo URL. | |
| Add more projects? | Only 2 listed | **[USER INPUT REQUIRED]** | If the user has 3-4 strong projects, add them. The grid supports 2+ in a 2-column layout. Quality > quantity — 3 strong projects beat 6 mediocre ones. | More projects = more evidence of capability. But only if they're real and polished. |

### A5. `experience`

| Field | Current Value | Change? | New Value / Guidance | Rationale |
|-------|---------------|---------|----------------------|-----------|
| `eyebrow` | `"Experience"` | NO | — | Clear. |
| `heading` | `"Where I've worked and grown."` | **YES** | `"Experience"` | Match the eyebrow. "Where I've worked and grown" is filler. Just the word. |
| `roles[0].title` | `"Full Stack Developer"` | **[USER INPUT REQUIRED]** | Confirm exact job title. | Must match what the user would put on LinkedIn. |
| `roles[0].company` | `"Freelance / Contract"` | **[USER INPUT REQUIRED]** | If freelance, consider: `"Self-employed"` or specific company names if they had contract clients. | "Freelance / Contract" is vague. If they had named clients, list them. |
| `roles[0].period` | `"2025 — Present"` | **[USER INPUT REQUIRED]** | Confirm start date. | |
| `roles[0].description` | `"Building and shipping end-to-end MERN & Next.js applications for clients — product dashboards, API design, authentication and responsive UIs."` | **YES** (pending user input) | Rewrite to be outcome-focused: "Shipped [N] client applications from concept to production. Led [specific thing] resulting in [measurable outcome]." If no measurable outcomes exist, keep it concrete: "Designed and built full-stack web applications for [N] clients across [industries], focusing on [specific technical challenges]." | Current is a task list. Senior portfolios describe impact, not duties. |
| `roles[0].tags` | `["React", "Next.js", "Node.js", "MongoDB"]` | NO | — | Matches the role description. |
| `roles[1].title` | `"MERN Stack Trainee"` | **[USER INPUT REQUIRED]** | If this was a bootcamp, consider: `"Full Stack Developer (Training)"` — "Trainee" sounds junior. Or reframe as: `"Software Engineering Fellowship"` if applicable. The framing matters for perceived seniority. | Title affects how the whole portfolio is perceived. |
| `roles[1].company` | `"Bootcamp · Self-paced Program"` | **[USER INPUT REQUIRED]** | If it was a named bootcamp (e.g., "100xDevs", "Masai School"), use the real name. Anonymous "Bootcamp" looks weak. | Named programs carry more weight. |
| `roles[1].period` | `"2024 — 2025"` | **[USER INPUT REQUIRED]** | Confirm dates. | |
| `roles[1].description` | `"Completed intensive full-stack training across React, Express, MongoDB and deployment workflows, delivering 24+ practice and client projects."` | **YES** (pending user input) | Rewrite: "Built 24+ applications during an intensive full-stack program covering React, Node.js, MongoDB, and CI/CD. Delivered [N] client projects under deadline." | "Completed training" is passive. "Built" is active. |
| `roles[1].tags` | `["Express", "MongoDB", "REST APIs", "Vercel"]` | NO | — | |

### A6. `contact`

| Field | Current Value | Change? | New Value / Guidance | Rationale |
|-------|---------------|---------|----------------------|-----------|
| `eyebrow` | `"Say Hello"` | **YES** | `"Contact"` | "Say Hello" is friendly but informal. "Contact" is universal. |
| `heading` | `"Let's build something exceptional together."` | **YES** | `"Get in touch."` | Short, direct. "Exceptional" is overpromising for a contact CTA. |
| `summary` | `"I'm always open to discussing new opportunities and interesting projects."` | **YES** | `"Have a project in mind or just want to chat? I'd love to hear from you."` | Current sounds like a LinkedIn status. The replacement is warmer and more inviting. |
| `cta` | `"Say Hello"` | **YES** | `"Send Message"` | Matches the button text in ContactForm.tsx ("Send Inquiry" — which should also be updated to "Send Message" for consistency). |

### A7. Hardcoded copy in components (NOT in data.ts)

| Location | Current Value | Change? | New Value | Rationale |
|----------|---------------|---------|-----------|-----------|
| `Hero.tsx:41` | `"Building Scalable Digital Experiences"` (hardcoded h1) | **YES** | Pull from `profile.tagline` or add a new `profile.headline` field. Suggested: `"Full Stack Developer"` or `"I build fast, reliable web applications."` | The hero headline is the most important copy on the site. It's currently hardcoded and disconnected from data.ts. |
| `Hero.tsx:51` | `"View Projects"` (hardcoded button) | NO | — | Clear CTA. |
| `Hero.tsx:59` | `"Download Resume"` (hardcoded button) | NO | — | Clear CTA. |
| `About.tsx:9` | `"About Me"` (hardcoded h2) | **YES** | `"About"` | Match `about.eyebrow` or use a consistent pattern. |
| `About.tsx:34` | `"Technological Excellence"` (hardcoded subtitle) | **YES** | `"What I Do"` or `"Core Strengths"` | "Technological Excellence" sounds like a corporate brochure. |
| `About.tsx:7-25` | `capabilities` array (hardcoded) | **YES** | Move to `data.ts` as `about.capabilities`. Content: confirm with user or rewrite to match their actual strengths. "Microservices and serverless patterns" may be aspirational — should reflect real experience. | Hardcoded content in components defeats the purpose of a data-driven architecture. |
| `Experience.tsx:9` | `"Professional Journey"` (hardcoded h2) | **YES** | `"Experience"` | Match `experience.eyebrow`. "Professional Journey" is corporate-speak. |
| `Projects.tsx:17` | `"A selection of recent engineering challenges."` (hardcoded subtitle) | **YES** | `"Things I've built."` | Shorter, more direct. |
| `Skills.tsx:18` | `"Technical Arsenal"` (hardcoded h2) | **YES** | `"Skills"` | Match `skills.eyebrow`. "Arsenal" is aggressive for a portfolio. |
| `Workflow.tsx:39` | `"Engineering Workflow"` (hardcoded h2) | **YES** | `"How I Work"` | More conversational. |
| `Workflow.tsx:11-34` | `steps` array (hardcoded) | **YES** | Move to `data.ts` as `workflow.steps`. Content: rewrite to be personal and specific. "TDD and continuous integration" may not be accurate — confirm with user. | Same issue as capabilities — hardcoded content should live in data.ts. |
| `Contact.tsx:12` | `"Let's Work Together"` (hardcoded h2) | **YES** | Match `contact.heading` from data.ts. Currently `contact.heading` says "Let's build something exceptional together." — pick one, put it in data.ts, use it everywhere. | Duplicate, slightly different copy for the same section. |
| `Footer.tsx:11` | `"Built with precision."` (hardcoded tagline) | **YES** | `"Crafted with Next.js & Tailwind."` or just `"© 2026 Dhanjeet Sharma."` — drop the tagline. | "Built with precision" is modest bragging. Either drop it or make it technically honest. |

---

## B. Design/UX Requirements

### B1. Motion & Micro-Interactions (Priority: HIGH)

These are what separate "good" from "10/10."

| Component | Enhancement | Specifics | Impact |
|-----------|-------------|-----------|--------|
| **Reveal.tsx** | Upgrade to multi-variant reveal system | Add `variant` prop: `"up"` (current default), `"left"`, `"right"`, `"scale"`, `"fade"`. Each section gets the variant that makes spatial sense (e.g., Experience timeline alternates left/right reveals). Keep `viewport once`. Add `staggerChildren` support for lists (skills items, project tags). | High — every section benefits. |
| **Hero.tsx** | Staggered entrance on page load | Badge fades in first (0ms), then h1 slides up (150ms), then tagline (300ms), then buttons (450ms), then socials (600ms), then stats bento (750ms). Use framer-motion `AnimatePresence` with a mounted state. Not scroll-triggered — this is the hero, it should animate on page load. | High — first impression. |
| **Hero.tsx** | Stats counter animation | When stats enter viewport, animate the number from 0 to final value (e.g., 0 → 5+ over 1.2s). Use a simple `useEffect` + `requestAnimationFrame` counter — no new deps needed. The `+` suffix appears at the end. | Medium — adds life to static numbers. |
| **Hero.tsx** | Monogram avatar interaction | On hover, the initials scale slightly (1.05) with a subtle rotation (2deg). The blur glow behind it pulses once. Use framer-motion `whileHover`. | Low — delightful but not essential. |
| **Nav.tsx** | Active section indicator | On scroll, highlight the nav link corresponding to the currently visible section. Use `IntersectionObserver` on each section's `id`. Active link gets a bottom border or color change. | High — critical for navigation UX on a single-page portfolio. |
| **Nav.tsx** | Mobile menu animation | Currently instant open/close. Wrap mobile menu in `AnimatePresence` + `motion.div` with height/slide transition (slide down from 0 to auto height, opacity 0→1). | Medium — mobile is 50%+ of traffic. |
| **About.tsx** | Capability cards hover effect | On hover: card lifts (translateY -4px), shadow deepens, icon color shifts from primary to primary-container. Subtle, 200ms transition. | Low — polish detail. |
| **Experience.tsx** | Timeline node pulse | The primary-colored dot on the timeline pulses subtly when its card enters viewport. One-time pulse, not looping. | Low — draws eye to the active role. |
| **Projects.tsx** | Card hover depth | Already has `hover:shadow-xl`. Enhance: on hover, the card's visual area (gradient + monogram) scales slightly (1.02), the monogram rotates 5deg, and the "View Case Study" button slides in from below (opacity + translateY). | Medium — the project cards are the portfolio's showpieces. |
| **Projects.tsx** | Tag pill interaction | On hover, individual tag pills lift 1px and gain a subtle primary-tinted background. | Low — micro-detail. |
| **Skills.tsx** | Skill items stagger-in | Instead of revealing the whole card at once, stagger the individual skill pills within each card (each pill delayed by 40ms after the previous). | Medium — makes the skills section feel alive. |
| **Skills.tsx** | Card hover | On hover, the card border transitions from `outline-variant/20` to `primary/30`, and the icon scales to 1.1. | Low — consistency with other cards. |
| **Workflow.tsx** | Step number parallax | The background "01"/"02"/etc. numbers shift slightly on scroll (parallax within the card). Use `motion.div` with `useScroll` + `useTransform`. | Medium — the workflow section is the weakest; this adds visual interest. |
| **Workflow.tsx** | Connecting line between steps | Add a thin horizontal line (or arrow) connecting the 4 steps on desktop. Visual continuity. | Low — helps the "flow" read as a sequence. |
| **Contact.tsx** | Form field focus animation | On focus, the input label floats up (or the field border transitions to primary with a glow). Currently just a ring change — enhance to feel more premium. | Medium — contact form is the conversion point. |
| **Contact.tsx** | Submit button state | Add a brief success animation after mailto opens: button text morphs from "Send Message" to "✓ Opening email client..." with a green tint, then resets after 3s. | Medium — confirms the action happened. |
| **Footer.tsx** | Social link hover | Add underline slide-in on hover (width animates from 0 to 100%). | Low — standard footer polish. |
| **Page-wide** | Smooth section transitions | Add subtle vertical spacing rhythm: each section gets a consistent `py-24` (already done) but add a 1px gradient divider between major sections (optional — could be too much). Test visually. | Low — only if it improves readability. |

### B2. Typography Craft

| Area | Current State | Enhancement | Specifics |
|------|---------------|-------------|-----------|
| **Hero h1** | `text-headline-xl` (48px) | Increase to 56px on desktop (`text-[56px]` or add `--text-headline-2xl` token) | The hero headline should be the largest text on the page. 48px is too close to the section headings (32px). The visual hierarchy needs more contrast. |
| **Hero h1 line-height** | `leading-tight` | Set explicit `leading-[1.1]` | Tighter line-height for headlines feels more modern and intentional. |
| **Section headings** | Inconsistent — some hardcoded, some from data.ts | Standardize: all section h2s use `font-headline-lg text-headline-lg text-on-background` with consistent `mb-2` spacing below | Consistency = professionalism. |
| **Eyebrow labels** | Not used consistently in components | Every section should render its `eyebrow` from data.ts as a small uppercase label above the heading. Currently only About.tsx has this pattern. | Eyebrows create visual rhythm and help scanners. |
| **Body text** | `text-body-lg` (18px) for summaries, `text-body-md` (16px) for descriptions | Keep this distinction — it's correct. But ensure `leading-relaxed` (line-height 1.625) on all body text for readability. | Currently `leading-relaxed` is only on the About summary. Apply everywhere. |
| **JetBrains Mono usage** | Used for labels (`text-label-caps`) and code snippets | Ensure monospace is only used for: nav links, eyebrow labels, stat values, tags, and code references. Never for body text or headings. | Monospace is a seasoning, not a main course. |
| **Letter-spacing** | Only set on headline tokens | Add `tracking-wide` (0.05em) to all eyebrow/label text for that premium uppercase feel. | Current `tracking-widest` on About's subtitle is good — standardize it. |

### B3. Visual Polish

| Area | Enhancement | Specifics |
|------|-------------|-----------|
| **Hero gradient** | Add a subtle radial gradient behind the hero section | `bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,74,198,0.08),transparent)]` — gives the hero a faint blue glow at the top without being heavy. | 
| **Section dividers** | Optional: add a 1px gradient line between sections | `bg-gradient-to-r from-transparent via-outline-variant/40 to-transparent` — subtle horizontal rule that creates visual separation without hard borders. |
| **Card depth** | Standardize card elevation system | Level 0: no shadow (default). Level 1: `shadow-sm` (cards at rest). Level 2: `shadow-lg` (cards on hover). Level 3: `shadow-2xl` (Contact card, hero avatar). Apply consistently across all card-like elements. |
| **Glass effect** | Enhance the glass-card class | Add `shadow-2xl` to the existing glass-card definition. The contact card should feel like it's floating. |
| **Background grid** | Already exists as `.bg-grid` | Reduce opacity from `0.06` to `0.04` — it should be barely perceptible, not a design feature. |
| **Border consistency** | Cards use inconsistent border opacities | Standardize: all cards use `border-outline-variant/20` at rest, `border-primary/30` on hover. |
| **Stat cards (Hero)** | Flat white cards | Add a subtle top border gradient: `border-t-2 border-t-primary/20` — gives the stat cards a hint of brand color without being heavy. |

### B4. Mobile-Specific UX

| Area | Enhancement | Specifics |
|------|-------------|-----------|
| **Hero mobile** | Stack vertically with more breathing room | Currently `min-h-[819px]` — this is fine, but on small screens (< 375px) the monogram + stats should collapse to a 2-column stat grid instead of 3-column. Add `grid-cols-2` on small screens, `grid-cols-3` on sm+. |
| **Nav mobile** | Already has hamburger menu | Add a subtle backdrop overlay (semi-transparent black) behind the mobile menu when open, with click-to-close. Currently the menu opens inline with no overlay. |
| **Experience timeline** | On mobile, the timeline is left-aligned | Already handled (`md:pl-0` removes padding on desktop). But the timeline dots should be slightly smaller on mobile (h-3 w-3 instead of h-4 w-4) to avoid looking oversized. |
| **Project cards** | Already single-column on mobile | The visual area height (`h-80`) is too tall on small screens. Add `h-60 sm:h-80`. |
| **Contact form** | Already responsive (grid → stack) | No changes needed. |
| **Footer** | Stacks on mobile | No changes needed. |
| **Touch targets** | All interactive elements should be ≥ 44px | Audit: social icons in hero are `h-6 w-6` (24px) — wrap in a `p-3` padding to hit 44px touch target. Same for footer links. |

### B5. Section Weakness Assessment

| Section | Rating | Issue | Fix |
|---------|--------|-------|-----|
| **Hero** | 7/10 | Good structure, weak copy, no load animation | Copy rewrites + stagger entrance animation |
| **About** | 5/10 | Generic copy, hardcoded capabilities, no visual interest | Move capabilities to data.ts, rewrite copy, add capability card hover effects |
| **Experience** | 6/10 | Good timeline design, but only 2 roles (one is "Trainee") | Depends entirely on user's real experience. If they only have these 2 roles, that's fine — but the descriptions need to be punchier. |
| **Projects** | 5/10 | Only 2 projects, placeholder links, weak descriptions | Needs real projects with real links and outcome-oriented descriptions. |
| **Skills** | 6/10 | Clean layout, but static and the "Tools" group is mislabeled | Stagger animation, fix Tools group, confirm accuracy. |
| **Workflow** | 4/10 | Generic process steps that every developer claims, hardcoded, no visual connection between steps | Move to data.ts, rewrite to be personal, add connecting visual, parallax numbers. |
| **Contact** | 7/10 | Functional form, good glass effect, but heading is hardcoded and copy is generic | Pull heading from data.ts, add focus animations, success state. |
| **Footer** | 6/10 | Functional but minimal | Add hover effects, consider adding "Back to top" link. |

---

## C. Code Quality Requirements

### C1. Architecture

| Issue | Current State | Fix | Priority |
|-------|---------------|-----|----------|
| **Hardcoded content in components** | `About.tsx` has `capabilities` array, `Workflow.tsx` has `steps` array — both should be in data.ts | Move both to data.ts with proper TypeScript interfaces. Add `Capability` and `WorkflowStep` types to data.ts. Import in components. | HIGH |
| **Hero h1 is hardcoded** | `"Building Scalable Digital Experiences"` is a string literal in Hero.tsx | Add `profile.headline` field to data.ts. Import and use in Hero. | HIGH |
| **Contact heading is duplicated** | `Contact.tsx:12` hardcodes "Let's Work Together" while `contact.heading` says something different | Use `contact.heading` from data.ts in the component. Remove hardcoded string. | HIGH |
| **Section headings inconsistency** | Some sections use data.ts headings, some hardcode them | Standardize: every section imports its heading from data.ts. No hardcoded section titles. | HIGH |
| **No `id` on Workflow section** | `<section>` in Workflow.tsx has no `id` attribute | Add `id="workflow"` for nav linking consistency. | MEDIUM |
| **No `id` on Footer** | Footer is not linkable | Add `id="footer"` if a "Back to top" link is added. | LOW |

### C2. TypeScript

| Issue | Fix | Priority |
|-------|-----|----------|
| **No type for WorkflowStep in data.ts** | Add `export interface WorkflowStep { icon: string; title: string; description: string; }` and a `WorkflowSection` interface | MEDIUM |
| **No type for Capability in data.ts** | Add `export interface Capability { icon: string; title: string; description: string; }` and extend `AboutSection` with `capabilities: Capability[]` | MEDIUM |
| **`SocialIcon` type** | Currently `"github" | "linkedin" | "x" | "email"` — this is fine, but ensure the X icon actually exists in `components/icons/` | LOW |

### C3. Performance

| Issue | Fix | Priority |
|-------|-----|----------|
| **No `loading="lazy"` considerations** | The site is static with no images, so this is N/A. But if lazy-motion is installed (it ships with framer-motion), use `LazyMotion` + `domAnimation` to reduce the framer-motion bundle for above-the-fold content. | LOW |
| **`prefers-reduced-motion` handling** | Already handled in Reveal.tsx via `window.matchMedia`. But the CSS also has a `@media (prefers-reduced-motion: reduce)` block that kills all animations. These two systems should be consistent — the CSS block is the safety net, the JS check is the graceful degradation. Currently both work, but the CSS block also kills transitions (hover effects), which is too aggressive. Refine the CSS block to only kill `animation-*`, not `transition-*`. | MEDIUM |
| **Font loading** | Next.js handles this via `next/font`. No changes needed. | — |
| **Bundle size** | framer-motion is the only non-trivial dependency. Already tree-shakeable. No action needed. | — |

### C4. Accessibility

| Issue | Fix | Priority |
|-------|-----|----------|
| **Touch target sizes** | Social icons in hero and footer are 24px — below the 44px WCAG minimum. Wrap in a larger hit area. | HIGH |
| **Mobile nav overlay** | When mobile menu is open, add `aria-hidden="true"` to main content and trap focus within the menu. Currently focus is managed (firstLinkRef gets focus), but focus isn't trapped — Tab can escape the menu. | MEDIUM |
| **Stat counter animation** | The animated counter should have `aria-live="polite"` so screen readers announce the final value, not intermediate counts. | MEDIUM |
| **Section headings** | Ensure every `<section>` has an `id` that matches its nav link. Currently Workflow and Footer lack IDs. | LOW |

---

## D. Prioritized Implementation Order

Ranked by **impact/effort ratio** (highest first). The frontend-engineer should implement in this exact order.

### Tier 1 — Quick Wins, High Impact (Day 1)

| # | Task | Files | Est. Effort |
|---|------|-------|-------------|
| 1 | **Move hardcoded content to data.ts** — capabilities, workflow steps, hero headline. Add TypeScript interfaces. Fix all hardcoded section headings to use data.ts values. | `lib/data.ts`, `components/sections/About.tsx`, `components/sections/Workflow.tsx`, `components/sections/Hero.tsx`, `components/sections/Experience.tsx`, `components/sections/Skills.tsx`, `components/sections/Contact.tsx` | 1-2 hours |
| 2 | **Rewrite all placeholder copy** — Apply every `YES` change from Section A. This is the single highest-impact change. Replace template-speak with confident, concise, specific copy. | `lib/data.ts`, `components/sections/Hero.tsx` (h1), `components/sections/Footer.tsx` | 1-2 hours |
| 3 | **Fix nav active section indicator** — IntersectionObserver on each section, highlight active nav link. | `components/sections/Nav.tsx` | 1-2 hours |
| 4 | **Add eyebrow labels to every section** — Currently only About.tsx renders an eyebrow. Standardize the pattern across all sections. | `components/sections/Experience.tsx`, `components/sections/Projects.tsx`, `components/sections/Skills.tsx`, `components/sections/Workflow.tsx`, `components/sections/Contact.tsx` | 1 hour |

### Tier 2 — Motion & Polish (Day 2)

| # | Task | Files | Est. Effort |
|---|------|-------|-------------|
| 5 | **Upgrade Reveal component** — Add variant support (`up`, `left`, `right`, `scale`, `fade`) and `staggerChildren` for lists. | `components/layout/Reveal.tsx` | 1-2 hours |
| 6 | **Hero staggered entrance animation** — Badge → h1 → tagline → buttons → socials → stats, all with sequential delays on page load. | `components/sections/Hero.tsx` | 1-2 hours |
| 7 | **Mobile nav animation** — AnimatePresence + motion.div for slide-down menu. Add backdrop overlay with click-to-close. | `components/sections/Nav.tsx` | 1 hour |
| 8 | **Contact form focus animations** — Label float or border glow on focus. Submit button success state. | `components/sections/ContactForm.tsx` | 1-2 hours |
| 9 | **Skills stagger animation** — Individual skill pills stagger in within each card. | `components/sections/Skills.tsx` | 30-45 min |
| 10 | **Project card hover depth** — Visual area scale, monogram rotation, button slide-in. | `components/sections/Projects.tsx` | 1 hour |

### Tier 3 — Visual Refinement (Day 3)

| # | Task | Files | Est. Effort |
|---|------|-------|-------------|
| 11 | **Typography hierarchy** — Increase hero h1 to 56px on desktop. Add `leading-[1.1]` to headlines. Standardize `tracking-wide` on eyebrows. Apply `leading-relaxed` to all body text. | `app/globals.css`, `components/sections/Hero.tsx` | 1 hour |
| 12 | **Visual polish** — Hero radial gradient, background grid opacity reduction, card depth standardization, border consistency, stat card top gradient. | `app/globals.css`, `components/sections/Hero.tsx`, `components/sections/Projects.tsx` | 1-2 hours |
| 13 | **Workflow parallax numbers** — Background numbers shift on scroll within each card. Add connecting visual between steps. | `components/sections/Workflow.tsx` | 1 hour |
| 14 | **Mobile-specific fixes** — Hero stat grid 2-col on small screens, project card height reduction, timeline dot size, touch target padding. | `components/sections/Hero.tsx`, `components/sections/Projects.tsx`, `components/sections/Experience.tsx`, `components/sections/Footer.tsx` | 1-2 hours |
| 15 | **Footer polish** — Social link hover underline animation, "Back to top" link. | `components/sections/Footer.tsx` | 30 min |

### Tier 4 — Accessibility & Edge Cases (Day 3-4)

| # | Task | Files | Est. Effort |
|---|------|-------|-------------|
| 16 | **Fix touch targets** — Wrap all icon-only links in 44px hit areas. | `components/sections/Hero.tsx`, `components/sections/Footer.tsx` | 30 min |
| 17 | **Focus trap for mobile nav** — Trap Tab within open mobile menu. | `components/sections/Nav.tsx` | 30 min |
| 18 | **Reduced motion CSS refinement** — Kill `animation-*` but preserve `transition-*` in the `prefers-reduced-motion` block. | `app/globals.css` | 15 min |
| 19 | **Add missing section IDs** — `id="workflow"` on Workflow section. | `components/sections/Workflow.tsx` | 5 min |
| 20 | **Stat counter accessibility** — Add `aria-live="polite"` to stat values. | `components/sections/Hero.tsx` | 10 min |

---

## Open Questions (Before Build Starts)

These must be answered by the user before Tier 1 work begins. **No guessing.**

1. **Real content:** Can the user paste their resume text or a list of their actual: roles, companies, dates, project names, project URLs, tech stack, stats?
2. **Email:** Is `hello@dhanjeet.dev` a real, monitored email? If not, what's the actual email?
3. **Resume:** Can the user place a real PDF at `/public/resume.pdf`?
4. **Social URLs:** What are the real GitHub and LinkedIn URLs?
5. **Project links:** What are the real live and code URLs for each project? Are there more than 2 projects?
6. **Stats:** What are the real numbers? Years of experience, project count, PR count (or replacement stat)?
7. **Availability badge:** What should it say? "Open to opportunities"? "Available for freelance"?
8. **Location:** What's the accurate location string?
9. **Skills accuracy:** Which listed technologies does the user actually use? Any to add or remove?
10. **Workflow accuracy:** Does the 4-step workflow (Research → Architecture → Development → Deployment) reflect how the user actually works? Any steps to add/remove/rename?
11. **X/Twitter:** Does the user have an X handle to include?
12. **Role framing:** How should the "MERN Stack Trainee" bootcamp role be titled? What's the bootcamp's real name?

---

## Success Metrics

| Metric | Target | How to Measure |
|--------|--------|----------------|
| **Zero placeholder links** | No `href="#"` anywhere in the rendered site | `grep -r 'href="#"'` across all components — should return 0 results |
| **Zero hardcoded section headings** | All section titles come from data.ts | Audit each section component — no string literals for headings |
| **Lighthouse Performance** | ≥ 95 | Run Lighthouse on the deployed site |
| **Lighthouse Accessibility** | ≥ 95 | Run Lighthouse on the deployed site |
| **Lighthouse Best Practices** | ≥ 95 | Run Lighthouse on the deployed site |
| **Lighthouse SEO** | ≥ 95 | Run Lighthouse on the deployed site |
| **All interactive elements ≥ 44px touch target** | Pass | Manual audit or axe-core scan |
| **`prefers-reduced-motion` respected** | All animations disabled, content visible | Toggle OS setting and verify |
| **Mobile nav: focus trap works** | Tab doesn't escape open menu | Manual keyboard test on mobile viewport |
| **No `tsc` errors** | Clean build | `tsc --noEmit` passes |
| **Content reads like a senior portfolio, not a template** | Qualitative — no "passionate about", no "battle-tested", no generic buzzwords | Text audit of all rendered copy |
