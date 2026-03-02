import { Container } from "@/components/ui/container";

const formats = [
    {
        title: "Корпоративные мероприятия",
        items: ["КОНФЕРЕНЦИИ", "ПРЕЗЕНТАЦИИ", "КОРПОРАТИВЫ", "ТИМБИЛДИНГИ", "НЕТВОРКИНГ"]
    },
    {
        title: "Культурные события",
        items: ["КОНЦЕРТЫ", "ВЫСТАВКИ", "КИНОПОКАЗЫ", "ФЕСТИВАЛИ", "МАРКЕТЫ"]
    }
];

export function Formats() {
    return (
        <section className="py-20 md:py-32 bg-background border-t border-white/10">
            <Container>
                <div className="mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
                        <span className="text-xs font-medium tracking-widest uppercase text-white/80">
                            Форматы
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-medium uppercase leading-none">
                        Форматы
                        <br />
                        <span className="text-white/40">Мероприятий</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {formats.map((format, index) => (
                        <div key={index}>
                            <h3 className="text-2xl font-bold uppercase mb-8 pb-4 border-b border-white/10">
                                {format.title}
                            </h3>
                            <div className="flex flex-wrap gap-4">
                                {format.items.map((item, i) => (
                                    <span key={i} className="px-4 py-2 border border-white/20 rounded-full text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-colors cursor-default">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
