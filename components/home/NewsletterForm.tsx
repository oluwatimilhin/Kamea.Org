"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  if (submitted) {
    return <p className="mx-auto mt-7 max-w-md border-b border-[#795c46] py-3 text-sm">Thank you for joining the Kamea list.</p>;
  }

  return <form className="mx-auto mt-7 flex max-w-md border-b border-[#795c46]" onSubmit={submit}><input required type="email" placeholder="Your email address" aria-label="Email address" className="min-w-0 flex-1 bg-transparent px-1 py-3 text-sm outline-none"/><button className="px-2 text-sm font-bold">Subscribe</button></form>;
}
