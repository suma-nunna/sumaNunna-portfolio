import { motion } from "framer-motion";
import { FolderGit2, Link2, Mail } from "lucide-react";

const categories = [
  {
    emoji: "🎨",
    title: "Frontend",
    skills: ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS", "Redux", "GraphQL"],
  },
  {
    emoji: "⚙️",
    title: "Backend",
    skills: ["Node.js", "Express", "REST APIs", "Microservices", "Python"],
  },
  {
    emoji: "🗄️",
    title: "Database & Cloud",
    skills: ["PostgreSQL", "MongoDB", "Azure DevOps", "Docker", "CI/CD"],
  },
  {
    emoji: "🛠️",
    title: "Design & Tools",
    skills: ["Figma", "UX Architecture", "Jest", "Cypress", "Git", "Web Vitals"],
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/suma-nunna", icon: FolderGit2 },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sumalatha-nunna/", icon: Link2 },
  { label: "Email", href: "mailto:sumalatha.nnvl@gmail.com", icon: Mail },
];

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 md:px-16 max-w-7xl mx-auto py-20">
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="text-sm uppercase tracking-[0.4em] text-slate-500 mb-4">
          03 // TECH & CONTACT
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
          Let's build something great together.
        </h2>
      </motion.div>

      <motion.div
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4 mb-12"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      >
        {categories.map((category) => (
          <div
            key={category.title}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="text-2xl">{category.emoji}</span>
              <h3 className="text-lg font-semibold text-slate-900">
                {category.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div
        className="rounded-3xl bg-slate-900 text-white p-8 md:p-12 shadow-xl flex flex-col md:flex-row justify-between items-center gap-6"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
      >
        <div className="max-w-2xl">
          <p className="text-lg font-semibold">Have a project in mind or want to talk shop?</p>
          <a
            href="mailto:sumalatha.nnvl@gmail.com"
            className="mt-3 inline-block text-sm text-slate-100 underline underline-offset-4"
          >
            sumalatha.nnvl@gmail.com
          </a>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="mailto:sumalatha.nnvl@gmail.com"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors duration-200 hover:bg-slate-100"
          >
            Send Email
          </a>
          <div className="flex items-center gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                  aria-label={social.label}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="mt-10 text-sm text-slate-500"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
      >
        © 2026 Sumalatha Nunna. Built with React & Tailwind CSS.
      </motion.div>
    </div>
  );
}
