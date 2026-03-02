import { Container } from "@/components/ui/container";
import { SharpButton } from "@/components/ui/sharp-button";
import { IconArrowUpRight } from "@tabler/icons-react";
import LightRays from "@/components/ui/light-rays";
import GradientText from "@/components/ui/gradient-text";
import { HeroGallery } from "@/components/sections/hero-gallery";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#ffffff"
                    raysSpeed={0.4}
                    lightSpread={0.6}
                    rayLength={1.5}
                    fadeDistance={1.2}
                    mouseInfluence={0.3}
                    followMouse={true}
                    className="opacity-100"
                />
            </div>

            <Container className="relative z-10 w-full h-full flex flex-col justify-center min-h-[calc(100vh-100px)]">
                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 mb-12">
                    {/* Left Column: Text Content */}
                    <div className="flex flex-col items-start text-left pt-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/10 bg-white/5 backdrop-blur-sm mb-12 rounded-full">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                            <span className="text-[10px] font-normal tracking-[0.2em] uppercase text-white/60">
                                Санкт-Петербург, Конюшенная площадь, 2Ж
                            </span>
                        </div>

                        <h1 className="text-6xl sm:text-8xl md:text-9xl font-medium tracking-tighter mb-6 pr-16 py-8">
                            <GradientText
                                colors={["#C6A386", "#D9B89E", "#E8C39E", "#D9B89E", "#C6A386"]}
                                animationSpeed={12}
                                showBorder={false}
                                className="pr-12"
                            >
                                NEXUS
                            </GradientText>
                            <br />
                            <span className="text-white/40">EVENT SPACE</span>
                        </h1>

                        <p className="text-lg md:text-xl text-white/60 max-w-2xl mb-12 leading-relaxed font-medium">
                            800 м² многофункционального пространства для мероприятий
                            <br className="hidden md:block" />
                            любого формата в самом центре Санкт-Петербурга
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 items-center">
                            <SharpButton className="min-w-[220px]" speed="6s">
                                ЗАБРОНИРОВАТЬ
                            </SharpButton>
                            <SharpButton className="min-w-[220px]" speed="5s">
                                ХАРАКТЕРИСТИКИ
                                <IconArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </SharpButton>
                        </div>
                    </div>

                    {/* Right Column: Gallery */}
                    <div className="hidden lg:block w-full relative">
                        <div className="absolute inset-0 pt-12">
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-10 pointer-events-none" />
                            <div className="h-full" style={{ maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)' }}>
                                <HeroGallery className="h-full" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Stats - Full Width */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-12 border-t border-white/10 pt-8 w-full">
                    <div className="text-left">
                        <div className="text-3xl md:text-4xl font-bold mb-1">800 М²</div>
                        <div className="text-xs text-white/40 uppercase tracking-wider">Общая площадь</div>
                    </div>
                    <div className="text-left">
                        <div className="text-3xl md:text-4xl font-bold mb-1">До 500</div>
                        <div className="text-xs text-white/40 uppercase tracking-wider">Вместимость</div>
                    </div>
                    <div className="text-left">
                        <div className="text-3xl md:text-4xl font-bold mb-1">7 М</div>
                        <div className="text-xs text-white/40 uppercase tracking-wider">Высота потолков</div>
                    </div>
                    <div className="text-left">
                        <div className="text-3xl md:text-4xl font-bold mb-1">Full tech</div>
                        <div className="text-xs text-white/40 uppercase tracking-wider">Оснащение</div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
