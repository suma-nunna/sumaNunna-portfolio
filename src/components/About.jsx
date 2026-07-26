import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen px-6 md:px-16 max-w-7xl mx-auto py-20 flex items-center">
      <motion.div
        className="w-full"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-500 mb-4">
            01 // ABOUT ME
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
            Building digital products with purpose & precision.
          </h2>
        </div> */}

        <div className="grid gap-10 md:grid-cols-[1.7fr_1fr] items-start">
          <div className="space-y-6 text-slate-600 text-base md:text-lg leading-relaxed">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-500 mb-4">
              01 // ABOUT ME
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Building digital products with purpose & precision.
            </h2>
            <p>
              Hello! I’m Sumalatha Nunna, a Full-Stack Developer with over 8
              years of experience building web applications that scale—from
              agile startups to enterprise systems for global brands. For me,
              development is where engineering meets product design; I care
              deeply about crafting clean architectures, high-performance UIs,
              and seamless digital experiences.
            </p>
            <p>
              I thrive on converting complex business logic into intuitive,
              accessible software. Whether it's architecting scalable
              client-side systems, designing robust frontend patterns, or
              collaborating across teams to ship quality code, my focus is
              always on building web solutions that last.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <motion.div
              className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              <p className="text-2xl">⚡</p>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                Scalable Architecture
              </h3>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                Modular, maintainable client-side patterns.
              </p>
            </motion.div>

            <motion.div
              className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            >
              <p className="text-2xl">🎨</p>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                User-Centric UX
              </h3>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                Crafting accessible, high-performance, and intuitive interfaces.
              </p>
            </motion.div>

            <motion.div
              className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            >
              <p className="text-2xl">🧪</p>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                Engineering Quality
              </h3>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                Clean code principles, testing, and continuous delivery.
              </p>
            </motion.div>

            <motion.div
              className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            >
              <p className="text-2xl">🤝</p>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                Team Collaboration
              </h3>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                Working closely with design, product, and backend teams.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
