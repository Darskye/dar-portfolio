import { motion } from "framer-motion";

const workItems = [
  {
    title: "Tier II Data Automation",
    description:
      "Python + SQL tooling to consolidate chemical inventories, compute key quantities, and map hazard classifications for regulatory reporting.",
    tag: "Data Engineering · Regulatory Tech",
  },
  {
    title: "SDS to Structured Data",
    description:
      "Schema and pipeline concept for converting unstructured safety data sheets into normalized records powering analytics + AI.",
    tag: "Data Modeling · ETL · NLP",
  },
  {
    title: "Environmental AI & Automation",
    description:
      "Experiments with LLM workflows that accelerate document search, compliance logic, and automated report preparation.",
    tag: "AI · Automation · Sustainability",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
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
    y: 18,
    filter: "blur(6px)",
    boxShadow: "0 0 0 rgba(0,0,0,0)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    boxShadow: "0 0 34px rgba(94,231,255,0.14)",
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Work = () => {
  return (
    <motion.section
      id="work"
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
          Selected Work
        </h2>
        <p className="max-w-md text-sm text-ash-300">
          A focused set of systems and experiments where environmental data and
          automation meet.
        </p>
      </motion.div>
      <motion.div variants={item} className="divide-y divide-white/10 border border-white/10 bg-white/5">
        {workItems.map((entry, index) => (
          <motion.div
            key={entry.title}
            variants={card}
            className="group grid gap-4 px-6 py-6 transition hover:bg-white/5 md:grid-cols-[auto_1fr] md:items-center"
            whileHover={{ scale: 1.01 }}
          >
            <div className="text-xs uppercase tracking-[0.4em] text-ash-300 transition group-hover:text-neon-300">
              0{index + 1}
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-white">{entry.title}</h3>
              <p className="text-sm text-ash-300">{entry.description}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-neon-300">
                {entry.tag}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Work;
