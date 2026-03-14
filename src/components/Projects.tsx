"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiFolder, FiCheck } from "react-icons/fi";
import Background3D from "./Background3D";

const projectsData = [
    {
        title: "Campus_Share",
        description: "An app for sharing study materials for students.",
        features: ["Study material sharing", "Student collaboration", "Document management"],
        tech: ["Kotlin"],
        github: "https://github.com/YASHWANTHKUMARD/Campus_Share",
        demo: "#",
        color: "purple"
    },
    {
        title: "Radar Warner Receiver",
        description: "A Radar Warning Receiver (RWR) radar signal classification system developed using a combination of conventional machine learning algorithms and modern ensemble-based classifiers.",
        features: ["Signal processing", "Emitter classification", "Machine learning", "Ensemble models"],
        tech: ["Jupyter Notebook", "Python", "Machine Learning"],
        github: "https://github.com/YASHWANTHKUMARD/Radar_Warner_Receiver",
        demo: "#",
        color: "cyan"
    },
    {
        title: "RAG LLM Framework",
        description: "AI ChatBOT for Bengaluru using RAG (Retrieval Augmented Generation).",
        features: ["Retrieval Augmented Generation", "LLM Integration", "Conversational AI"],
        tech: ["Python", "AI", "LLM"],
        github: "https://github.com/YASHWANTHKUMARD/RAG-LLM-Framework",
        demo: "#",
        color: "purple"
    },
    {
        title: "Sentimental Analysis NLP",
        description: "This project focuses on analyzing public opinions on social media platforms using Natural Language Processing (NLP) techniques in Python.",
        features: ["Social media analytics", "Opinion mining", "Textual data collection"],
        tech: ["Python", "NLP"],
        github: "https://github.com/YASHWANTHKUMARD/Sentimental-analysis-NLP-Social-media-anaytics-",
        demo: "#",
        color: "cyan"
    },
    {
        title: "DataScience Project",
        description: "Retail Sales Data Analysis and Prediction project using Python. Performs data preprocessing, exploratory data analysis, correlation and covariance study, and visualization.",
        features: ["Data preprocessing", "Exploratory data analysis", "Heatmaps and scatterplots"],
        tech: ["Python", "Data Science"],
        github: "https://github.com/YASHWANTHKUMARD/DataScience-Project",
        demo: "#",
        color: "purple"
    },
    {
        title: "Attendance Monitoring System",
        description: "A full stack web application that manages student attendance with advanced filtering, analytics dashboards, and export features.",
        features: ["PDF and Excel exports", "Smart filtering system", "Course analytics", "Modern UI dashboard"],
        tech: ["TypeScript", "JavaScript", "CSS", "Supabase"],
        github: "https://github.com/YASHWANTHKUMARD",
        demo: "#",
        color: "cyan"
    },
    {
        title: "Currency Converter",
        description: "A simple currency converter platform that converts INR to American dollar using React.js for frontend and external API for rate conversion.",
        features: ["Real-time conversion", "API integration", "Responsive UI"],
        tech: ["React.js", "API"],
        github: "https://github.com/YASHWANTHKUMARD/Currency-converter",
        demo: "#",
        color: "purple"
    },
    {
        title: "Stress Monitoring System",
        description: "INGENIUM stress monitoring system. Monitors physiological or self-reported stress levels.",
        features: ["Stress tracking", "Data collection", "Monitoring dashboard"],
        tech: ["HTML"],
        github: "https://github.com/YASHWANTHKUMARD/INGENIUM-stress_monitoring_system",
        demo: "#",
        color: "cyan"
    },
    {
        title: "Weather Information Platform",
        description: "Web application that fetches real-time weather data using OpenWeatherMap API.",
        features: ["Search weather by city", "Temperature display", "Humidity information", "Wind speed data"],
        tech: ["AngularJS", "ExpressJS", "NodeJS"],
        github: "https://github.com/YASHWANTHKUMARD",
        demo: "#",
        color: "purple"
    }
];

export default function Projects() {
    const [filter, setFilter] = useState("All");

    // Minimal filter logic since there are only 2 projects now, but prepared for more.
    const filteredProjects = projectsData.filter((project) =>
        filter === "All" || project.tech.includes(filter)
    );

    return (
        <section id="projects" className="py-24 bg-white dark:bg-[#0B192C] transition-colors duration-300 relative overflow-hidden">
            <Background3D />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="w-full md:w-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-5xl font-bold font-heading mb-4 text-gray-900 dark:text-white"
                        >
                            Featured <span className="text-cyan-500">Projects</span>
                        </motion.h2>
                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            whileInView={{ opacity: 1, width: "80px" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                        />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex gap-2 flex-wrap"
                    >
                        {["All", "TypeScript", "AngularJS", "NodeJS"].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === f
                                    ? "bg-gray-900 dark:bg-white text-white dark:text-black shadow-md"
                                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <AnimatePresence>
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.title}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5 }}
                                className="group relative bg-gray-50 dark:bg-[#111] rounded-2xl border border-gray-100 dark:border-white/5 overflow-hidden flex flex-col h-full hover:shadow-xl transition-all duration-500"
                            >
                                {/* Top decorative bar */}
                                <div className={`h-2 w-full bg-gradient-to-r ${project.color === 'cyan' ? 'from-cyan-400 to-blue-500' : 'from-purple-400 to-pink-500'
                                    }`}></div>

                                <div className="p-8 flex-1 flex flex-col">
                                    <div className="flex justify-between items-center mb-6">
                                        <FiFolder className={`text-5xl opacity-20 dark:opacity-30 ${project.color === 'cyan' ? 'text-cyan-500' : 'text-purple-500'}`} />
                                        <div className="flex gap-4">
                                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full">
                                                <FiGithub size={22} />
                                            </a>
                                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full">
                                                <FiExternalLink size={22} />
                                            </a>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed flex-1">
                                        {project.description}
                                    </p>

                                    <div className="mb-6 space-y-2">
                                        {project.features.map((feature, i) => (
                                            <div key={i} className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
                                                <FiCheck className={`mt-1 flex-shrink-0 ${project.color === 'cyan' ? 'text-cyan-500' : 'text-purple-500'}`} />
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap gap-3 mt-auto pt-6 border-t border-gray-100 dark:border-white/10">
                                        {project.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-xs font-mono font-semibold tracking-wider text-gray-500 dark:text-gray-400"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
