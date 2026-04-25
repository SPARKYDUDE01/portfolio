import { motion } from "framer-motion";

export default function Home() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">

      {/* 🌌 Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0f1a] via-[#1a1f3a] to-[#05070f]"></div>

      {/* ✨ Glow Effects */}
      <div className="absolute w-[500px] h-[500px] bg-purple-500/30 blur-[140px] rounded-full top-[-150px] left-[-150px]"></div>
      <div className="absolute w-[500px] h-[500px] bg-blue-500/30 blur-[140px] rounded-full bottom-[-150px] right-[-150px]"></div>

      {/* 🌟 Content */}
      <div className="relative z-10">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 px-4 py-1 text-sm bg-white/10 border border-white/10 rounded-full backdrop-blur text-gray-300"
        >
          ✨ Open to internships & collaborations
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold leading-tight tracking-tight"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-400 text-transparent bg-clip-text">
            Shivanshi Singh
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-gray-400 text-lg md:text-xl"
        >
          Aspiring Software Developer · AI Enthusiast · Problem Solver
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-gray-500 max-w-2xl mx-auto"
        >
          I design and build intelligent systems and elegant interfaces —
          blending AI, data, and modern web technologies to solve real-world problems.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-10 flex gap-4 justify-center flex-wrap"
        >
          <a
            href="/projects"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transition shadow-lg shadow-purple-500/20"
          >
            View Projects →
          </a>

          <a
            href="/contact"
            className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            Contact Me
          </a>
        </motion.div>

        {/* Social Links (Text-based aesthetic) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex gap-8 mt-10 text-sm text-gray-400"
        >
          <a
            href="https://github.com/SPARKYDUDE011"
            target="_blank"
            className="hover:text-white transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            className="hover:text-white transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:9923103004@mail.jiit.ac.in"
            className="hover:text-white transition"
          >
            Email
          </a>
        </motion.div>
      </div>

      {/* ⬇ Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-6 text-gray-500 text-sm"
      >
        ↓ Scroll
      </motion.div>
    </section>
  );
}