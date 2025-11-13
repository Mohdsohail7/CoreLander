import { motion } from "framer-motion";
import { fadeInUp } from "../utils/motion";

export default function About() {
  return (
    <section className="py-20 px-6 text-center bg-charcoal">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-3xl font-semibold mb-6 text-accent"
      >
        About VyomGarud
      </motion.h2>

      <motion.p
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-gray-300 text-lg"
      >
        VyomGarud is an advanced UAV and autonomous systems company dedicated to delivering
        cutting-edge aerial platforms built with precision engineering and military-grade reliability.
        We empower defense and industrial clients with unmatched aerial intelligence, autonomy,
        and mission-ready performance.
      </motion.p>
    </section>
  );
}
