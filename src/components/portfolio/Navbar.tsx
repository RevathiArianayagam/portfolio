import { useEffect, useState } from "react";
import { Menu, X, Download, Github, Linkedin, Mail } from "lucide-react";
import { NAV, CONTACT } from "./data";
import { ThemeToggle } from "./theme";
import resumeAsset from "@/assets/Revathi_Arianayagam_Resume.pdf.asset.json";
const resumeUrl = resumeAsset.url;


export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = "home";
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 120) current = item.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-1 z-50 mx-auto max-w-6xl px-3 transition-all ${
        scrolled ? "top-2" : "top-4"
      }`}
    >
      <nav className="glass flex items-center justify-between rounded-2xl px-4 py-3 shadow-soft">
        <button onClick={() => go("home")} className="flex items-center gap-2">
          <span className="hidden font-display text-sm font-semibold sm:inline">
            Revathi Portfolio
          </span>
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => go(n.id)}
                className={`relative rounded-full px-3 py-1.5 text-sm transition ${
                  active === n.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {n.label}
                {active === n.id && (
                  <span className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-brand-gradient" />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={resumeUrl}
            download="Revathi_Arianayagam_Resume.pdf"
            aria-label="Download Resume"
            className="glass grid h-10 w-10 place-items-center rounded-full text-primary transition hover:shadow-glow lg:hidden"
          >
            <Download className="h-4 w-4" />
          </a>
          <a
            href={resumeUrl}
            download="Revathi_Arianayagam_Resume.pdf"
            className="hidden items-center gap-2 rounded-full bg-brand-gradient px-4 py-2 text-sm font-medium text-white shadow-glow transition hover:opacity-90 lg:inline-flex"
          >
            <Download className="h-4 w-4" /> Resume
          </a>
          <ThemeToggle />
          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="glass grid h-10 w-10 place-items-center rounded-full lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

      </nav>

      {open && (
        <div className="glass mt-2 rounded-2xl p-2 shadow-soft lg:hidden">
          <ul className="grid gap-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => go(n.id)}
                  className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                    active === n.id ? "bg-brand-gradient text-white" : "hover:bg-accent"
                  }`}
                >
                  {n.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href={resumeUrl}
                download="Revathi_Arianayagam_Resume.pdf"
                className="flex w-full items-center gap-2 rounded-xl bg-brand-gradient px-3 py-2 text-left text-sm text-white"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </li>
          </ul>

          <div className="mt-3 flex items-center justify-center gap-2 border-t border-border/60 pt-3">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit GitHub profile"
              className="glass grid h-10 w-10 place-items-center rounded-full transition hover:text-primary hover:shadow-glow"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit LinkedIn profile"
              className="glass grid h-10 w-10 place-items-center rounded-full transition hover:text-primary hover:shadow-glow"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              aria-label="Send email"
              className="glass grid h-10 w-10 place-items-center rounded-full transition hover:text-primary hover:shadow-glow"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
