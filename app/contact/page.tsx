"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/config/site";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const subject = String(form.get("subject") || "");
    const message = String(form.get("message") || "");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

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

        <form
          onSubmit={submit}
          className="space-y-5 border-t border-[#e9e1d7] pt-7 lg:border-t-0 lg:pt-0"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" name="name" required />
            <Field label="Email address" name="email" type="email" required />
          </div>
          <Field label="Subject" name="subject" required />
          <Field label="Message" name="message" textarea required />
          {sent && (
            <p role="status" className="bg-[#f5efe6] p-3 text-sm">
              Your email app should open with your message ready to send.
            </p>
          )}
          <button className="bg-[#463528] px-8 py-4 text-sm font-bold text-white">
            Send message
          </button>
        </form>
      </div>
    </main>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea = false,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-[#735f4c]">
        {label} {required && "*"}
      </span>
      {textarea ? (
        <textarea
          required={required}
          name={name}
          rows={7}
          className="w-full resize-none border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]"
        />
      ) : (
        <input
          required={required}
          name={name}
          type={type}
          className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]"
        />
      )}
    </label>
  );
}
