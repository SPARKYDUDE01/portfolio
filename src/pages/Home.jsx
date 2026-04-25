import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">

      {/* Glow Background */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-30 blur-[140px] rounded-full top-[-150px] left-[-150px]"></div>
      <div className="absolute w-[500px] h-[500px] bg-blue-600 opacity-30 blur-[140px] rounded-full bottom-[-150px] right-[-150px]"></div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6 px-5 py-2 text-sm bg-white/10 border border-white/10 rounded-full backdrop-blur"
      >
        ✨ Open to internships & collaborations
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-6xl font-bold leading-tight"
      >
        Hi, I'm{" "}
        <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-400 text-transparent bg-clip-text">
          Shivanshi Singh
        </span>
      </motion.h1>

      {/* Subtitle */}
      <p className="mt-4 text-gray-400 text-lg">
        Aspiring Software Developer · AI Enthusiast · Problem Solver
      </p>

      {/* Description */}
      <p className="mt-4 text-gray-500 max-w-xl">
        I build intelligent systems and elegant interfaces — combining AI, data,
        and modern web technologies to solve real-world problems.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex gap-4">
        <Link
          to="/projects"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transition"
        >
          View Projects →
        </Link>

        <Link
          to="/contact"
          className="px-6 py-3 rounded-xl bg-black border border-white/10 hover:bg-white/10 transition"
        >
          Contact Me
        </Link>
      </div>

      {/* Simple Social Links */}
      <div className="flex gap-6 mt-10 text-gray-400">
        <a href="https://github.com/SPARKYDUDE01" target="_blank">GitHub</a>
        <a href="https://linkedin.com" target="_blank">LinkedIn</a>
        <a href="mailto:9923103004@mail.jiit.ac.in">Email</a>
      </div>

      {/* Scroll */}
      <div className="absolute bottom-6 text-gray-500 text-sm">
        ↓ Scroll
      </div>
    </section>
  );
}