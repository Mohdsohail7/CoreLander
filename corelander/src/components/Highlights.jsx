import { motion } from "framer-motion";
import { fadeInUp, containerStagger } from "../utils/motion";

const highlights = [
  "MIL-STD Compliant Systems",
  "AI-Driven Autonomy & Targeting",
  "Endurance Beyond 24 Hours",
];

export default function Highlights() {
  return (
    <section className="py-16 bg-charcoal px-6 text-center">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-3xl font-semibold text-accent mb-8"
      >
        Key Highlights
      </motion.h2>

      <motion.ul
        variants={containerStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col md:flex-row justify-center items-center gap-6 text-gray-300 text-lg"
      >
        {highlights.map((h, i) => (
          <motion.li
            key={i}
            variants={fadeInUp}
            className="border border-gray-700 rounded-md px-6 py-3 hover:border-accent transition-all"
          >
            {h}
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
