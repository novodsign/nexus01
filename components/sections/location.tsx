import { Container } from "@/components/ui/container";

export function Location() {
    return (
        <section className="py-20 md:py-32 bg-background border-t border-white/10">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 text-left">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
                            <span className="text-xs font-medium tracking-widest uppercase text-white/80">
                                Локация
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold uppercase leading-none mb-12">
                            Где мы
                            <br />
                            <span className="text-white/40">Находимся</span>
                        </h2>

                        <div className="space-y-8">
                            <div>
                                <h3 className="text-sm text-white/40 uppercase tracking-wider mb-2">Адрес</h3>
                                <p className="text-xl md:text-2xl">
                                    Конюшенная площадь, 2Ж
                                    <br />
                                    Санкт-Петербург
                                </p>
                            </div>

                            <div>
                                <h3 className="text-sm text-white/40 uppercase tracking-wider mb-2">Контакты</h3>
                                <p className="text-xl md:text-2xl mb-2">+7 (921) 410-44-40</p>
                                <p className="text-xl md:text-2xl text-accent">info@nexus-events.ru</p>
                            </div>
                        </div>
                    </div>

                    <div className="h-[400px] lg:h-auto bg-white/5 overflow-hidden relative">
                        {/* Map Placeholder */}
                        <div className="absolute inset-0 flex items-center justify-center text-white/20 uppercase font-bold tracking-widest z-10 pointer-events-none">

                        </div>
                        <iframe
                            src="https://yandex.ru/map-widget/v1/?ll=30.325888%2C59.941789&z=17"
                            width="100%"
                            height="100%"
                            className="grayscale invert contrast-125 opacity-70 hover:opacity-100 transition-opacity duration-500 border-0"
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
}
