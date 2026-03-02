"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { IconMaximize, IconUsers, IconMicrophone2 } from "@tabler/icons-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const spaces = [
    {
        title: "Main Hall",
        subtitle: "Основной зал",
        description: "500 м² • До 500 человек • Потолки 7м. Панорамные окна, профессиональный звук и свет.",
        image: "/images/spaces/main-hall.png",
        icon: <IconMaximize className="h-6 w-6" />,
        className: "md:col-span-2",
    },
    {
        title: "VIP Zone",
        subtitle: "Приватная зона",
        description: "100 м² • До 50 человек. Отдельный вход и свой бар.",
        image: "/images/spaces/vip-zone.png",
        icon: <IconUsers className="h-6 w-6" />,
        className: "md:col-span-1",
    },
    {
        title: "Tech Zone",
        subtitle: "Бэкстейдж",
        description: "200 м² • Гримерные и тех. помещения. Полностью оборудованная зона.",
        image: "/images/spaces/tech-zone.png",
        icon: <IconMicrophone2 className="h-6 w-6" />,
        className: "md:col-span-3",
    },
];

export function Spaces() {
    return (
        <section id="spaces" className="py-20 md:py-32 bg-background">
            <Container>
                <div className="mb-16 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
                        <span className="text-xs font-medium tracking-widest uppercase text-white/80">
                            Пространство
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-medium uppercase leading-none">
                        Зонирование
                        <br />
                        <span className="text-white/40">Пространства</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl text-lg font-normal">
                        Продуманное зонирование пространства позволяет комфортно разместить гостей и технические службы.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
                    {spaces.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className={item.className}
                        >
                            <SpotlightCard className="h-full group">
                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />

                                {/* Overlay - Dark by default, lighter on hover */}
                                <div className="absolute inset-0 bg-black/60 transition-colors duration-500 group-hover:bg-black/40" />

                                {/* Gradient Overlay for text readability */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80" />

                                {/* Content */}
                                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white">
                                            {item.icon}
                                        </div>
                                        <div className="px-3 py-1 rounded-full border border-white/10 bg-black/20 backdrop-blur-sm flex items-center justify-center">
                                            <span className="text-[10px] uppercase tracking-widest text-white/80 leading-none pt-[1px]">
                                                {item.subtitle}
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-3xl font-normal uppercase mb-3 text-white translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                                            {item.title}
                                        </h3>
                                        <p className="text-white/70 font-normal leading-relaxed max-w-md opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
