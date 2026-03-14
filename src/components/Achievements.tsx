"use client";

import { motion } from "framer-motion";
import { FiAward, FiStar, FiActivity, FiUsers } from "react-icons/fi";

const achievements = [
    {
        title: "Winners in Dept Level HACK-FEST",
        description: "6-hour Hackathon. Built a web app using HTML, CSS, JS, PHP, and Node.js.",
        icon: FiAward,
        color: "cyan"
    },
    {
        title: "3rd Prize in SHARK TANK Event",
        description: "Presented an idea in the cyber security domain.",
        icon: FiAward,
        color: "cyan"
    },
    {
        title: "3rd Prize in ACM Industry Day",
        description: "Poster presentation competition on Data Science and its application.",
        icon: FiAward,
        color: "cyan"
    },
    {
        title: "Finalist in HACK-ODYSSEY",
        description: "24-hour Hackathon held at Kalasalingam University (KARE) by ACM.",
        icon: FiStar,
        color: "purple"
    },
    {
        title: "Special Mentions",
        description: "CODE RELAY (dept level) competition & IDEA FLOW HACKATHON conducted by CSBS dept.",
        icon: FiStar,
        color: "purple"
    },
    {
        title: "National & Regional Hackathons",
        description: "Participant at HACKFEST (National Level), CODE ASTHRAM (Tarcin Robotics), and National Day Hackathon (Thiagarajar Mills).",
        icon: FiActivity,
        color: "blue"
    },
    {
        title: "Department Contests",
        description: "Participated in HackSprint, Codesprint (IT Dept), UI design, and AI Encore contest (CSBS dept).",
        icon: FiActivity,
        color: "blue"
    },
    {
        title: "Academic Competitions",
        description: "Participated in Physics/Math Olympiad, Spell Bee contest, and presented a paper in the Math dept presentation competition.",
        icon: FiActivity,
        color: "blue"
    },
    {
        title: "Sports & Athletics",
        description: "Runners up in Inter-dept CRICKET matches (2023-2024). Participated in badminton and shotput qualifiers.",
        icon: FiActivity,
        color: "orange"
    },
    {
        title: "Volunteering & Leadership",
        description: "Volunteered for IEEE CIS High School program on AI tools. Played a crucial role in volunteering for GBU and Stake25 events conducted by E-Cell, TCE.",
        icon: FiUsers,
        color: "orange"
    }
];

export default function Achievements() {
    return (
        <section id="achievements" className="py-24 bg-gray-50 dark:bg-[#0B192C] transition-colors duration-300 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold font-heading mb-4 text-gray-900 dark:text-white"
                    >
                        Milestones & <span className="text-cyan-500">Achievements</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "80px" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {achievements.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white dark:bg-[#111] p-6 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className={`p-3 inline-block rounded-xl mb-4 bg-${item.color}-50 dark:bg-${item.color}-900/20 text-${item.color}-500 dark:text-${item.color}-400 group-hover:scale-110 transition-transform duration-300`}>
                                <item.icon className="text-2xl" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 font-heading leading-tight group-hover:text-cyan-500 transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
