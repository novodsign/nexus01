"use client";
import React from "react";
import { cn } from "@/lib/utils";

interface GlowingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}

export const GlowingButton = ({
    children,
    className,
    ...props
}: GlowingButtonProps) => {
    return (
        <button
            className={cn(
                "relative group cursor-pointer",
                "px-10 py-4 rounded-full",
                // Base background with gradient
                "bg-gradient-to-b from-[#FFCC00] to-[#FF3366]",
                // Inner shadow for volume/bezel effect
                "shadow-[inset_0px_-4px_4px_0px_rgba(0,0,0,0.2),inset_0px_2px_4px_0px_rgba(255,255,255,0.3)]",
                // Outer glow
                "shadow-[0_0_20px_-5px_rgba(255,51,102,0.5)]",
                // Hover effects
                "transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,51,102,0.7)]",
                className
            )}
            {...props}
        >
            {/* Inner "glass" shine/highlight */}
            <div className="absolute inset-[1px] rounded-full bg-gradient-to-b from-white/20 to-transparent opacity-50 pointer-events-none" />

            {/* Center light source simulation */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-white/20 blur-md rounded-full pointer-events-none" />

            {/* Text content */}
            <span className="relative z-10 text-lg font-bold uppercase tracking-wider text-white drop-shadow-md flex items-center justify-center gap-2">
                {children}
            </span>

            {/* Animated shimmer overlay */}
            <div className="absolute inset-0 rounded-full overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            </div>
        </button>
    );
};
