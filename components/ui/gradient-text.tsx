import { cn } from "@/lib/utils";

interface GradientTextProps {
    children: React.ReactNode;
    className?: string;
    colors?: string[];
    animationSpeed?: number;
    showBorder?: boolean;
}

export default function GradientText({
    children,
    className = "",
    colors = ["#C6A386", "#FFFFFF", "#C6A386", "#8B5E3C", "#FFFFFF", "#C6A386"],
    animationSpeed = 8,
    showBorder = false,
}: GradientTextProps) {
    const gradientStyle = {
        backgroundImage: `linear-gradient(to right, ${colors.join(", ")})`,
        animationDuration: `${animationSpeed}s`,
    };

    return (
        <span className={cn("animated-gradient-text", className)}>
            {showBorder && (
                <div className="gradient-overlay" style={gradientStyle}></div>
            )}
            <span className="text-content" style={gradientStyle}>
                {children}
            </span>
        </span>
    );
}
