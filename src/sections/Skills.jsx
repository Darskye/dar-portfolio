import { motion } from "framer-motion";

const skillsPrimary = [
  { name: "Python", icon: "Py", accent: "rgba(78,231,191,0.25)" },
  { name: "SQL", icon: "SQL", accent: "rgba(94,231,255,0.25)" },
  { name: "Tableau", icon: "Tb", accent: "rgba(124,172,255,0.25)" },
  { name: "Excel", icon: "XL", accent: "rgba(129,255,188,0.25)" },
  { name: "Pandas", icon: "Pd", accent: "rgba(160,150,255,0.25)" },
  { name: "NumPy", icon: "Np", accent: "rgba(120,180,255,0.25)" },
  { name: "PostgreSQL", icon: "Pg", accent: "rgba(120,160,255,0.25)" },
  { name: "Power BI", icon: "BI", accent: "rgba(255,210,120,0.25)" },
];

const skillsSecondary = [
  { name: "Scikit-learn", icon: "ML", accent: "rgba(255,200,130,0.25)" },
  { name: "TensorFlow", icon: "TF", accent: "rgba(255,170,120,0.25)" },
  { name: "OpenAI", icon: "AI", accent: "rgba(120,255,230,0.25)" },
  { name: "Airflow", icon: "AF", accent: "rgba(140,220,255,0.25)" },
  { name: "dbt", icon: "db", accent: "rgba(255,140,140,0.25)" },
  { name: "Snowflake", icon: "SF", accent: "rgba(180,230,255,0.25)" },
  { name: "GitHub", icon: "GH", accent: "rgba(170,170,190,0.25)" },
  { name: "Automation", icon: "Au", accent: "rgba(120,255,190,0.25)" },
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
    boxShadow: "0 0 30px rgba(94,231,255,0.12)",
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const SkillBadge = ({ name, icon, accent }) => (
  <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-ash-200">
    <span
      className="grid h-8 w-8 place-items-center rounded-full text-[10px] font-semibold text-ash-100"
      style={{ background: accent }}
    >
      {icon}
    </span>
    <span className="whitespace-nowrap">{name}</span>
  </div>
);

const MarqueeRow = ({ items, reverse }) => (
  <div className="marquee-track">
    <div className={`marquee ${reverse ? "marquee-reverse" : ""}`}>
      {[...items, ...items].map((skill, index) => (
        <SkillBadge
          key={`${skill.name}-${index}`}
          name={skill.name}
          icon={skill.icon}
          accent={skill.accent}
        />
      ))}
    </div>
  </div>
);

const Skills = () => {
  return (
    <motion.section
      id="skills"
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
          Skills & Tools
        </h2>
        <p className="max-w-md text-sm text-ash-300">
          Data, analytics, and AI tooling across environmental reporting and
          automation pipelines.
        </p>
      </motion.div>
      <motion.div variants={card} className="space-y-5">
        <MarqueeRow items={skillsPrimary} />
        <MarqueeRow items={skillsSecondary} reverse />
      </motion.div>
    </motion.section>
  );
};

export default Skills;
