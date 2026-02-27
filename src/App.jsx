import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import Project from './pages/Project';
import About from './pages/About';
import Contact from './pages/Contact';
import Navbar from './component/Navbar';
import videoBg from "./assets/bg-video.mp4";
import { Toaster } from 'react-hot-toast';

function App() {
  const location = useLocation();
  const isWelcomePage = location.pathname === "/";

  return (
    <main className='relative min-h-screen w-full bg-neutral-950 text-white overflow-x-hidden'>

      {/* 🎬 GLOBAL VIDEO BACKGROUND - Plays on every page */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          key="global-video" // Keeps video playing during route changes
          className={`w-full h-full object-cover transition-all duration-1000 ${isWelcomePage ? 'opacity-60 brightness-[0.6]' : 'opacity-30 brightness-[0.4]'
            }`}
        >
          <source src={videoBg} type="video/mp4" />
        </video>
        {/* Dark Gradient Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none"></div>
      </div>

      {!isWelcomePage && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Welcome />} />
          <Route path="/home" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
          <Route path="/project" element={<PageWrapper><Project /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          <Route path="*" element={<Welcome />} />
        </Routes>
      </AnimatePresence>

      <Toaster position="bottom-right" />
    </main>
  );
}

// Cinematic transition wrapper
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
    exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
    transition={{ duration: 0.8, ease: "easeInOut" }}
    className="pt-24 min-h-screen"
  >
    {children}
  </motion.div>
);

export default App;