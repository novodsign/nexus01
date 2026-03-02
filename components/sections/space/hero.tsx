import { Container } from "@/components/ui/container";

export function SpaceHero() {
    return (
        <section className="relative py-32 md:py-48 flex items-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black z-0" />

            <Container className="relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
                    <span className="text-xs font-medium tracking-widest uppercase text-white/80">
                        Пространство
                    </span>
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-8 uppercase">
                    Технические
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                        Характеристики
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
                    Современное многофункциональное пространство в центре Санкт-Петербурга
                    с профессиональным оборудованием и гибкой планировкой.
                </p>
            </Container>
        </section>
    );
}
