
import { Container } from "@/components/ui/container";
import { SharpButton } from "@/components/ui/sharp-button";
import VolumetricSpotlight from "@/components/ui/volumetric-spotlight";

export function ContactForm() {
    return (
        <section className="py-20 bg-background border-t border-white/10">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left Column: Animation */}
                    <div className="hidden lg:block relative min-h-[600px] bg-white/5 overflow-hidden border border-white/5">
                        <div className="absolute inset-0 z-0">
                            <VolumetricSpotlight color="#CD7F32" />
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-px h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div>
                        <div className="max-w-xl mb-12">
                            <h2 className="text-4xl md:text-6xl font-medium uppercase leading-none">
                                Связаться
                                <br />
                                <span className="text-white/40">С Нами</span>
                            </h2>
                            <p className="text-white/60 font-normal mt-4">
                                Заполните форму, и мы свяжемся с вами в течение 15 минут для обсуждения деталей вашего мероприятия.
                            </p>
                        </div>

                        <form className="max-w-xl space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-white/40">Имя</label>
                                    <input
                                        type="text"
                                        className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-white focus:outline-none transition-colors font-normal rounded-none"
                                        placeholder="Ваше имя"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-white/40">Телефон</label>
                                    <input
                                        type="tel"
                                        className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-white focus:outline-none transition-colors font-normal rounded-none"
                                        placeholder="+7 (999) 000-00-00"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-white/40">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-white focus:outline-none transition-colors font-normal rounded-none"
                                    placeholder="example@mail.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-white/40">Комментарий</label>
                                <textarea
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-white focus:outline-none transition-colors min-h-[120px] font-normal rounded-none resize-none"
                                    placeholder="Расскажите о вашем мероприятии..."
                                />
                            </div>

                            <div className="pt-8">
                                <SharpButton type="submit" className="w-full md:w-auto min-w-[200px]" speed="4s">
                                    ОТПРАВИТЬ ЗАЯВКУ
                                </SharpButton>
                            </div>
                        </form>
                    </div>
                </div>
            </Container>
        </section>
    );
}
