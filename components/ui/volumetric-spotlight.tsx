"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface VolumetricSpotlightProps {
    className?: string;
    color?: string;
}

export default function VolumetricSpotlight({
    className,
    color = "#CD7F32", // Bronze default
}: VolumetricSpotlightProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let width = canvas.width;
        let height = canvas.height;

        // Parse color to RGB for manipulation
        const hex2rgb = (hex: string) => {
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            return { r, g, b };
        };
        const rgb = hex2rgb(color);

        // Particles
        const particles: { x: number; y: number; size: number; speed: number; opacity: number }[] = [];
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2,
                speed: Math.random() * 0.5 + 0.1,
                opacity: Math.random() * 0.5,
            });
        }

        // Rays
        const rays: { angle: number; width: number; speed: number; opacity: number; offset: number }[] = [];
        const rayCount = 5;
        for (let i = 0; i < rayCount; i++) {
            rays.push({
                angle: (Math.random() - 0.5) * 0.2, // Slight angle
                width: Math.random() * 100 + 50,
                speed: Math.random() * 0.002 + 0.001,
                opacity: Math.random() * 0.3 + 0.1,
                offset: Math.random() * Math.PI * 2, // Random start phase
            });
        }

        const resizeCanvas = () => {
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;
                width = canvas.width;
                height = canvas.height;
            }
        };

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        let time = 0;

        const render = () => {
            time += 0.01;
            ctx.clearRect(0, 0, width, height);

            // 1. Draw Background Glow (Ambient)
            const gradient = ctx.createRadialGradient(width / 2, -100, 0, width / 2, height / 2, height);
            gradient.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.2)`);
            gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);

            // 2. Draw God Rays
            ctx.save();
            ctx.translate(width / 2, -50); // Origin at top center

            rays.forEach((ray, i) => {
                const currentOpacity = ray.opacity + Math.sin(time + ray.offset) * 0.05;
                const currentAngle = ray.angle + Math.sin(time * 0.5 + ray.offset) * 0.05;

                ctx.save();
                ctx.rotate(currentAngle);

                const rayGradient = ctx.createLinearGradient(0, 0, 0, height * 1.5);
                rayGradient.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Math.max(0, currentOpacity)})`);
                rayGradient.addColorStop(0.5, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Math.max(0, currentOpacity * 0.3)})`);
                rayGradient.addColorStop(1, "rgba(0, 0, 0, 0)");

                ctx.fillStyle = rayGradient;
                ctx.beginPath();
                ctx.moveTo(-ray.width / 2, 0);
                ctx.lineTo(ray.width / 2, 0);
                ctx.lineTo(ray.width * 2, height * 1.5); // Spread out at bottom
                ctx.lineTo(-ray.width * 2, height * 1.5);
                ctx.closePath();
                ctx.fill();

                ctx.restore();
            });
            ctx.restore();

            // 3. Draw Particles (Dust Motes)
            particles.forEach((p) => {
                p.y -= p.speed;
                p.x += Math.sin(time + p.y * 0.01) * 0.2; // Slight drift

                if (p.y < 0) {
                    p.y = height;
                    p.x = Math.random() * width;
                }

                const flicker = Math.random() * 0.2 + 0.8;
                ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity * flicker})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [color]);

    return (
        <div className={cn("relative w-full h-full overflow-hidden bg-black", className)}>
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

            {/* Vignette Overlay for cinematic feel */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />

            {/* Noise Overlay */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')] pointer-events-none mix-blend-overlay" />
        </div>
    );
}
