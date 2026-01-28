import { motion } from "framer-motion";
import WebGLName from "../components/WebGLName.jsx";

const Hero = () => {
  return (
    <motion.section
      id="top"
      className="flex min-h-[90vh] flex-col justify-center gap-10 pt-10"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-6 text-xs uppercase tracking-[0.4em] text-ash-300">
          <span>Environmental Data · Automation · AI</span>
          <span className="text-neon-400">Currently Exploring 2026</span>
        </div>
        <div className="-mx-4 md:-mx-10">
          <WebGLName />
        </div>
      </div>
      <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <p className="text-lg text-ash-200 md:text-xl">
          Darian Lalla is an environmental specialist shaping data-driven
          compliance systems. He translates regulatory complexity into elegant
          automation, analytics, and AI workflows for more sustainable outcomes.
        </p>
        <div className="hidden md:flex">
          <div className="relative h-[360px] w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_0_35px_rgba(94,231,255,0.12)]">
            <img
              src="/images/darian.jpg"
              alt="Darian Lalla portrait"
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(140deg,rgba(7,8,12,0.2),rgba(7,8,12,0.75))]" />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.35em] text-ash-300">
        <a
          href="#work"
          className="rounded-full border border-white/10 px-5 py-2 transition hover:border-neon-400 hover:text-neon-300"
        >
          View Work
        </a>
        <a
          href="#contact"
          className="rounded-full border border-neon-400/60 bg-neon-400/10 px-5 py-2 text-neon-200 shadow-glow transition hover:translate-y-[-1px]"
        >
          Start a Conversation
        </a>
      </div>
      <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.5em] text-ash-400">
        <span>Scroll</span>
        <span className="h-px w-20 bg-white/20" />
      </div>
    </motion.section>
  );
};

export default Hero;
