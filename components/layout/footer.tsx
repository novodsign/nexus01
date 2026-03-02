import Link from "next/link";
import { Container } from "@/components/ui/container";

export function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 py-12 md:py-20">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="md:col-span-2">
                        <h3 className="text-2xl font-normal mb-6">NEXUS</h3>
                        <p className="text-white/60 max-w-md">
                            NEXUS — многофункциональное пространство для проведения мероприятий
                            в центре Санкт-Петербурга. 800 м² трансформируемого пространства
                            с профессиональным техническим оснащением.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 uppercase tracking-wider">Навигация</h4>
                        <ul className="space-y-4">
                            <li><Link href="/" className="text-white/60 hover:text-white transition-colors">Главная</Link></li>
                            <li><Link href="/space" className="text-white/60 hover:text-white transition-colors">Пространство</Link></li>
                            <li><Link href="/gallery" className="text-white/60 hover:text-white transition-colors">Галерея</Link></li>
                            <li><Link href="/contact" className="text-white/60 hover:text-white transition-colors">Контакты</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 uppercase tracking-wider">Контакты</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-white/60 hover:text-white transition-colors">Забронировать</a></li>
                            <li><a href="#" className="text-white/60 hover:text-white transition-colors">WhatsApp</a></li>
                            <li><a href="#" className="text-white/60 hover:text-white transition-colors">Телеграм канал</a></li>
                            <li><a href="tel:+79214104440" className="text-white/60 hover:text-white transition-colors">+7 (921) 410-44-40</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-white/10 text-left text-white/40 text-sm">
                    © 2025 NEXUS. Все права защищены.
                </div>
            </Container>
        </footer>
    );
}
