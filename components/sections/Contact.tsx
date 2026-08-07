import { contact, profile } from "@/lib/data";
import Reveal from "@/components/layout/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
  MailIcon,
  DownloadIcon,
} from "@/components/icons";

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  email: MailIcon,
} as const;

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[75rem] px-4 py-24 md:px-10">
      <Reveal>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] shadow-elevation-3">
          {/* Top CTA area */}
          <div className="px-8 py-12 text-center md:px-14 md:py-16">
            <span className="mb-4 inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 font-label-caps text-label-caps font-semibold tracking-wide text-white/80">
              {contact.eyebrow}
            </span>
            <h2 className="mt-4 font-headline-xl text-headline-xl font-bold text-white max-w-2xl mx-auto">
              {contact.heading}
            </h2>
            <p className="mt-4 max-w-lg mx-auto font-body-lg text-body-lg leading-relaxed text-white/60">
              {contact.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-7 py-3.5 min-h-[48px] font-label-caps text-label-caps font-semibold text-white transition-all duration-200 hover:border-white/50 hover:bg-white/10 active:scale-[0.98]"
              >
                Say Hello 👋
              </a>
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-7 py-3.5 min-h-[48px] font-label-caps text-label-caps font-semibold text-white transition-all duration-200 hover:border-white/50 hover:bg-white/10 active:scale-[0.98]"
              >
                <DownloadIcon className="h-4 w-4" aria-hidden="true" />
                Download Resume ↓
              </a>
            </div>

            {/* Social icons */}
            <div className="mt-8 flex items-center justify-center gap-3">
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.icon] ?? GitHubIcon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white/50 transition-all duration-200 hover:border-white/40 hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Form area — lighter background */}
          <div className="border-t border-white/10 bg-white/[0.03] px-8 py-10 md:px-14">
            <div className="mx-auto max-w-2xl">
              <h3 className="mb-6 text-center font-headline-md text-headline-md font-semibold text-white">
                Send a Message
              </h3>
              <ContactForm dark />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
