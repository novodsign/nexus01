import { Container } from "@/components/ui/container";

const equipment = [
    {
        category: "Звук",
        items: [
            { name: "Профессиональная акустическая система L-Acoustics", image: "/images/tech/lacoustics.png" },
            { name: "Цифровой микшерный пульт Yamaha CL5", image: "/images/tech/yamaha.png" },
            { name: "Беспроводные микрофоны Sennheiser", image: "/images/tech/sennheiser.png" },
            { name: "DJ-оборудование Pioneer CDJ-3000", image: "/images/tech/pioneer.png" },
            { name: "Мониторная система для артистов", image: "/images/tech/monitor.png" }
        ]
    },
    {
        category: "Свет",
        items: [
            { name: "Интеллектуальные световые приборы Clay Paky", image: "/images/tech/claypaky.png" },
            { name: "LED-прожекторы с полным спектром RGBW", image: "/images/tech/rgbw.png" },
            { name: "Дым-машины и хейзеры для спецэффектов", image: "/images/tech/rgbw.png" },
            { name: "Стробоскопы и лазерные установки", image: "/images/tech/claypaky.png" },
            { name: "Система управления светом GrandMA", image: "/images/tech/yamaha.png" }
        ]
    },
    {
        category: "Видео",
        items: [
            { name: "Светодиодный экран 12×4 м (P3.9)", image: "/images/tech/monitor.png" },
            { name: "Проекционное оборудование 4K", image: "/images/tech/claypaky.png" },
            { name: "Система видеотрансляции и стриминга", image: "/images/tech/yamaha.png" },
            { name: "Плазменные панели 65\" для VIP-зоны", image: "/images/tech/monitor.png" },
            { name: "Система видеоконференцсвязи", image: "/images/tech/sennheiser.png" }
        ]
    }
];

export function TechEquipment() {
    return (
        <section id="tech" className="py-20 md:py-32 bg-background border-t border-white/10">
            <Container>
                <div className="mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
                        <span className="text-xs font-medium tracking-widest uppercase text-white/80">
                            Оборудование
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-medium uppercase leading-none">
                        Техническое
                        <br />
                        <span className="text-white/40">Оснащение</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {equipment.map((category, index) => (
                        <div key={index}>
                            <h3 className="text-xl font-bold uppercase mb-6 text-accent-gradient">
                                {category.category}
                            </h3>
                            <ul className="space-y-4">
                                {category.items.map((item, i) => (
                                    <li key={i} className="group relative flex items-center justify-between text-white/70 border-b border-white/10 pb-4 last:border-0 cursor-default">
                                        <span>{item.name}</span>
                                        {/* Hover Image */}
                                        <div
                                            className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-20 translate-y-2 group-hover:translate-y-0"
                                            style={{
                                                left: `${((index * 5 + i * 7) % 60)}%` // Deterministic random offset between 0% and 60%
                                            }}
                                        >
                                            <div className="w-[120px] h-[160px] bg-neutral-900 border border-white/10 overflow-hidden shadow-2xl">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
