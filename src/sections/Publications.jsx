import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Publications = () => {
  return (
    <motion.section
      id="publications"
      className="space-y-8"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        variants={item}
        className="text-xs uppercase tracking-[0.4em] text-ash-400"
      >
        * * *
      </motion.div>
      <motion.div
        variants={item}
        className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
      >
        <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
          Publications
        </h2>
        <p className="max-w-md text-sm text-ash-300">
          Peer-reviewed contributions focused on sensing, IoT, and environmental
          monitoring.
        </p>
      </motion.div>
      <motion.div
        variants={item}
        className="border border-white/10 bg-white/5 px-6 py-6 shadow-[0_0_32px_rgba(94,231,255,0.12)]"
      >
        <p className="text-xs uppercase tracking-[0.35em] text-ash-400">
          Chapter 3 · Cognitive Sensing Technologies and Applications
        </p>
        <h3 className="mt-4 text-xl font-semibold text-white">
          Performance evaluation of cognitive sensor frameworks for IoT
          applications in healthcare and environment monitoring
        </h3>
        <p className="mt-3 text-sm text-ash-300">
          Amitabh Mishra, Darian S. Lalla, and John Compo
        </p>
        <div className="mt-5 flex flex-wrap gap-4 text-xs uppercase tracking-[0.3em]">
          <a
            href="https://doi.org/10.1049/PBCE135E_ch3"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 px-4 py-2 text-ash-300 transition hover:border-neon-400 hover:text-neon-300"
          >
            DOI Link
          </a>
          <a
            href="https://digital-library.theiet.org/doi/10.1049/pbce135e_ch3"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 px-4 py-2 text-ash-300 transition hover:border-neon-400 hover:text-neon-300"
          >
            IET Digital Library
          </a>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Publications;
