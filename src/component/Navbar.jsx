import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      <div className="backdrop-blur-xl bg-neutral-900/60 border border-white/10 shadow-2xl rounded-3xl px-6 py-4 flex items-center justify-between">
        <motion.div whileHover={{ scale: 1.05 }} className="font-black text-2xl bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent cursor-pointer">
          Kashish.
        </motion.div>

        <ul className="flex gap-6 md:gap-10 font-semibold text-gray-300">
          {['Home', 'About', 'Project', 'Contact'].map((item) => {
            const path = item === 'Home' ? '/home' : `/${item.toLowerCase()}`;
            const isActive = location.pathname === path;
            return (
              <li key={item} className="relative group">
                <Link to={path} className={`hover:text-white transition-colors ${isActive ? 'text-white' : ''}`}>
                  {item}
                </Link>
                {isActive && (
                  <motion.div layoutId="nav-underline" className="absolute -bottom-1 left-0 w-full h-0.5 bg-indigo-500" />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
export default Navbar;