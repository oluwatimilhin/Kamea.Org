import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/config/site";

export default function Contact() {
  return (
    <main className="container-shell py-16 sm:py-24">
      <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="eyebrow">We'd love to hear from you</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight">
            Let's talk about the little things.
          </h1>
          <p className="mt-6 max-w-sm text-sm leading-7 text-[#735f4c]">
            Questions about a product, delivery, or an order? Send a note and
            we'll get back to you as soon as we can.
          </p>
          <div className="mt-10 space-y-5 text-sm text-[#735f4c]">
            <div>
              <p className="eyebrow">Email</p>
              <a
                className="mt-2 block underline underline-offset-4"
                href={`mailto:${siteConfig.contactEmail}`}
              >
                {siteConfig.contactEmail}
              </a>
            </div>
            <div>
              <p className="eyebrow">WhatsApp</p>
              <a
                className="mt-2 block underline underline-offset-4"
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
              >
                Chat directly with Kamea
              </a>
            </div>
            <div>
              <p className="eyebrow">Based in</p>
              <p className="mt-2">{siteConfig.address}</p>
            </div>
          </div>
        </div>

        <ContactForm contactEmail={siteConfig.contactEmail} />
      </div>
    </main>
  );
}
