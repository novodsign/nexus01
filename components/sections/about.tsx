import { Container } from "@/components/ui/container";

export function About() {
    return (
        <section id="about" className="py-20 md:py-32 bg-background border-t border-white/10">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start text-left">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/10 bg-white/5 mb-8 rounded-full">
                            <span className="text-[10px] font-normal tracking-widest uppercase text-white/60">
                                О площадке
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-medium uppercase leading-none mb-8">
                            Многофункциональное
                            <br />
                            <span className="text-white/40">Пространство</span>
                        </h2>
                    </div>

                    <div className="lg:mt-64">
                        <p className="text-lg font-normal text-white/60 leading-relaxed mb-12">
                            Современная площадка для проведения мероприятий любого формата.
                            Профессиональное техническое оснащение, удобное расположение
                            и опытная команда.
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
                            {[
                                "Идеальное расположение в центре города",
                                "Гибкая планировка и зонирование",
                                "Полный цикл технического сопровождения",
                                "Опытная команда организаторов"
                            ].map((item, i) => (
                                <li key={i} className="flex flex-col gap-3 group">
                                    <span className="text-xs font-medium text-white/30 font-mono group-hover:text-white/60 transition-colors">
                                        0{i + 1}
                                    </span>
                                    <span className="text-white/90 font-normal leading-tight border-l border-white/10 pl-4 group-hover:border-white/40 transition-colors">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Container>
        </section>
    );
}
