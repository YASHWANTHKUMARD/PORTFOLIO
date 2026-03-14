"use client";

import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";

const certifications = [
    {
        title: "Introduction to Industry 4.0 and Industrial IoT",
        issuer: "NPTEL",
        color: "cyan"
    },
    {
        title: "AWS Batch on Cloud Computing",
        issuer: "AWS",
        color: "orange"
    },
    {
        title: "Networking Basics",
        issuer: "Cisco Networking Academy",
        color: "blue"
    }
];

export default function Certifications() {
    return (
        <section className="py-24 bg-white dark:bg-[#0B192C] transition-colors duration-300 relative overflow-hidden">

            {/* Decorative background elements */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold font-heading mb-4 text-gray-900 dark:text-white"
                    >
                        Licenses & <span className="text-cyan-500">Certifications</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "80px" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15, type: "spring" }}
                            className="bg-gray-50 dark:bg-[#111] rounded-2xl p-8 border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group"
                        >
                            <div className={`absolute top-0 left-0 w-1 h-full bg-${cert.color}-500 transition-all duration-300 group-hover:w-full group-hover:opacity-5`}></div>

                            <div className="flex flex-col h-full relative z-10">
                                <FiAward className={`text-4xl mb-6 ${cert.color === 'cyan' ? 'text-cyan-500' : cert.color === 'orange' ? 'text-orange-500' : 'text-blue-500'}`} />
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 font-heading leading-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                                    {cert.title}
                                </h3>
                                <p className="text-gray-500 dark:text-gray-400 font-medium mt-auto pt-4 flex items-center gap-2">
                                    <span className="w-4 h-[1px] bg-gray-300 dark:bg-gray-600"></span>
                                    {cert.issuer}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
