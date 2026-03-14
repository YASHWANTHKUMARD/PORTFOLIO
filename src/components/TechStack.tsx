"use client";

import { motion, Variants } from "framer-motion";

const skills = [
    {
        category: "Programming Languages",
        items: ["C", "C++", "Java", "Python"],
    },
    {
        category: "Web Development",
        items: ["HTML", "CSS", "JavaScript", "Angular", "MERN Stack"],
    },
    {
        category: "Databases",
        items: ["MongoDB", "MySQL"],
    },
    {
        category: "Tools",
        items: ["GitHub", "Figma", "Firebase", "Canva", "BurpSuite"],
    },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 100 },
    },
};

export default function TechStack() {
    return (
        <section className="py-24 bg-gray-50 dark:bg-[#0B192C] transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold font-heading mb-4 text-gray-900 dark:text-white"
                    >
                        Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Arsenal</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "80px" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            key={skillGroup.category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white dark:bg-[#111] p-8 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-300 group"
                        >
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 font-heading group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                                {skillGroup.category}
                            </h3>
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="flex flex-wrap gap-3"
                            >
                                {skillGroup.items.map((item) => (
                                    <motion.div
                                        key={item}
                                        variants={itemVariants}
                                        className="px-4 py-2 bg-gray-50 dark:bg-[#0B192C] text-gray-800 dark:text-gray-200 rounded-lg text-sm font-medium border border-gray-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all cursor-default"
                                    >
                                        {item}
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
