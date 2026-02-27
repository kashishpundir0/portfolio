import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import Project from './pages/Project';
import About from './pages/About';
import Contact from './pages/Contact';
import Navbar from './component/Navbar';
import { Toaster } from 'react-hot-toast';

function App() {
  const location = useLocation();
  const isWelcomePage = location.pathname === "/";

  return (
    <div className="relative min-h-screen w-full bg-black">

      {/* LAYER 1: THE VIDEO (Bottom Layer) */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className={`w-full h-full object-cover transition-opacity duration-1000 ${isWelcomePage ? 'opacity-60' : 'opacity-30'
            }`}
        >
          <source src="/bg-video.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* LAYER 2: THE CONTENT (Top Layer) */}
      <div className="relative z-10 w-full min-h-screen flex flex-col">
        {!isWelcomePage && <Navbar />}

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Welcome />} />
            <Route path="/home" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/project" element={<PageWrapper><Project /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </div>

      <Toaster position="bottom-right" />
    </div>
  );
}

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.5 }}
    className="pt-32 pb-10 px-4 md:px-10"
  >
    {children}
  </motion.div>
);

export default App;