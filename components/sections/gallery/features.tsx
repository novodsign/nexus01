import { Container } from "@/components/ui/container";

const features = [
    {
        title: "Профессиональный звук",
        description: "Концертное оборудование и акустическая система высокого класса"
    },
    {
        title: "Световое шоу",
        description: "Современное световое оборудование для создания атмосферы"
    },
    {
        title: "Видеопроекция",
        description: "LED экраны и проекторы для визуального сопровождения"
    }
];

export function GalleryFeatures() {
    return (
        <section className="py-20 md:py-32 bg-background border-t border-white/10">
            <Container>
                <div className="mb-16">
                    <h2 className="text-4xl md:text-6xl font-bold uppercase leading-none mb-4">
                        Возможности
                        <br />
                        <span className="text-white/40">Площадки</span>
                    </h2>
                    <p className="text-white/60 text-lg">Всё необходимое для вашего мероприятия</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="p-8 border border-white/10 bg-white/5">
                            <h3 className="text-xl font-bold uppercase mb-4 text-accent-gradient">{feature.title}</h3>
                            <p className="text-white/60">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
