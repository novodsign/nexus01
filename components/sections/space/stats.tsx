import { Container } from "@/components/ui/container";

export function Stats() {
    return (
        <section className="py-20 bg-background border-y border-white/10">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="text-center">
                        <div className="text-6xl font-bold mb-4">800 М²</div>
                        <div className="text-sm text-white/40 uppercase tracking-wider mb-2">Площадь</div>
                        <div className="text-white/60">Трансформируемое пространство</div>
                    </div>

                    <div className="text-center border-y md:border-y-0 md:border-x border-white/10 py-12 md:py-0">
                        <div className="text-6xl font-bold mb-4">500</div>
                        <div className="text-sm text-white/40 uppercase tracking-wider mb-2">Вместимость</div>
                        <div className="text-white/60">Человек в стоячем формате</div>
                    </div>

                    <div className="text-center">
                        <div className="text-6xl font-bold mb-4">7 М</div>
                        <div className="text-sm text-white/40 uppercase tracking-wider mb-2">Высота</div>
                        <div className="text-white/60">Потолки для подвеса</div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
