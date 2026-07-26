import { motion } from "framer-motion";

const companies = [
  {
    role: "Senior Full-Stack Developer",
    company: "BrightWave Labs",
    period: "2023 - Present",
    bullets: [
      "Led architecture for a scalable SaaS platform used by 200k monthly users.",
      "Improved frontend performance by 35% with optimized React patterns.",
    ],
  },
  {
    role: "Lead Frontend Engineer",
    company: "Atlas Commerce",
    period: "2021 - 2023",
    bullets: [
      "Delivered a design system powering enterprise ecommerce experiences.",
      "Reduced onboarding time by 40% through reusable UI components.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Nova Health",
    period: "2019 - 2021",
    bullets: [
      "Built patient-facing portals with strong accessibility foundations.",
      "Streamlined data flows across frontend and backend services.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Spark Digital",
    period: "2016 - 2019",
    bullets: [
      "Designed responsive web products for early-stage startups.",
      "Implemented CI/CD workflows to accelerate delivery cycles.",
    ],
  },
];

const projects = [
  {
    title: "Marketplace Rebuild",
    context: "BrightWave Labs",
    tagline: "Modernized a multi-tenant commerce platform.",
    tech: ["React", "Node.js", "Postgres"],
    accomplishment: "Increased checkout conversion by 18%.",
  },
  {
    title: "Design System Launch",
    context: "Atlas Commerce",
    tagline: "Created a unified UI library for 30+ products.",
    tech: ["Tailwind", "Storybook", "TypeScript"],
    accomplishment: "Cut feature development time by 25%.",
  },
  {
    title: "Healthcare Dashboard",
    context: "Nova Health",
    tagline: "Developed an analytics portal for providers.",
    tech: ["React", "GraphQL", "D3.js"],
    accomplishment: "Delivered HIPAA-compliant reporting tools.",
  },
  {
    title: "Client Onboarding Flow",
    context: "Spark Digital",
    tagline: "Built an intuitive signup experience.",
    tech: ["Next.js", "Prisma", "Figma"],
    accomplishment: "Boosted activation rates by 22%.",
  },
  {
    title: "Performance Optimization",
    context: "BrightWave Labs",
    tagline: "Stabilized large-scale user traffic bursts.",
    tech: ["Vite", "Redis", "CDN"],
    accomplishment: "Reduced page load time by 45%.",
  },
  {
    title: "Collaborative Workflow",
    context: "Atlas Commerce",
    tagline: "Built cross-team release dashboards.",
    tech: ["React", "Node", "Jest"],
    accomplishment: "Improved release predictability and QA.",
  },
];

export default function Experience() {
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
          02 // EXPERIENCE
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
          Career journey & featured projects.
        </h2>
      </motion.div>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <div className="absolute left-4 top-6 h-full w-px bg-slate-200" />
          <div className="space-y-10">
            {companies.map((company, index) => (
              <div key={company.company} className="relative pl-10">
                <div className="absolute left-[-3px] top-6 h-3 w-3 rounded-full bg-slate-900 ring-8 ring-slate-100" />
                <div className="rounded-3xl border border-slate-200/80 bg-white shadow-sm p-6">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">
                        {company.role}
                      </h3>
                      <p className="text-slate-600 mt-1">{company.company}</p>
                    </div>
                    <span className="mt-3 inline-flex items-center rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 md:mt-0">
                      {company.period}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3 text-slate-600 list-disc list-inside leading-relaxed">
                    {company.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          {projects.map((project) => (
            <div
              key={project.title}
              className="transform rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-3 text-sm uppercase tracking-[0.32em] text-slate-500">
                {project.context}
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                {project.title}
              </h3>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                {project.tagline}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm font-medium text-slate-900">
                {project.accomplishment}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
