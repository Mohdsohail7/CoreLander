import { motion } from "framer-motion";
import { fadeInUp, containerStagger } from "../utils/motion";

const products = [
  {
    title: "Tactical UAV Systems",
    desc: "Long-endurance drones engineered for real-time reconnaissance and ISR missions.",
    icon: "🛩️",
  },
  {
    title: "Autonomous Flight Stack",
    desc: "AI-powered navigation and decision systems for fully autonomous operations.",
    icon: "🤖",
  },
  {
    title: "Payload Integration",
    desc: "Custom sensor and weapon integration for mission-specific applications.",
    icon: "🎯",
  },
  {
    title: "Ground Control Systems",
    desc: "Secure command stations for mission planning, telemetry, and fleet management.",
    icon: "🛰️",
  },
];

export default function Capabilities() {
  return (
    <section className="py-20 px-6 bg-[#111]">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-3xl font-semibold text-center mb-12 text-accent"
      >
        Capabilities & Products
      </motion.h2>

      <motion.div
        variants={containerStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto"
      >
        {products.map((p, i) => (
          <motion.div
            key={i}
            variants={fadeInUp}
            className="bg-[#1f1f1f] rounded-lg p-6 text-center hover:translate-y-[-5px] transition-transform duration-300 border border-gray-700"
          >
            <div className="text-4xl mb-4">{p.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-400 text-sm">{p.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
