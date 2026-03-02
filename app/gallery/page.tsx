import { GalleryHero } from "@/components/sections/gallery/hero";
import { GalleryGrid } from "@/components/sections/gallery/grid";
import { GalleryFeatures } from "@/components/sections/gallery/features";

export default function GalleryPage() {
    return (
        <>
            <GalleryHero />
            <GalleryGrid />
            <GalleryFeatures />
        </>
    );
}
