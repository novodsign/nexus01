"use client";

import { useEffect, useRef } from "react";

interface DigitalNoiseProps {
    className?: string;
    color?: string; // Hex color for the noise
    density?: number; // 0 to 1
    speed?: number; // Animation speed
}

export default function DigitalNoise({
    className = "",
    color = "#ffffff",
    density = 0.1,
    speed = 1,
}: DigitalNoiseProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let frameCount = 0;

        const resizeCanvas = () => {
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;
            }
        };

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        const drawNoise = () => {
            frameCount++;
            // Throttle speed
            if (frameCount % Math.max(1, Math.floor(10 / speed)) !== 0) {
                animationFrameId = requestAnimationFrame(drawNoise);
                return;
            }

            const w = canvas.width;
            const h = canvas.height;
            const idata = ctx.createImageData(w, h);
            const buffer32 = new Uint32Array(idata.data.buffer);
            const len = buffer32.length;

            // Parse color
            const r = parseInt(color.slice(1, 3), 16);
            const g = parseInt(color.slice(3, 5), 16);
            const b = parseInt(color.slice(5, 7), 16);

            // Pre-calculate alpha based on density
            // We'll use a random threshold. If random > 1-density, we draw a pixel.

            for (let i = 0; i < len; i++) {
                if (Math.random() < density) {
                    // Random alpha for depth
                    const alpha = Math.floor(Math.random() * 255);
                    // Little Endian: ABGR
                    buffer32[i] = (alpha << 24) | (b << 16) | (g << 8) | r;
                }
            }

            ctx.putImageData(idata, 0, 0);
            animationFrameId = requestAnimationFrame(drawNoise);
        };

        drawNoise();

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [color, density, speed]);

    return (
        <canvas
            ref={canvasRef}
            className={`w-full h-full block ${className}`}
            style={{ opacity: 0.5 }} // Base opacity
        />
    );
}
