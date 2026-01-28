import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  CircuitBoard,
  Cog,
  Leaf,
  Map,
  PieChart,
  Terminal,
} from "lucide-react";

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

const IconPair = ({ children }) => (
  <div className="relative flex h-16 w-24 items-center justify-center">
    {children}
  </div>
);

const focusAreas = [
  {
    title: "Environmental Data",
    description: "Inventories, trend analysis, and regulatory signal mapping.",
    icon: (
      <IconPair>
        <Leaf className="absolute left-0 h-10 w-10 text-ash-200 icon-sway" />
        <BarChart3 className="absolute right-0 h-10 w-10 text-ash-200 icon-bars" />
      </IconPair>
    ),
  },
  {
    title: "Automation Systems",
    description: "Workflow engines that reduce reporting friction.",
    icon: (
      <IconPair>
        <Cog className="absolute left-0 h-10 w-10 text-ash-200 icon-gear" />
        <Terminal className="absolute right-0 h-9 w-9 text-ash-200 icon-terminal" />
      </IconPair>
    ),
  },
  {
    title: "AI & ML Research",
    description: "Models that surface patterns and accelerate decisions.",
    icon: (
      <IconPair>
        <Brain className="absolute left-0 h-10 w-10 text-ash-200 icon-pulse" />
        <div className="absolute left-10 right-10 top-1/2 h-px -translate-y-1/2 bg-ash-300/40 icon-link">
          <span className="icon-dot" />
        </div>
        <CircuitBoard className="absolute right-0 h-10 w-10 text-ash-200 icon-pulse-alt" />
      </IconPair>
    ),
  },
  {
    title: "Data Visualization",
    description: "Spatial storytelling with compliance heatmaps.",
    icon: (
      <IconPair>
        <Map className="absolute left-0 h-10 w-10 text-ash-200 icon-map" />
        <PieChart className="absolute right-0 h-9 w-9 text-ash-200 icon-pie" />
      </IconPair>
    ),
  },
];

const Focus = () => {
  return (
    <motion.section
      id="focus"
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
          Focus Areas
        </h2>
        <p className="max-w-md text-sm text-ash-300">
          The systems I build live where environment, automation, and AI meet.
        </p>
      </motion.div>
      <motion.div
        variants={item}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {focusAreas.map((area) => (
          <motion.div
            key={area.title}
            variants={item}
            className="group rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_0_35px_rgba(94,231,255,0.12)] transition hover:border-neon-400/50 hover:bg-white/10"
            whileHover={{ scale: 1.01 }}
          >
            <div className="mb-6 flex h-16 w-24 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-ash-200 transition group-hover:text-neon-300">
              {area.icon}
            </div>
            <h3 className="text-lg font-semibold text-white">{area.title}</h3>
            <p className="mt-2 text-sm text-ash-300">{area.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Focus;
