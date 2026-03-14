"use client";

import { motion } from "framer-motion";
import { FiCode, FiCpu, FiBriefcase, FiAward } from "react-icons/fi";
import Background3D from "./Background3D";

const stats = [
    { label: "Projects Built", value: "10+", icon: FiCode },
    { label: "Technologies Learned", value: "15+", icon: FiCpu },
    { label: "Internship Experience", value: "1", icon: FiBriefcase },
    { label: "Certifications", value: "3", icon: FiAward },
];

export default function About() {
    return (
        <section id="about" className="py-24 bg-gray-50 dark:bg-[#0B192C] transition-colors duration-300 relative overflow-hidden">
            <Background3D />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold font-heading mb-4"
                    >
                        About <span className="text-cyan-500">Me</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "80px" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6 text-lg text-gray-600 dark:text-gray-300 font-body"
                    >
                        <p className="leading-relaxed">
                            I am an Information Technology student at <span className="font-semibold text-gray-900 dark:text-white">Thiagarajar College of Engineering</span> with strong interests in software development, artificial intelligence, and scalable web systems.
                        </p>
                        <p className="leading-relaxed">
                            I enjoy building full stack applications, experimenting with machine learning models, and solving real-world problems using modern technology stacks.
                        </p>
                        <p className="leading-relaxed">
                            My goal is to become a developer who builds impactful digital systems combining AI and cloud technologies.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white dark:bg-[#111] p-6 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-cyan-500/10 dark:hover:shadow-cyan-400/10 hover:border-cyan-200 dark:hover:border-cyan-900/50 transition-all duration-300 group"
                            >
                                <stat.icon className="text-3xl text-cyan-500 mb-4 group-hover:scale-110 transition-transform duration-300" />
                                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 font-heading">{stat.value}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
