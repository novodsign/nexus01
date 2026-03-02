import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SharpButton } from "@/components/ui/sharp-button";
import { cn } from "@/lib/utils";

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
            <Container>
                <div className="flex items-center justify-between h-20">
                    <Link href="/" className="text-2xl font-bold uppercase tracking-tighter">
                        NEXUS
                    </Link>

                    <nav className="hidden md:flex items-center gap-8">
                        {[
                            { href: "/#about", label: "О пространстве" },
                            { href: "/#spaces", label: "Зонирование" },
                            { href: "/#tech", label: "Оборудование" },
                            { href: "/#contact", label: "Контакты" },
                        ].map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-white/60 hover:text-white transition-colors uppercase tracking-wider"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                    <SharpButton speed="7s">
                        ЗАБРОНИРОВАТЬ
                    </SharpButton>
                </div>
            </Container>
        </header>
    );
}
