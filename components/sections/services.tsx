import { Container } from "@/components/ui/container";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const services = [
    {
        title: "КЕЙТЕРИНГ",
        description: "Организация фуршетов, банкетов и кофе-брейков от проверенных партнеров",
        items: ["Меню от шеф-поваров", "Барное обслуживание", "Техническое оснащение кухни", "Сервировка и обслуживание"]
    },
    {
        title: "ТЕХПОДДЕРЖКА",
        description: "Полное техническое сопровождение мероприятия профессиональной командой",
        items: ["Звукорежиссеры и светотехники", "Видеооператоры и монтажеры", "Техническое планирование", "Аварийное резервирование"]
    },
    {
        title: "ДЕКОРИРОВАНИЕ",
        description: "Оформление пространства согласно концепции вашего мероприятия",
        items: ["Тематическое оформление", "Флористика и декор", "Брендинг и айдентика", "Интерактивные инсталляции"]
    }
];

export function Services() {
    return (
        <section className="py-20 md:py-32 bg-background border-t border-white/10">
            <Container>
                <div className="mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
                        <span className="text-xs font-medium tracking-widest uppercase text-white/80">
                            Услуги
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold uppercase leading-none">
                        Дополнительные
                        <br />
                        <span className="text-white/40">Сервисы</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <SpotlightCard
                            key={index}
                            className="p-8 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group h-full"
                            spotlightColor="rgba(205, 127, 50, 0.2)"
                        >
                            <h3 className="text-2xl font-bold uppercase mb-4 group-hover:text-accent-gradient transition-colors">{service.title}</h3>
                            <p className="text-white/60 mb-8 min-h-[80px]">{service.description}</p>
                            <ul className="space-y-3">
                                {service.items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-white/50">
                                        <span className="mt-1.5 w-1 h-1 rounded-full bg-white/30" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </SpotlightCard>
                    ))}
                </div>
            </Container>
        </section>
    );
}
