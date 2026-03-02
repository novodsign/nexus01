import { ContactHero } from "@/components/sections/contact/hero";
import { ContactMethods } from "@/components/sections/contact/methods";
import { ContactForm } from "@/components/sections/contact-form";
import { Location } from "@/components/sections/location";

export default function ContactPage() {
    return (
        <>
            <ContactHero />
            <ContactMethods />
            <ContactForm />
            <Location />
        </>
    );
}
