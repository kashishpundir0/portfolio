import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import videoBg from "../assets/bg-video.mp4";

const Welcome = () => {
    const navigate = useNavigate();

    return (
        <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
            {/* Background Video */}
            <video
                autoPlay loop muted playsInline
                className="absolute z-0 w-full h-full object-cover opacity-50 brightness-[0.4]"
            >
                <source src={videoBg} type="video/mp4" />
            </video>

            {/* Content Overlay */}
            <div className="relative z-10 text-center px-4">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="text-6xl md:text-9xl font-black text-white tracking-tighter mb-10 italic"
                >
                    WELCOME TO <br />
                    <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                        MY WORLD
                    </span>
                </motion.h1>

                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    whileHover={{ scale: 1.1, letterSpacing: "6px", boxShadow: "0px 0px 30px rgba(99, 102, 241, 0.4)" }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => navigate("/home")}
                    className="px-12 py-5 border border-white/30 text-white font-black text-xl rounded-full backdrop-blur-md bg-white/5 hover:bg-white hover:text-black transition-all duration-500 uppercase tracking-widest"
                >
                    Enter Experience
                </motion.button>
            </div>

            {/* Cinematic Vignette */}
            <div className="absolute inset-0 z-5 pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,1)]"></div>
        </div>
    );
};

export default Welcome;