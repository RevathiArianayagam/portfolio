import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Download, ExternalLink, Github, Linkedin, Mail, MapPin, Phone,
  ArrowRight, GraduationCap, Award, BadgeCheck, Briefcase,
  Sparkles, Rocket, Brain, Users, Lightbulb, Zap, Target,
  FileText, Calendar,
} from "lucide-react";
import resumeAsset from "@/assets/Revathi_Arianayagam_Resume.pdf.asset.json";
import profileImage from "../../../Revathy .jpeg";

const resumeUrl = resumeAsset.url;
const profile = profileImage;
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  TYPING, SKILL_GROUPS, PROJECTS, CERTIFICATES, ACHIEVEMENTS, STATS, CONTACT,
} from "./data";


const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] },
};

function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <motion.div {...fadeUp} className="mx-auto mb-12 max-w-2xl text-center">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
        <Sparkles className="h-3.5 w-3.5 text-primary" /> {eyebrow}
      </div>
      <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
        <span className="text-gradient">{title}</span>
      </h2>
      {sub && <p className="mt-3 text-sm text-muted-foreground sm:text-base">{sub}</p>}
    </motion.div>
  );
}

/* ---------------- HERO ---------------- */
function TypingText() {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = TYPING[i % TYPING.length];
    const speed = del ? 45 : 90;
    const t = setTimeout(() => {
      if (!del) {
        setTxt(current.slice(0, txt.length + 1));
        if (txt.length + 1 === current.length) setTimeout(() => setDel(true), 1400);
      } else {
        setTxt(current.slice(0, txt.length - 1));
        if (txt.length - 1 === 0) { setDel(false); setI(i + 1); }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [txt, del, i]);

  return (
    <span className="text-gradient">
      {txt}
      <span className="animate-caret ml-0.5 inline-block h-[1em] w-[3px] translate-y-[3px] bg-primary" />
    </span>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28">
      <div className="mx-auto w-full max-w-4xl px-4 text-center">
        <motion.div {...fadeUp} className="mx-auto">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs backdrop-blur">

            <span className="grid h-2 w-2 place-items-center rounded-full bg-emerald-400">
              <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
            </span>
            Available for internships & full-time roles
          </div>
          <p className="font-display text-lg text-muted-foreground">Hello, I&apos;m</p>
          <h1 className="font-display text-4xl font-black leading-[1.05] sm:text-6xl md:text-7xl">
            Revathi <br />
            <span className="text-gradient">Arianayagam</span>
          </h1>
          <h2 className="mt-3 text-xl font-semibold sm:text-2xl">
            <TypingText />
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm text-muted-foreground sm:text-base">
            I&apos;m a passionate Full Stack Developer dedicated to building responsive,
            user-friendly, and scalable web applications with the MERN stack and modern
            web technologies.
          </p>


          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button size="lg" className="bg-brand-gradient text-white shadow-glow hover:opacity-90" asChild>

              <a href={resumeUrl} download="Revathi_Arianayagam_Resume.pdf"><Download className="mr-2 h-4 w-4" /> Download Resume</a>
            </Button>
            <Button size="lg" variant="outline" className="glass" asChild>
              <a href="#projects">View Projects <ArrowRight className="ml-2 h-4 w-4" /></a>
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </div>
          <div className="mt-6 flex justify-center gap-3">
            {[
              { Icon: Github, href: CONTACT.github, label: "Visit GitHub profile" },
              { Icon: Linkedin, href: CONTACT.linkedin, label: "Visit LinkedIn profile" },
              { Icon: Mail, href: `mailto:${CONTACT.email}`, label: "Send email" },
            ].map(({ Icon, href, label }, k) => (
              <a
                key={k}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="glass grid h-11 w-11 place-items-center rounded-full transition hover:-translate-y-0.5 hover:text-primary hover:shadow-glow"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

    </section>
  );
}

/* ---------------- ABOUT ---------------- */
export function About() {
  const traits = [
    { Icon: Rocket, label: "Passionate Full Stack Developer" },
    { Icon: Brain, label: "Problem Solver" },
    { Icon: Lightbulb, label: "Creative Thinker" },
    { Icon: Zap, label: "Quick Learner" },
    { Icon: Target, label: "Continuous Learner" },
    { Icon: BadgeCheck, label: "Strong Communication" },
    { Icon: Users, label: "Team Collaboration" },
    { Icon: Award, label: "Leadership" },
  ];
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="About Me" title="Crafting ideas into web experiences" />
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <motion.div {...fadeUp} className="relative mx-auto flex w-full max-w-[320px] justify-center">
            <div className="absolute inset-0 -z-10 rounded-[1.5rem] bg-brand-gradient/10 blur-3xl" />
            <div className="w-full overflow-hidden rounded-[1.5rem] bg-transparent p-0 shadow-none">
              <img
                src={profile}
                alt="Revathi Arianayagam"
                loading="lazy"
                className="block h-auto w-full rounded-[1.5rem] object-contain bg-transparent"
              />
            </div>
          </motion.div>
          <motion.div {...fadeUp}>
            <p className="text-muted-foreground">
              I&apos;m an enthusiastic and passionate Full Stack Developer with a strong interest
              in developing modern, scalable, and user-friendly web applications. I enjoy solving
              real-world problems using technology and continuously learning new programming
              languages, frameworks, and tools.
            </p>
            <p className="mt-3 text-muted-foreground">
              I&apos;m looking for an opportunity where I can contribute my technical skills while
              growing professionally in the software industry.
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {traits.map(({ Icon, label }) => (
                <div key={label} className="glass flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-gradient text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 truncate">{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STATS.map((s) => (
                <StatCard key={s.label} label={s.label} value={s.value} />
              ))}
            </div>

            <div className="mt-6">
              <Button className="bg-brand-gradient text-white shadow-glow hover:opacity-90" asChild>
                <a href={resumeUrl} download="Revathi_Arianayagam_Resume.pdf"><Download className="mr-2 h-4 w-4" /> Download Resume</a>
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function StatCard({ value, label }: { value: number; label: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0; const start = performance.now(); const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <div className="glass rounded-2xl p-4 text-center shadow-soft">
      <div className="text-2xl font-black text-gradient sm:text-3xl">{n}+</div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

/* ---------------- SKILLS ---------------- */
export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Technical Skills" title="My toolbox" sub="Technologies I use to bring ideas to production." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, idx) => (
            <motion.div key={g.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: idx * 0.05 }}>
              <Card className="glass h-full rounded-2xl border-border/50 p-5 shadow-soft">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow">
                    <g.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{g.title}</h3>
                </div>
                <ul className="space-y-3">
                  {g.skills.map((s) => (
                    <li key={s.name}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-medium">{s.name}</span>
                        <span className="text-muted-foreground">{s.level}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="skill-bar-fill h-full rounded-full bg-brand-gradient"
                          style={{ ["--w" as string]: s.level / 100, width: `${s.level}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROJECTS ---------------- */
export function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const cats = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Projects" title="Selected work" sub="A few things I've built recently." />
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                filter === c ? "bg-brand-gradient text-white shadow-glow" : "glass hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {list.map((p, i) => (
            <motion.div key={p.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}>
              <Card className="glass group relative h-full overflow-hidden rounded-2xl border-border/50 p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
                <div className="absolute inset-x-0 top-0 h-1 bg-brand-gradient" />
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold">{p.title}</h3>
                  <Badge variant="secondary" className="shrink-0">{p.category}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-full border border-border/60 bg-background/40 px-2.5 py-0.5 text-[11px] backdrop-blur">
                      {t}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- EDUCATION / EXPERIENCE ---------------- */
export function Education() {
  const items = [
    {
      Icon: GraduationCap,
      title: "Bachelor of Engineering — Computer Science and Engineering",
      when: "Expected 2027",
      desc: "Focused on Full Stack Development, Data Structures, Algorithms, DBMS, and Software Engineering.",
    },
  ];
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading eyebrow="Education" title="Academic journey" />
        <div className="relative border-l border-border pl-6">
          {items.map((it) => (
            <motion.div key={it.title} {...fadeUp} className="relative mb-8">
              <span className="absolute -left-[34px] grid h-9 w-9 place-items-center rounded-full bg-brand-gradient text-white shadow-glow">
                <it.Icon className="h-4 w-4" />
              </span>
              <Card className="glass rounded-2xl border-border/50 p-5 shadow-soft">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{it.title}</h3>
                  <Badge variant="outline">{it.when}</Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading eyebrow="Experience" title="Career status" />
        <motion.div {...fadeUp}>
          <Card className="glass rounded-2xl border-border/50 p-6 shadow-soft">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                <Briefcase className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-bold">Fresher — Actively Seeking Opportunities</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Open to <b>Internship Opportunities</b> and <b>Full Stack Developer Roles</b>. Ready
                  to contribute, learn fast, and grow with a modern engineering team.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Internships", "Full-time", "Remote", "Hybrid", "On-site"].map((t) => (
                    <Badge key={t} variant="secondary">{t}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- ACHIEVEMENTS ---------------- */
export function Achievements() {
  return (
    <section id="achievements" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Achievements" title="Milestones & wins" />
        <div className="grid gap-4 md:grid-cols-2">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div key={a} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.04 }}>
              <Card className="glass flex items-start gap-3 rounded-2xl border-border/50 p-5 shadow-soft transition hover:-translate-y-0.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white">
                  <Award className="h-4 w-4" />
                </span>
                <p className="text-sm">{a}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CERTIFICATES ---------------- */
export function Certificates() {
  const [certificates, setCertificates] = useState(CERTIFICATES);
  const [isLoadingCertificates, setIsLoadingCertificates] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const loadCertificates = async () => {
      try {
        const response = await fetch("/api/certificates");
        if (!response.ok) throw new Error("Unable to load certificates");
        const data = await response.json();
        if (!cancelled && Array.isArray(data)) {
          setCertificates(data);
        }
      } catch (error) {
        console.error("Failed to fetch certificates", error);
      } finally {
        if (!cancelled) {
          setIsLoadingCertificates(false);
        }
      }
    };

    void loadCertificates();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="certificates" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Certifications" title="Courses & credentials" sub="Completed courses, certifications, and verifiable learning milestones." />
        {isLoadingCertificates ? (
          <div className="rounded-2xl border border-border/60 bg-background/50 p-6 text-center text-sm text-muted-foreground">
            Loading your certificate proofs...
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c, i) => (
              <motion.div key={c.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}>
                <Card className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl border-border/50 p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
                  <div className="absolute inset-x-0 top-0 h-1 bg-brand-gradient" />
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow">
                      <BadgeCheck className="h-5 w-5" />
                    </span>
                    <div className="flex flex-col items-start">
                      <Badge variant="outline" className="text-[10px]">{c.issuer}</Badge>
                      <div className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Calendar className="h-3 w-3" /> {c.date}
                      </div>
                    </div>
                  </div>
                  <h3 className="font-display text-base font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{c.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
export function Contact() {
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(
      Array.from(formData.entries()).map(([key, value]) => [key, typeof value === "string" ? value : value.name]),
    );

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          to: CONTACT.email,
          ownerEmail: CONTACT.email,
        }),
      });

      if (!response.ok) throw new Error("Unable to send message");
      const data = await response.json();
      toast.success("Message sent!", { description: data.message ?? "Thanks for reaching out — I'll get back soon." });
      form.reset();
    } catch (error) {
      console.error("Failed to submit contact form", error);
      toast.error("Unable to send message", { description: "Please try again in a moment." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Contact" title="Let's build something together" sub="I'm one message away." />
        <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
          <motion.div {...fadeUp}>
            <Card className="glass h-full rounded-2xl border-border/50 p-6 shadow-soft">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute -inset-1 rounded-full bg-brand-gradient opacity-40 blur" />
                  <img
                    src={profile}
                    alt="Revathi"
                    loading="lazy"
                    width={112}
                    height={112}
                    className="relative h-16 w-16 rounded-full border border-white/30 object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-lg font-semibold">Revathi Arianayagam</h3>
                  <p className="truncate text-xs text-muted-foreground">Full Stack Developer</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-primary" /> {CONTACT.email}</li>
                <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-primary" /> {CONTACT.phone}</li>
                <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-primary" /> {CONTACT.location}</li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit GitHub profile"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-4 py-2.5 text-sm font-medium text-white shadow-glow transition hover:-translate-y-0.5 hover:opacity-90"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit LinkedIn profile"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-4 py-2.5 text-sm font-medium text-white shadow-glow transition hover:-translate-y-0.5 hover:opacity-90"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  aria-label="Send email"
                  className="glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-glow"
                >
                  <Mail className="h-4 w-4" /> Email
                </a>
              </div>

              <div className="mt-6 border-t border-border/60 pt-5">
                <Button className="w-full bg-brand-gradient text-white shadow-glow hover:opacity-90" asChild>
                  <a href={resumeUrl} download="Revathi_Arianayagam_Resume.pdf"><FileText className="mr-2 h-4 w-4" /> Download Resume</a>
                </Button>
              </div>
            </Card>

          </motion.div>

          <motion.form {...fadeUp} onSubmit={submit}>
            <Card className="glass rounded-2xl border-border/50 p-6 shadow-soft">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Name</label>
                  <Input required name="name" placeholder="Your name" maxLength={100} />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Email</label>
                  <Input required type="email" name="email" placeholder="you@email.com" maxLength={255} />
                </div>
              </div>
              <div className="mt-4">
                <label className="mb-1 block text-xs text-muted-foreground">Subject</label>
                <Input required name="subject" placeholder="What's this about?" maxLength={150} />
              </div>
              <div className="mt-4">
                <label className="mb-1 block text-xs text-muted-foreground">Message</label>
                <Textarea required name="message" rows={5} placeholder="Tell me a bit about your idea..." maxLength={1000} />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="mt-5 w-full bg-brand-gradient text-white shadow-glow hover:opacity-90"
              >
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </Card>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
export function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
        <p>© 2026 Revathi Arianayagam. All rights reserved.</p>
        <p>
          Designed & Developed by <span className="text-gradient font-semibold">Revathi Arianayagam</span>
        </p>
      </div>
    </footer>
  );
}
