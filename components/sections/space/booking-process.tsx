import { Container } from "@/components/ui/container";

const steps = [
    {
        number: "01",
        title: "ЗАЯВКА",
        description: "Оставьте заявку через форму на сайте или позвоните"
    },
    {
        number: "02",
        title: "РАСЧЕТ",
        description: "Получите консультацию и расчет стоимости аренды"
    },
    {
        number: "03",
        title: "ОСМОТР",
        description: "Посетите площадку для осмотра и обсуждения деталей"
    },
    {
        number: "04",
        title: "ДОГОВОР",
        description: "Подпишите договор и внесите предоплату"
    }
];

export function BookingProcess() {
    return (
        <section className="py-20 md:py-32 bg-background border-t border-white/10">
            <Container>
                <div className="mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
                        <span className="text-xs font-medium tracking-widest uppercase text-white/80">
                            Бронирование
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold uppercase leading-none">
                        Как забронировать
                        <br />
                        <span className="text-white/40">Пространство</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {steps.map((step, index) => (
                        <div key={index} className="relative">
                            <div className="text-6xl font-bold text-white/5 mb-4">{step.number}</div>
                            <h3 className="text-xl font-bold uppercase mb-4">{step.title}</h3>
                            <p className="text-white/60 text-sm">{step.description}</p>

                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-8 right-0 w-full h-[1px] bg-white/10 -z-10 translate-x-1/2" />
                            )}
                        </div>
                    ))}
                </div>

                <div className="p-8 border border-white/10 bg-white/5 text-center">
                    <p className="text-lg md:text-xl text-white/80">
                        Нужна консультация? Наши менеджеры помогут подобрать оптимальную конфигурацию пространства для вашего мероприятия
                    </p>
                </div>
            </Container>
        </section>
    );
}
