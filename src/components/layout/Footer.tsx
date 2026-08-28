import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] mt-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted">
          © {year} {SITE_NAME}. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            aria-label="GitHub"
            className="h-10 w-10 inline-flex items-center justify-center rounded-full glass glass-hover text-muted hover:text-foreground transition-colors"
          >
            <GithubIcon width={18} height={18} />
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            aria-label="LinkedIn"
            className="h-10 w-10 inline-flex items-center justify-center rounded-full glass glass-hover text-muted hover:text-foreground transition-colors"
          >
            <LinkedinIcon width={18} height={18} />
          </a>
          <a
            href={SOCIAL_LINKS.email}
            data-cursor-hover
            aria-label="Email"
            className="h-10 w-10 inline-flex items-center justify-center rounded-full glass glass-hover text-muted hover:text-foreground transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
