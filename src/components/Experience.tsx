"use client";

import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar } from "react-icons/fi";

const experienceData = [
    {
        role: "Research Intern",
        company: "DRDO – Defence Research and Development Organisation",
        date: "Nov 2025 – Jan 2026",
        description: "Worked on Radar Warning Receiver signal processing and emitter classification using machine learning.",
        technologies: ["Python", "NumPy", "Pandas", "Scikit-learn", "Qiskit", "PCA", "Matplotlib"],
    },
    {
        role: "Computer Vision Intern",
        company: "Inlab Internship",
        date: "2024",
        description: "Developed an automated Vehicle Parking System utilizing OpenCV for real-time video processing and object detection.",
        technologies: ["Python", "OpenCV", "Computer Vision", "Machine Learning"],
    },
    {
        role: "Web Development Intern",
        company: "Inlab Internship",
        date: "2023",
        description: "Built responsive and interactive web applications from scratch, focusing on front-end user experience and dynamic interfaces.",
        technologies: ["HTML", "CSS", "JavaScript", "Frontend Development"],
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 bg-gray-50 dark:bg-[#0B192C] transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold font-heading mb-4 text-gray-900 dark:text-white"
                    >
                        Professional <span className="text-blue-500">Experience</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "80px" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"
                    />
                </div>

                <div className="max-w-4xl mx-auto space-y-8">
                    {experienceData.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-white dark:bg-[#111] rounded-2xl p-8 border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-400/10 transition-all duration-300 relative overflow-hidden group"
                        >
                            {/* Decorative gradient blur background */}
                            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full bg-blue-500/10 dark:bg-blue-400/10 blur-3xl group-hover:bg-blue-500/20 dark:group-hover:bg-blue-400/20 transition-colors duration-500 pointer-events-none"></div>

                            <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 relative z-10">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl mt-1">
                                        <FiBriefcase className="text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1 font-heading">
                                            {exp.role}
                                        </h3>
                                        <h4 className="text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">
                                            {exp.company}
                                        </h4>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm font-medium mt-4 md:mt-2 backdrop-blur-sm bg-white/50 dark:bg-black/50 px-4 py-2 rounded-full border border-gray-100 dark:border-white/5">
                                    <FiCalendar />
                                    <span>{exp.date}</span>
                                </div>
                            </div>

                            <div className="pl-0 md:pl-16 relative z-10 text-gray-600 dark:text-gray-300">
                                <p className="mb-6 leading-relaxed">
                                    {exp.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {exp.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
