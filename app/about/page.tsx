import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Kamea",
  description: "Learn more about Kamea's warm, thoughtful approach to everyday living.",
};

export default function About() {
  return (
    <main>
      <section className="container-shell py-16 text-center sm:py-24">
        <p className="eyebrow">A little about us</p>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#735f4c]">
          Kamea is an arts and crafts brand focused on intentionality and deep
          attention to detail. Every piece is carefully curated to suit any and
          every individual.
        </p>
      </section>

      <section className="container-shell grid items-center gap-10 pb-20 md:grid-cols-2">
        <div className="relative aspect-[.9] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1000&q=85"
            alt="A warm, personal moment that reflects the Kamea spirit"
            fill
            className="object-cover"
          />
        </div>
        <div className="md:pl-10">
          <p className="eyebrow">Our philosophy</p>
          <h2 className="mt-4 font-serif text-4xl">
            Thoughtfully chosen. Intentionally created. Uniquely yours.
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#735f4c]">
            We are a brand that believes that the beauty of a piece lies not
            only in how it looks, but in the thought and intention behind it.
          </p>
          <p className="mt-5 text-sm leading-7 text-[#735f4c]">
            We are built on creativity, intentionality and a deep appreciation
            for detail. From carefully crafted pieces to thoughtfully curated
            finds, everything we bring together is chosen with purpose.
          </p>
          <p className="mt-5 text-sm leading-7 text-[#735f4c]">
            Our approach is simple: to create and curate pieces that are not
            only beautiful, but meaningful, versatile and worth keeping.
            Sometimes, it is the smallest details that make the biggest
            difference.
          </p>
        </div>
      </section>

      <div className="container-shell py-20 text-center">
        <h2 className="font-serif text-4xl">
          Come find your next favourite thing.
        </h2>
        <Link
          href="/shop"
          className="mt-7 inline-block bg-[#463528] px-7 py-4 text-sm font-bold text-white"
        >
          Explore the shop
        </Link>
      </div>
    </main>
  );
}
