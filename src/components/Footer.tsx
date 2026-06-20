import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line mt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-ink-dim mono">
          © {year} QAISHAR NABIL — RESEARCH CONSOLE v0.1
        </div>
        <div className="flex items-center gap-4 text-ink-dim">
          <a
            href="https://github.com/qaisharnabil"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-ink transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/qaisharnabil"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-ink transition-colors"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href="mailto:qaisharnabil2123@gmail.com"
            aria-label="Email"
            className="hover:text-ink transition-colors"
          >
            <MailIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
