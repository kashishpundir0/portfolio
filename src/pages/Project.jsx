import React from "react";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Blog Project",
    description: "A full-featured blog platform built with React & Tailwind.",
    github: "https://github.com/kashishpundir08/Blog",
    live: "#",
    tags: ["React", "Firebase"]
  },
  {
    title: "Gaming Website",
    description: "Interactive gaming dashboard featuring dynamic UI components.",
    github: "https://github.com/kashishpundir08/Gaming-Website",
    live: "#",
    tags: ["JavaScript", "Animation"]
  },
  {
    title: "Snake Game",
    description: "Classic arcade logic built with Vanilla JavaScript and Canvas.",
    github: "https://github.com/kashishpundir08/Snake-Game",
    live: "https://snake-game-kashish.vercel.app/",
    tags: ["Vanilla JS", "Game Logic"]
  },
  {
    title: "Portfolio",
    description: "Cinematic personal site with global video background.",
    github: "https://github.com/kashishpundir08/Portfolio",
    live: "#",
    tags: ["React", "Framer Motion"]
  },
];

const Project = () => {
  return (
    <div className="container mx-auto px-6 lg:px-20">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl lg:text-5xl font-black text-center mb-16 text-white"
      >
        Featured <span className="text-indigo-500">Projects</span>
      </motion.h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-neutral-900/60 backdrop-blur-xl border border-white/5 p-8 rounded-[2.5rem] flex flex-col justify-between"
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-white">{p.title}</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {p.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-xs font-bold rounded-full border border-indigo-500/20 uppercase tracking-tighter">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <a href={p.github} target="_blank" rel="noreferrer" className="flex-1 text-center py-3 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-all font-bold">GitHub</a>
              <a href={p.live} target="_blank" rel="noreferrer" className="flex-1 text-center py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-all font-bold">Live</a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Project;