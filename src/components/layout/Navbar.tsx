"use client";

import { useScroll, useTransform, motion, AnimatePresence } from "framer-motion";
import { Home, User, Briefcase, Mail, Code2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Projects", href: "/projects", icon: Briefcase },
    // { name: "Stack", href: "/stack", icon: Code2 },
    { name: "Contact", href: "/contact", icon: Mail },
];

export function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);

    // Hide nav on scroll down, show on scroll up
    useEffect(() => {
        return scrollY.on("change", (latest) => {
            const previous = scrollY.getPrevious() ?? 0;
            if (latest > previous && latest > 150) {
                setHidden(true);
            } else {
                setHidden(false);
            }
        });
    }, [scrollY]);

    return (
        <>
            {/* Desktop Floating Dock */}
            <motion.header
                className="fixed bottom-8 left-1/2 z-50 hidden -translate-x-1/2 md:block"
                variants={{
                    visible: { y: 0, opacity: 1 },
                    hidden: { y: 100, opacity: 0 },
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.3, ease: "easeInOut" }}
            >
                <nav className="flex items-center gap-2 rounded-full border border-white/10 bg-black/50 p-2 backdrop-blur-xl shadow-lg border-t-white/20">
                    {navItems.map((item) => (
                        <Link key={item.name} href={item.href} className="relative group">
                            <motion.div
                                className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <item.icon size={20} strokeWidth={1.5} />
                                {/* Tooltip */}
                                <span className="absolute -top-10 left-1/2 -translate-x-1/2 scale-0 rounded-md bg-black/80 px-2 py-1 text-xs text-white opacity-0 transition-all group-hover:scale-100 group-hover:opacity-100 backdrop-blur-sm border border-white/10">
                                    {item.name}
                                </span>
                            </motion.div>
                        </Link>
                    ))}
                </nav>
            </motion.header>

            {/* Mobile Bottom Bar */}
            <header className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/80 backdrop-blur-xl md:hidden pb-safe">
                <nav className="flex items-center justify-around p-4 pb-6">
                    {navItems.map((item) => (
                        <Link key={item.name} href={item.href} className="flex flex-col items-center gap-1 text-white/60 transition-colors hover:text-white">
                            <item.icon size={24} strokeWidth={1.5} />
                            <span className="text-[10px] uppercase tracking-wider">{item.name}</span>
                        </Link>
                    ))}
                </nav>
            </header>
        </>
    );
}
