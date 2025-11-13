import { motion, useMotionValue, useTransform } from "framer-motion";
import { fadeInUp } from "../utils/motion";
import droneImg from "../assets/drone.svg";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const dots = Array.from({ length: 20 });
  const containerRef = useRef(null);

  // Track mouse movement only on desktop
  const [isParallaxEnabled, setIsParallaxEnabled] = useState(true);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Motion transforms for desktop parallax
  const rotateX = useTransform(y, [-200, 200], [8, -8]);
  const rotateY = useTransform(x, [-200, 200], [-8, 8]);
  const droneX = useTransform(x, [-200, 200], [-15, 15]);
  const droneY = useTransform(y, [-200, 200], [-10, 10]);
  const textX = useTransform(x, [-200, 200], [-8, 8]);
  const textY = useTransform(y, [-200, 200], [-6, 6]);
  const bgX = useTransform(x, [-200, 200], [5, -5]);
  const bgY = useTransform(y, [-200, 200], [5, -5]);

  useEffect(() => {
    // Disable parallax for mobile or touch devices
    const isTouch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(pointer: coarse)").matches;

    if (isTouch || window.innerWidth < 768) {
      setIsParallaxEnabled(false);
      return;
    }

    const handleMouseMove = (e) => {
      const rect = containerRef.current.getBoundingClientRect();
      const offsetX = e.clientX - rect.left - rect.width / 2;
      const offsetY = e.clientY - rect.top - rect.height / 2;
      x.set(offsetX);
      y.set(offsetY);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    const node = containerRef.current;
    node.addEventListener("mousemove", handleMouseMove);
    node.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      node.removeEventListener("mousemove", handleMouseMove);
      node.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [x, y]);

  return (
    <motion.section
      ref={containerRef}
      style={
        isParallaxEnabled
          ? { rotateX, rotateY }
          : { rotateX: 0, rotateY: 0 }
      }
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-[radial-gradient(ellipse_at_top,#1f1f1f,#0c0c0c)] perspective-[1000px]"
    >
      {/* Background overlay */}
      <motion.div
        style={isParallaxEnabled ? { x: bgX, y: bgY } : {}}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607962837350-df048abece9d?auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center z-0"
      ></motion.div>

      {/* Radar dots */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {dots.map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 bg-accent/40 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 20 - 10],
              x: [0, Math.random() * 20 - 10],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Drone (floating + parallax) */}
      <motion.img
        src={droneImg}
        alt="VyomGarud Drone"
        style={isParallaxEnabled ? { x: droneX, y: droneY } : {}}
        className="w-48 md:w-64 lg:w-72 z-10 mb-10 select-none opacity-90 pointer-events-none"
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Text + CTA (front layer) */}
      <motion.h1
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        style={isParallaxEnabled ? { x: textX, y: textY } : {}}
        className="text-5xl md:text-7xl font-bold z-20 mb-4"
      >
        Vyom<span className="text-accent">Garud</span>
      </motion.h1>

      <motion.p
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.3 }}
        style={isParallaxEnabled ? { x: textX, y: textY } : {}}
        className="text-lg md:text-2xl z-20 mb-8 text-gray-300 max-w-2xl"
      >
        Precision in the Sky — Military-Grade UAV Systems for the Future Battlefield
      </motion.p>

      <motion.a
        href="#contact"
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.6 }}
        style={isParallaxEnabled ? { x: textX, y: textY } : {}}
        className="z-20 bg-accent text-black font-semibold py-3 px-8 rounded-md hover:bg-orange-500 transition-all"
      >
        Get in Touch
      </motion.a>

      {/* Cinematic gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0c0c0c] to-transparent z-30 pointer-events-none"></div>
    </motion.section>
  );
}
