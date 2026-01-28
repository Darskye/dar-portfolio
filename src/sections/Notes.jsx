import { motion } from "framer-motion";

const notes = [
  "Why Environmental Compliance is Fundamentally a Data Problem",
  "Automation as a Climate Tool for Reporting Workflows",
  "From Environmental Specialist to Data & AI: A Non-Traditional Path",
];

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
    boxShadow: "0 0 32px rgba(78,231,191,0.14)",
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Notes = () => {
  return (
    <motion.section
      id="notes"
      className="space-y-8"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div variants={item} className="text-xs uppercase tracking-[0.4em] text-ash-400">
        * * *
      </motion.div>
      <motion.div
        variants={item}
        className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
      >
        <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
          Notes
        </h2>
        <p className="max-w-md text-sm text-ash-300">
          Writing at the intersection of environmental compliance, data, and AI.
        </p>
      </motion.div>
      <motion.div variants={item} className="grid gap-4 md:grid-cols-3">
        {notes.map((note) => (
          <motion.div
            key={note}
            variants={card}
            className="border border-white/10 bg-white/5 px-5 py-6 text-sm text-ash-200 transition hover:border-neon-400/40 hover:bg-white/10"
            whileHover={{ scale: 1.02 }}
          >
            <p className="mb-4">{note}</p>
            <span className="text-xs uppercase tracking-[0.3em] text-aqua-400">
              Coming soon
            </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Notes;
