import { Container } from "@/components/ui/container";

const images = [
    { src: "/nexus_event_hall_1_1764183197661.png", alt: "Main Hall Event", span: "md:col-span-2 md:row-span-2" },
    { src: "/nexus_event_hall_2_1764183210543.png", alt: "Banquet Setup", span: "md:col-span-1 md:row-span-1" },
    { src: "/nexus_tech_setup_1764183223667.png", alt: "Tech Equipment", span: "md:col-span-1 md:row-span-1" },
    { src: "/nexus_lounge_zone_1764183237061.png", alt: "Lounge Zone", span: "md:col-span-2 md:row-span-1" },
];

export function GalleryGrid() {
    return (
        <section className="py-20 bg-background border-t border-white/10">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {images.map((image, i) => (
                        <div key={i} className={`relative overflow-hidden bg-white/5 group ${image.span} h-[300px] md:h-[400px]`}>
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
