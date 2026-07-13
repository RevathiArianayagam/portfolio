import {
  Code2, Database, Wrench, Users, Braces, Server,
  Github, Linkedin, Mail, Phone, MapPin,
  FileText, Calendar,
} from "lucide-react";




export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "certificates", label: "Certificates" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const TYPING = [
  "React Developer",
  "MERN Stack Developer",
  "Node.js Developer",
  "Web Developer",
  "Problem Solver",
  "Tech Enthusiast",
];

export const SKILL_GROUPS = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "React.js", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Bootstrap", level: 82 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 84 },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      { name: "MongoDB", level: 86 },
      { name: "MySQL", level: 80 },
    ],
  },
  {
    title: "Languages",
    icon: Braces,
    skills: [
      { name: "Python", level: 85 },
      { name: "Java", level: 82 },
      { name: "C", level: 78 },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "IntelliJ IDEA", level: 85 },
      { name: "Postman", level: 85 },
    ],
  },

  {
    title: "Soft Skills",
    icon: Users,
    skills: [
      { name: "Communication", level: 92 },
      { name: "Leadership", level: 88 },
      { name: "Problem Solving", level: 90 },
      { name: "Critical Thinking", level: 88 },
      { name: "Adaptability", level: 90 },
      { name: "Time Management", level: 87 },
    ],
  },
];

export const PROJECTS = [
  {
    title: "Helpdesk Management System",
    category: "Full Stack",
    description:
      "A Full Stack Helpdesk platform that lets users raise support tickets, monitor status, and chat with admins. Secure auth, role-based access, admin dashboard, ticket tracking, fully responsive.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    repo: "#",
    demo: "#",
  },
  {
    title: "Personal Portfolio Website",
    category: "Full Stack",
    description:
      "Responsive Full Stack portfolio with modern UI, secure admin dashboard, MongoDB integration, contact management, smooth animations, and production deployment.",
    tech: ["React.js", "Express.js", "MongoDB", "Tailwind CSS"],
    repo: "#",
    demo: "#",
  },
  {
    title: "Library Management System",
    category: "Web App",
    description:
      "Complete library platform with book management, student login, book issue/return, fine calculation, search, and an admin dashboard.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    repo: "#",
    demo: "#",
  },
  {
    title: "Task Management System",
    category: "Web App",
    description:
      "Task manager with authentication, full CRUD, responsive dashboard, and real-time status tracking for teams and individuals.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    repo: "#",
    demo: "#",
  },
];

import dveinCert from "@/assets/DVein_Intern_certificate.pdf.asset.json";
import edvedhaCert from "@/assets/Edvedha_Intern_Certificate.pdf.asset.json";
import adroitCert from "@/assets/AdroIT_IBM_Intern.pdf.asset.json";

const certificateBaseUrl = "/certificates";

export const CERTIFICATES = [
  {
    title: "Full Stack Web Development",
    issuer: "Certification",
    date: "2024",
    description: "Comprehensive training in frontend, backend, databases, and deployment with hands-on projects.",
    link: "#",
    linkType: "Credential",
  },
  {
    title: "Java Programming",
    issuer: "Certification",
    date: "2023",
    description: "Java fundamentals, object-oriented programming, and real-world application building.",
    link: "#",
    linkType: "Credential",
  },
  {
    title: "AI & Machine Learning",
    issuer: "Certification",
    date: "2024",
    description: "Foundations of Artificial Intelligence and Machine Learning — supervised/unsupervised learning, model training, and evaluation.",
    link: "#",
    linkType: "Credential",
  },
  {
    title: "DVein Web Development Internship",
    issuer: "Internship",
    date: "2024",
    description: "Hands-on internship building responsive web applications and collaborating on real-world development workflows.",
    link: `${certificateBaseUrl}/DVein_Intern_certificate.pdf`,
    linkType: "Proof",
  },
  {
    title: "Edvedha Internship",
    issuer: "Internship",
    date: "2024",
    description: "Industry internship focused on practical software development, teamwork, and delivering functional modules.",
    link: `${certificateBaseUrl}/Edvedha_Intern_Certificate.pdf`,
    linkType: "Proof",
  },
  {
    title: "AdroIT IBM Internship",
    issuer: "Internship",
    date: "2024",
    description: "IBM-backed internship program covering emerging technologies, hands-on labs, and industry-standard practices.",
    link: `${certificateBaseUrl}/AdroIT_IBM_Intern.pdf`,
    linkType: "Proof",
  },
];

export const ACHIEVEMENTS = [
  "No history of arrears throughout the academic program.",
  "Successfully developed multiple Full Stack academic projects.",
  "Designed and developed a professional Personal Portfolio Website.",
  "Built a Helpdesk Management System with secure auth and ticket tracking.",
  "Strong problem-solving and analytical thinking.",
  "Passionate about learning emerging technologies.",
  "Quick learner with excellent communication and teamwork skills.",
];

export const STATS = [
  { label: "Projects Built", value: 8 },
  { label: "Technologies", value: 20 },
  { label: "Certifications", value: 5 },
  { label: "Cups of Coffee", value: 250 },
];

export const CONTACT = {
  email: "revathiarianayagam2005@gmail.com",
  phone: "+91 63807 05059",
  location: "Chennai, Tamil Nadu, India",
  github: "https://github.com/RevathiArianayagam",
  linkedin: "https://www.linkedin.com/in/a-revathi-47ba7b359?utm_source=share_via&utm_content=profile&utm_medium=member_android",
};

export const SOCIAL_ICONS = { Github, Linkedin, Mail, Phone, MapPin };
