import { motion } from "framer-motion";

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

const About = () => {
  return (
    <motion.section
      id="about"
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
        className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]"
      >
        <div className="space-y-4">
          <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
            About
          </h2>
          <p className="text-lg text-ash-200">
            I hold a bachelor&apos;s in Environmental Science and Sustainable
            Technology and a master&apos;s in Data Science. My work blends a love
            for innovation, technology, and the environment into systems that
            make complex compliance workflows clearer and more actionable.
          </p>
        </div>
        <div className="space-y-4 text-sm text-ash-300">
          <p>
            My name is Darian Lalla. The main areas of specialization that I
            take an interest in include data science, data engineering, and
            automation. I am fascinated by how data can be transformed into
            meaningful insights to inform decisions, solve complex problems,
            develop helpful recommendations, and streamline processes.
          </p>
          <p>
            My pursuit of information and data science has been fueled by
            curiosity and a passion for turning data into knowledge that drives
            sustainable outcomes.
          </p>
        </div>
      </motion.div>
      <motion.blockquote
        variants={item}
        className="border-l border-neon-400/40 pl-6 text-sm uppercase tracking-[0.28em] text-ash-300"
      >
        "Without data, you&apos;re just another person with an opinion." — W.
        Edwards Deming
      </motion.blockquote>
    </motion.section>
  );
};

export default About;
