import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/portfolio/theme";
import { AnimatedBackground, ScrollProgress } from "@/components/portfolio/Background";
import { Navbar } from "@/components/portfolio/Navbar";
import {
  Hero, About, Skills, Projects, Education,
  Achievements, Certificates, Experience, Contact, Footer,
} from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Revathi Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Revathi Arianayagam — Full Stack Developer & Computer Science Engineering student. MERN Stack, React, Node.js, MongoDB. Projects, skills, certifications and contact.",
      },
      { property: "og:title", content: "Revathi Portfolio" },
      { property: "og:description", content: "MERN Stack Developer portfolio featuring projects, skills, and achievements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <ThemeProvider>
      <ScrollProgress />
      <AnimatedBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Certificates />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <Toaster position="top-right" richColors />
    </ThemeProvider>
  );
}
