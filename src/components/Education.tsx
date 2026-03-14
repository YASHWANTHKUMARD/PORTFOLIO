"use client";

import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

const educationData = [
    {
        institution: "Thiagarajar College of Engineering",
        degree: "B.Tech Information Technology",
        duration: "2023 – 2027",
        score: "CGPA: 7.67",
    },
    {
        institution: "Lakshmi Matriculation Higher Secondary School",
        degree: "12th Grade",
        duration: "Completed",
        score: "91.66%",
    },
    {
        institution: "Lakshmi Matriculation Higher Secondary School",
        degree: "10th Grade",
        duration: "Completed",
        score: "Pass",
    },
];

export default function Education() {
    return (
        <section className="py-24 bg-white dark:bg-[#0B192C] transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold font-heading mb-4 text-gray-900 dark:text-white"
                    >
                        Education & <span className="text-purple-500">Academic Journey</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "80px" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"
                    />
                </div>

                <div className="relative border-l-2 border-purple-200 dark:border-purple-900/30 ml-3 md:ml-0 md:pl-0 pl-8 space-y-12">
                    {educationData.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="relative md:w-1/2 md:pl-10 md:pr-0 md:ml-auto md:even:ml-0 md:even:pr-10 md:even:-left-2 md:odd:border-l-0 md:even:text-right"
                        >
                            {/* Timeline dot */}
                            <div className="absolute -left-[41px] md:-left-3 md:even:left-auto md:even:-right-3 top-1 w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/50 border-4 border-white dark:border-[#050505] shadow-sm flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                            </div>

                            <div className="bg-gray-50 dark:bg-[#111] p-6 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-purple-500/10 dark:hover:shadow-purple-400/10 hover:border-purple-200 dark:hover:border-purple-900/50 transition-all duration-300">
                                <span className="inline-block py-1 px-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-bold mb-4 border border-purple-200 dark:border-purple-800/50">
                                    {item.duration}
                                </span>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 font-heading">
                                    {item.degree}
                                </h3>
                                <h4 className="text-lg text-gray-600 dark:text-gray-300 font-medium mb-3">
                                    {item.institution}
                                </h4>
                                <div className="flex items-center md:justify-end md:even:justify-start gap-2 text-sm text-gray-500 dark:text-gray-400">
                                    <FiCheckCircle className="text-cyan-500" />
                                    <span className="font-semibold text-gray-700 dark:text-gray-200">{item.score}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    {/* Vertical line centering for desktop */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-200 via-purple-300 to-transparent dark:from-purple-900/30 dark:via-purple-800/20 -translate-x-1/2 -z-10"></div>
                </div>
            </div>
        </section>
    );
}
