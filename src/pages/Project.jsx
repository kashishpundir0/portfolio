import React from "react";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  { title: "Blog Project", description: "A full-featured blog platform.", github: "#", live: "#", tags: ["React", "Firebase"] },
  { title: "Gaming Website", description: "Interactive gaming dashboard.", github: "#", live: "#", tags: ["JS", "Animation"] },
  { title: "Snake Game", description: "Retro classic game logic.", github: "#", live: "#", tags: ["HTML", "Logic"] },
  { title: "Portfolio", description: "Cinematic personal site.", github: "#", live: "#", tags: ["React", "Framer"] },
];

const Project = () => (
  <div className="container mx-auto px-6">
    <h1 className="text-4xl font-black text-center mb-16 underline decoration-indigo-500 decoration-4 underline-offset-8">Featured Projects</h1>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((p, i) => (
        <motion.div key={i} whileHover={{ y: -10 }} className="bg-neutral-900/80 border border-white/5 p-8 rounded-[2rem] backdrop-blur-md flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-3">{p.title}</h2>
            <p className="text-gray-400 mb-6">{p.description}</p>
            <div className="flex gap-2 mb-8">
              {p.tags.map(t => <span key={t} className="px-3 py-1 bg-white/5 rounded-full text-xs text-indigo-300 font-bold">{t}</span>)}
            </div>
          </div>
          <div className="flex gap-4">
            <a href={p.github} className="flex-1 text-center py-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all border border-white/10">GitHub</a>
            <a href={p.live} className="flex-1 text-center py-3 bg-indigo-600 rounded-xl hover:bg-indigo-500 transition-all font-bold">Live Demo</a>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);
export default Project;