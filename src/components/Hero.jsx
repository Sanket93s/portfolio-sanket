import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center
      bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 overflow-hidden"
    >
      {/* Animated blur blobs */}
      <div className="absolute w-96 h-96 bg-pink-500/40 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-indigo-500/40 rounded-full blur-3xl bottom-10 right-10"></div>

      <div className="relative z-10 px-6">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold text-white"
        >
          Hi, I’m Sanket 👋
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-4 text-lg md:text-xl text-white/80"
        >
          Full Stack • Java • React Developer
        </motion.p>

        {/* Buttons */}
        <div className="mt-10 flex justify-center items-center gap-6">

          {/* RESUME */}
          <a
            href="/resume.pdf"   // put resume.pdf inside public folder
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-white text-black
                       rounded-full font-semibold hover:scale-105 transition"
          >
            <FaDownload /> Resume
          </a>

          {/* GITHUB */}
          <a
            href="https://github.com/Sanket93s"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-white hover:scale-110 transition"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          {/* LINKEDIN */}
          <a
            href="https://www.linkedin.com/in/sanket-gajbhiye"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-white hover:scale-110 transition"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

        </div>
      </div>
    </section>
  );
}
