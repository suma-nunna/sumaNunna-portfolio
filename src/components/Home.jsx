import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code, Briefcase, Mail } from "lucide-react";

export default function Home() {
  const roles = ["Frontend", "FullStack"];
  const roleType = ["Developer", "Engineer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleTypeIndex, setRoleTypeIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [1]);

  const currentRole = roles[roleIndex];
  const currentRoleType = roleType[roleTypeIndex];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const socialLinks = [
    { icon: Code, label: "Github", href: "https://github.com/suma-nunna" },
    {
      icon: Briefcase,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sumalatha-nunna/",
    },
    { icon: Mail, label: "Email", href: "mailto:sumalatha.nnvl@gmail.com" },
  ];

  return (
    <motion.div
      className="min-h-screen flex flex-col justify-center px-6 md:px-16 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Top Section: Title + CTA Button */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-start mb-12 md:mb-20"
        variants={itemVariants}
      >
        {/* Top Left: Main Title */}
        <div>
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-slate-900 tracking-tight leading-none">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentRole}
                className="inline-block overflow-hidden min-w-[10ch]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {currentRole}
              </motion.span>
            </AnimatePresence>
          </h1>
        </div>

        {/* Top Right: CTA Button with Icon */}
        <div className="flex items-center justify-end gap-4 pt-4 md:pt-8">
          <button className="bg-slate-900 text-white rounded-full px-8 py-3 font-medium hover:bg-slate-800 transition-colors duration-200 flex items-center gap-2">
            Projects
          </button>
          <button className="w-12 h-12 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors duration-200 flex items-center justify-center">
            <ArrowUpRight size={20} />
          </button>
        </div>
      </motion.div>

      {/* Middle Section: Intro Text + Second Title */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-center mb-16 md:mb-24"
        variants={itemVariants}
      >
        {/* Mid Left: Intro Paragraph */}
        <div className="max-w-md">
          <p className="text-slate-600 text-lg md:text-xl font-light leading-relaxed">
            My goal is to write{" "}
            <span className="italic font-medium text-slate-900">
              maintainable, clean
            </span>{" "}
            and{" "}
            <span className="italic font-medium text-slate-900">
              understandable code
            </span>{" "}
            to process development was enjoyable.
          </p>
        </div>

        {/* Mid Right: Second Title (Right-aligned) */}
        <div className="text-right">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-slate-900 tracking-tight leading-none">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentRoleType}
                className="inline-block overflow-hidden min-w-[10ch]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {currentRoleType}
              </motion.span>
            </AnimatePresence>
          </h2>
        </div>
      </motion.div>

      {/* Bottom Section: Social Links */}
      <motion.div
        className="flex flex-wrap gap-3 md:gap-4 justify-start md:justify-start"
        variants={itemVariants}
      >
        {socialLinks.map((social) => {
          const Icon = social.icon;
          return (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-slate-300 bg-white/50 text-slate-700 hover:bg-slate-100 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 flex items-center gap-2 hover:border-slate-400"
            >
              <Icon size={16} />
              {social.label}
            </a>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
