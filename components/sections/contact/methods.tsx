import { Container } from "@/components/ui/container";
import { IconBrandWhatsapp, IconBrandTelegram, IconMail, IconPhone } from "@tabler/icons-react";

const methods = [
    {
        icon: IconPhone,
        title: "Телефон",
        value: "+7 (921) 410-44-40",
        link: "tel:+79214104440"
    },
    {
        icon: IconMail,
        title: "Email",
        value: "info@nexus-space.ru",
        link: "mailto:info@nexus-space.ru"
    },
    {
        icon: IconBrandWhatsapp,
        title: "WhatsApp",
        value: "+7 (921) 410-44-40",
        link: "https://wa.me/79214104440"
    },
    {
        icon: IconBrandTelegram,
        title: "Telegram",
        value: "@nexusspb",
        link: "https://t.me/nexusspb"
    }
];

export function ContactMethods() {
    return (
        <section className="py-20 bg-background border-t border-white/10">
            <Container>
                <div className="mb-16">
                    <h2 className="text-4xl md:text-6xl font-bold uppercase leading-none mb-4">
                        Способы
                        <br />
                        <span className="text-white/40">Связи</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {methods.map((method, index) => (
                        <a
                            key={index}
                            href={method.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-8 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group flex flex-col items-center text-center"
                        >
                            <div className="w-12 h-12 bg-white/10 flex items-center justify-center mb-6 group-hover:bg-accent-gradient group-hover:text-black transition-colors">
                                <method.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-sm font-bold uppercase tracking-wider mb-2 text-white/60">{method.title}</h3>
                            <p className="text-lg font-medium">{method.value}</p>
                        </a>
                    ))}
                </div>

                <div className="mt-16 p-8 border border-white/10 bg-white/5 text-center">
                    <p className="text-lg md:text-xl text-white/80">
                        Планируете мероприятие? Приезжайте на осмотр площадки в любое удобное время по предварительной записи
                    </p>
                </div>
            </Container>
        </section>
    );
}
