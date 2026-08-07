import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant/60 bg-surface">
      <div className="mx-auto flex w-full max-w-[75rem] flex-col items-center justify-between gap-6 px-4 py-10 md:flex-row md:px-10">
        <div className="flex items-baseline gap-3">
          <span className="font-headline-md text-headline-md font-bold text-on-surface">
            {profile.name}
          </span>
          <span className="font-label-caps text-label-caps text-on-surface-variant">
            © {new Date().getFullYear()} {profile.name}
          </span>
        </div>

        <p className="font-label-caps text-label-caps text-on-surface-variant">
          Built with ❤️ and lots of ☕
        </p>

        <nav aria-label="Footer" className="flex items-center">
          <ul className="flex flex-wrap items-center gap-6">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="font-label-caps text-label-caps text-on-surface-variant transition-colors duration-200 hover:text-primary"
                >
                  {social.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeUrl}
                className="font-label-caps text-label-caps text-on-surface-variant transition-colors duration-200 hover:text-primary"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
