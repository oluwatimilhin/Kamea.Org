"use client";

import { FormEvent, useState } from "react";

export function ContactForm({ contactEmail }: { contactEmail: string }) {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const subject = String(form.get("subject") || "");
    const message = String(form.get("message") || "");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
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
