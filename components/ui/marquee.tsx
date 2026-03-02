"use client";

import { motion } from "framer-motion";

interface MarqueeProps {
    text: string;
}

export function Marquee({ text }: MarqueeProps) {
    // Duplicate text to ensure smooth infinite scroll
    const content = Array(4).fill(text).join(" • ");

    return (
        <div className="bg-accent-gradient text-black py-4 overflow-hidden whitespace-nowrap">
            <div className="flex">
                <motion.div
                    className="flex-shrink-0 text-2xl font-bold uppercase tracking-wider"
                    animate={{ x: "-100%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 40,
                    }}
                >
                    <span className="mx-4">{content}</span>
                </motion.div>
                <motion.div
                    className="flex-shrink-0 text-2xl font-bold uppercase tracking-wider"
                    animate={{ x: "-100%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 40,
                    }}
                >
                    <span className="mx-4">{content}</span>
                </motion.div>
            </div>
        </div>
    );
}
