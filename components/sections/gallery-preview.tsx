import { Container } from "@/components/ui/container";
import { Button, buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export function GalleryPreview() {
    return (
        <section className="py-20 md:py-32 bg-background border-t border-white/10">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
                            <span className="text-xs font-medium tracking-widest uppercase text-white/80">
                                Галерея
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-medium uppercase leading-none">
                            Галерея
                            <br />
                            <span className="text-white/40">Мероприятий</span>
                        </h2>
                    </div>

                    <Link href="/gallery" className={buttonVariants({ variant: "outline", className: "mb-2" })}>
                        СМОТРЕТЬ ГАЛЕРЕЮ
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 h-[600px]">
                    <div className="md:col-span-2 lg:col-span-2 h-full bg-white/5 overflow-hidden relative group">
                        {/* Placeholder for large image */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                            <span className="text-xl font-bold uppercase">Основной зал</span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-4 h-full">
                        <div className="flex-1 bg-white/5 overflow-hidden relative group">
                            {/* Placeholder */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                <span className="font-bold uppercase">VIP-зона</span>
                            </div>
                        </div>
                        <div className="flex-1 bg-white/5 overflow-hidden relative group">
                            {/* Placeholder */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                <span className="font-bold uppercase">Входная группа</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
