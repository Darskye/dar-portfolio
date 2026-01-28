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

const card = {
  hidden: {
    opacity: 0,
    y: 16,
    filter: "blur(6px)",
    boxShadow: "0 0 0 rgba(0,0,0,0)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    boxShadow: "0 0 36px rgba(94,231,255,0.16)",
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Contact = () => {
  return (
    <motion.section
      id="contact"
      className="space-y-8"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div variants={item} className="text-xs uppercase tracking-[0.4em] text-ash-400">
        * * *
      </motion.div>
      <motion.div variants={item} className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
            Contact
          </h2>
          <p className="text-lg text-ash-200">
            Collaborations, research, or roles in environmental data + AI — reach
            out to build systems that make compliance more transparent and
            sustainable.
          </p>
        </div>
        <motion.div
          variants={card}
          className="space-y-4 border border-neon-400/20 bg-white/5 px-6 py-6 shadow-[0_0_35px_rgba(94,231,255,0.12)]"
        >
          <a
            href="mailto:darianslalla@gmail.com"
            className="block text-sm uppercase tracking-[0.3em] text-ash-300 transition hover:text-neon-300"
          >
            Email · darianslalla@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/darian-lalla-a1b16311b/"
            target="_blank"
            rel="noreferrer"
            className="block text-sm uppercase tracking-[0.3em] text-ash-300 transition hover:text-neon-300"
          >
            LinkedIn · darian-lalla
          </a>
          <a
            href="https://github.com/Darskye"
            target="_blank"
            rel="noreferrer"
            className="block text-sm uppercase tracking-[0.3em] text-ash-300 transition hover:text-neon-300"
          >
            GitHub · Darskye
          </a>
          <p className="pt-4 text-xs uppercase tracking-[0.4em] text-aqua-400">
            Peace ✌︎
          </p>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Contact;
