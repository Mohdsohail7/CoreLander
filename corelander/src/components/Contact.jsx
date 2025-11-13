import { motion } from "framer-motion";
import { fadeInUp } from "../utils/motion";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-[#111] text-center">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-3xl font-semibold mb-8 text-accent"
      >
        Contact Us
      </motion.h2>

      <motion.form
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-lg mx-auto space-y-4"
      >
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded bg-charcoal border border-gray-700 text-white focus:border-accent outline-none"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded bg-charcoal border border-gray-700 text-white focus:border-accent outline-none"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full p-3 rounded bg-charcoal border border-gray-700 text-white focus:border-accent outline-none"
        />
        <button className="bg-accent text-black font-semibold py-3 px-8 rounded-md hover:bg-orange-500 transition-all">
          Send Message
        </button>
      </motion.form>
    </section>
  );
}
