import { Spaces } from "@/components/sections/spaces";
import { TechEquipment } from "@/components/sections/tech-equipment";
import { Services } from "@/components/sections/services";
import { SpaceHero } from "@/components/sections/space/hero";
import { Stats } from "@/components/sections/space/stats";
import { Configurations } from "@/components/sections/space/configurations";
import { BookingProcess } from "@/components/sections/space/booking-process";

export default function SpacePage() {
    return (
        <>
            <SpaceHero />
            <Stats />
            <Spaces />
            <TechEquipment />
            <Configurations />
            <Services />
            <BookingProcess />
        </>
    );
}
