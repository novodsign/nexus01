import Image from "next/image";
import { cn } from "@/lib/utils";

const galleryImages = [
    {
        src: "/nexus_event_hall_1_1764183197661.png",
        alt: "Main Event Hall",
    },
    {
        src: "/nexus_lounge_zone_1764183237061.png",
        alt: "Lounge Zone",
    },
    {
        src: "/nexus_tech_setup_1764183223667.png",
        alt: "Tech Setup",
    },
    {
        src: "/nexus_event_hall_2_1764183210543.png",
        alt: "Event Hall Perspective",
    },
];

export function HeroGallery({ className }: { className?: string }) {
    // Split images into two columns
    const column1 = [galleryImages[0], galleryImages[2]];
    const column2 = [galleryImages[1], galleryImages[3]];

    // Duplicate for seamless loop (2 sets for 50% translation)
    const col1Display = [...column1, ...column1];
    const col2Display = [...column2, ...column2];

    return (
        <div className={cn("grid grid-cols-2 gap-4 h-full overflow-hidden", className)}>
            {/* Column 1 - Scrolls Up */}
            <div className="relative h-full overflow-hidden">
                <div className="animate-scroll-vertical flex flex-col gap-4">
                    {col1Display.map((image, index) => (
                        <div
                            key={`col1-${index}`}
                            className="relative overflow-hidden group w-full aspect-[3/4] rounded-lg"
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Column 2 - Scrolls Up (Slower or Offset) */}
            <div className="relative h-full overflow-hidden pt-12">
                <div className="animate-scroll-vertical flex flex-col gap-4" style={{ animationDuration: '25s' }}>
                    {col2Display.map((image, index) => (
                        <div
                            key={`col2-${index}`}
                            className="relative overflow-hidden group w-full aspect-[3/4] rounded-lg"
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
