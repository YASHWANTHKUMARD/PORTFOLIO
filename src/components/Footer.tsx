import Link from "next/link";
import { FiHeart } from "react-icons/fi";

export default function Footer() {
    const currentYear = new Date().getFullYear() > 2026 ? new Date().getFullYear() : 2026;

    return (
        <footer className="py-8 bg-white dark:bg-[#0B192C] border-t border-gray-100 dark:border-white/5 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">

                <div className="flex items-center gap-2">
                    <Link href="/" className="text-xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-500">
                        Yashwanth.
                    </Link>
                    <span className="text-gray-400 dark:text-gray-600 hidden sm:inline">|</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        © {currentYear} All rights reserved.
                    </span>
                </div>

                <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                    Built with <FiHeart className="text-red-500 mx-1 animate-pulse" /> using Next.js & Tailwind CSS
                </div>

            </div>
        </footer>
    );
}
