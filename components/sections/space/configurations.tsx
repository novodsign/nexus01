import { Container } from "@/components/ui/container";

const configurations = [
    {
        title: "КОНЦЕРТНАЯ",
        specs: ["До 500 человек стоя", "Профессиональная сцена", "Концертный свет и звук", "Артист-кейтеринг"]
    },
    {
        title: "ТЕАТРАЛЬНАЯ",
        specs: ["До 300 человек сидя", "Ряды кресел", "Презентационное оборудование", "Конференц-система"]
    },
    {
        title: "БАНКЕТНАЯ",
        specs: ["До 200 человек за столами", "Кейтеринг-зона", "Фуршетное обслуживание", "Декор и оформление"]
    }
];

export function Configurations() {
    return (
        <section className="py-20 md:py-32 bg-background border-t border-white/10">
            <Container>
                <div className="mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
                        <span className="text-xs font-medium tracking-widest uppercase text-white/80">
                            Возможности
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold uppercase leading-none">
                        Варианты
                        <br />
                        <span className="text-white/40">Конфигурации</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {configurations.map((config, index) => (
                        <div key={index} className="p-8 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                            <h3 className="text-2xl font-bold uppercase mb-8 pb-4 border-b border-white/10">
                                {config.title}
                            </h3>
                            <ul className="space-y-4">
                                {config.specs.map((spec, i) => (
                                    <li key={i} className="flex items-center gap-3 text-white/60 text-sm">
                                        <span className="w-1 h-1 bg-white/40" />
                                        {spec}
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
