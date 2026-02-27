import React, { useState, useEffect } from "react";
import myImage from "../assets/myImage.jpg";
import { useNavigate } from "react-router-dom";
import { ExternalLink, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Home = () => {
  const navigate = useNavigate();
  const titles = ["Java Full Stack Developer", "Software Engineer", "Web Developer"];
  const [currentTitle, setCurrentTitle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCurrentTitle((prev) => (prev + 1) % titles.length), 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mx-auto px-6 lg:px-20 min-h-[80vh] flex flex-col-reverse lg:flex-row items-center justify-between gap-16 relative">

      {/* Left Side Content */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center lg:text-left max-w-2xl"
      >
        <motion.span
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm font-bold tracking-widest uppercase mb-6 inline-block"
        >
          Available for Hire
        </motion.span>

        <h1 className="text-5xl lg:text-7xl font-black mb-6 leading-tight">
          I'm <span className="text-indigo-500">Kashish</span> <br /> Pundir
        </h1>

        <div className="h-12 mb-8">
          <AnimatePresence mode="wait">
            <motion.p
              key={titles[currentTitle]}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="text-2xl lg:text-3xl font-bold text-gray-400 italic"
            >
              {titles[currentTitle]}
            </motion.p>
          </AnimatePresence>
        </div>

        <p className="text-lg text-gray-500 mb-10 max-w-lg leading-relaxed">
          Turning complex problems into elegant, high-performance web applications using Java and React.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/project")}
            className="px-8 py-4 bg-indigo-600 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all"
          >
            Explore Projects <ExternalLink size={20} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/contact")}
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
          >
            Get In Touch <ArrowRight size={20} />
          </motion.button>
        </div>
      </motion.div>

      {/* Right Side Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1 }}
        className="relative group"
      >
        <div className="absolute -inset-4 bg-indigo-500/30 blur-3xl rounded-full group-hover:bg-indigo-500/50 transition-all duration-700"></div>
        <img
          src={myImage}
          alt="Kashish Pundir"
          className="relative w-64 h-64 lg:w-[420px] lg:h-[420px] object-cover rounded-[3rem] border-2 border-white/20 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
        />
      </motion.div>
    </div>
  );
};

export default Home;