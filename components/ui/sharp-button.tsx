"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import "./star-border.css";

interface SharpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
    speed?: string;
}

export function SharpButton({
    className,
    children,
    speed = "4s",
    ...props
}: SharpButtonProps) {
    return (
        <button
            className={cn(
                "star-border-container relative inline-flex h-[58px] min-w-[200px] p-0 border-0 bg-transparent cursor-pointer group overflow-hidden",
                className
            )}
            style={{
                "--star-color": "rgba(255, 255, 255, 0.8)",
            } as React.CSSProperties}
            {...props}
        >
            {/* Animated Borders */}
            <div
                className="border-gradient-bottom opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    "--anim-duration": speed,
                } as React.CSSProperties}
            ></div>
            <div
                className="border-gradient-top opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    "--anim-duration": speed,
                } as React.CSSProperties}
            ></div>

            {/* Inner Content */}
            <div className="inner-content w-full h-full bg-black text-white hover:bg-neutral-900 transition-all duration-500 flex items-center justify-center font-medium text-xs tracking-[0.2em] uppercase relative z-10">
                <span className="relative z-10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2">
                    {children}
                </span>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            </div>

            {/* Outer Glow on Hover */}
            <div className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
        </button>
    );
}
