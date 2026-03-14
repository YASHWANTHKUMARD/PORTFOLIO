"use client";

import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { Canvas } from "@react-three/fiber";
import ParticleBackground from "./ParticleBackground";
import { Suspense } from "react";
import { FaPython, FaJs, FaReact, FaAws, FaDocker, FaJava, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiCplusplus } from "react-icons/si";

export default function Hero() {
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        const target = document.querySelector("#projects");
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-[#0B192C] transition-colors duration-300">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0 opacity-50 dark:opacity-80">
                <Canvas camera={{ position: [0, 0, 3] }}>
                    <Suspense fallback={null}>
                        <ParticleBackground />
                    </Suspense>
                </Canvas>
            </div>

            {/* Hero Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-4 inline-block"
                >
                    <span className="px-3 py-1 text-sm font-semibold rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800/50">
                        Available for New Opportunities
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-5xl md:text-7xl font-bold tracking-tight mb-4 font-heading"
                >
                    Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Intelligent Systems</span>
                    <br className="hidden md:block" /> & Scalable Web Experiences
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="mt-4 text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8 font-light"
                >
                    IT student passionate about AI, Machine Learning, and Full Stack Development.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="text-2xl md:text-3xl font-mono text-gray-800 dark:text-gray-200 h-16 flex items-center justify-center space-x-2 mb-10"
                >
                    <span>I build</span>
                    <span className="text-cyan-500 dark:text-cyan-400 font-bold">
                        <Typewriter
                            options={{
                                strings: ['AI Systems.', 'Web Platforms.', 'Intelligent Applications.'],
                                autoStart: true,
                                loop: true,
                                delay: 50,
                                deleteSpeed: 30,
                            }}
                        />
                    </span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <a
                        href="#projects"
                        onClick={handleScroll}
                        className="px-8 py-4 rounded-full bg-[#0B192C] dark:bg-white text-white dark:text-black font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(0,240,255,0.3)] dark:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    >
                        View Projects
                    </a>
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 rounded-full border border-gray-300 dark:border-white/20 bg-white/50 dark:bg-black/50 backdrop-blur-sm text-gray-900 dark:text-white font-semibold hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-300"
                    >
                        Download Resume
                    </a>
                    <a
                        href="#contact"
                        className="px-8 py-4 rounded-full text-gray-600 dark:text-gray-300 hover:text-cyan-500 dark:hover:text-cyan-400 font-medium transition-colors duration-300"
                    >
                        Contact Me <span aria-hidden="true">&rarr;</span>
                    </a>
                </motion.div>

            </div>

            {/* Floating Tech Icons */}
            <div className="absolute inset-0 pointer-events-none z-10 hidden lg:block overflow-hidden">
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[20%] left-[10%] text-6xl text-blue-500/30 dark:text-blue-400/20"
                >
                    <FaPython />
                </motion.div>

                <motion.div
                    animate={{ y: [0, 30, 0], rotate: [0, -15, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-[20%] left-[15%] text-6xl text-yellow-400/30 dark:text-yellow-400/20"
                >
                    <FaJs />
                </motion.div>

                <motion.div
                    animate={{ y: [0, -30, 0], rotate: [0, 20, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute top-[25%] right-[10%] text-6xl text-cyan-400/30 dark:text-cyan-400/20"
                >
                    <FaReact />
                </motion.div>

                <motion.div
                    animate={{ y: [0, 25, 0], rotate: [0, -10, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute bottom-[25%] right-[15%] text-6xl text-green-500/30 dark:text-green-500/20"
                >
                    <SiMongodb />
                </motion.div>

                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                    className="absolute top-[50%] right-[5%] text-6xl text-orange-400/30 dark:text-orange-400/20"
                >
                    <FaAws />
                </motion.div>

                <motion.div
                    animate={{ y: [0, 20, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute top-[15%] right-[25%] text-6xl text-blue-400/30 dark:text-blue-400/20"
                >
                    <FaDocker />
                </motion.div>

                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, -10, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
                    className="absolute top-[60%] left-[5%] text-6xl text-blue-600/30 dark:text-blue-600/20"
                >
                    <SiCplusplus />
                </motion.div>

                <motion.div
                    animate={{ y: [0, 25, 0], rotate: [0, 15, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                    className="absolute top-[40%] right-[15%] text-6xl text-red-500/30 dark:text-red-500/20"
                >
                    <FaJava />
                </motion.div>

                <motion.div
                    animate={{ y: [0, -25, 0], rotate: [0, -15, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                    className="absolute bottom-[10%] left-[40%] text-6xl text-green-600/30 dark:text-green-600/20"
                >
                    <FaNodeJs />
                </motion.div>
            </div>

        </section>
    );
}
