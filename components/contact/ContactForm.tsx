"use client";

import { useEffect, useRef, useState } from "react";
import gsap, { revealOnScroll } from "@/lib/gsap";
import { FaPaperPlane } from "react-icons/fa";

export default function ContactForm() {
  const sectionRef = useRef<HTMLElement>(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="contact-form-title"]', {
        y: 40,
        opacity: 0,
        duration: 1,
        scrollTrigger: revealOnScroll(sectionRef.current),
      });

      gsap.from('[data-gsap="contact-form-field"]', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.2,
        scrollTrigger: revealOnScroll(sectionRef.current),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);

    // This can be connected to Resend when the email endpoint is ready.
    await new Promise((resolve) => setTimeout(resolve, 1500));

    alert("Thank you! Your message has been sent.");

    e.currentTarget.reset();

    setLoading(false);
  }

  return (
    <section ref={sectionRef} className="w-full py-24" id="contact-form">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-14 text-center">
          <h2
            data-gsap="contact-form-title"
            className="text-3xl font-bold text-[var(--pc)] sm:text-4xl md:text-5xl"
          >
            Send Us A Message
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg opacity-80 txt3">
            Tell us about your vehicle and the service you&apos;re interested in. Our
            team will get back to you as soon as possible.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border p-8 md:p-10 gd"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div data-gsap="contact-form-field">
              <label className="mb-2 block font-medium">Full Name</label>

              <input
                type="text"
                required
                placeholder="John Doe"
                className="w-full rounded-xl border bg-transparent p-4 outline-none transition gd focus:border-[var(--pc)]"
              />
            </div>

            <div data-gsap="contact-form-field">
              <label className="mb-2 block font-medium">Email Address</label>

              <input
                type="email"
                required
                placeholder="john@email.com"
                className="w-full rounded-xl border bg-transparent p-4 outline-none transition gd focus:border-[var(--pc)]"
              />
            </div>

            <div data-gsap="contact-form-field">
              <label className="mb-2 block font-medium">Phone Number</label>

              <input
                type="tel"
                placeholder="+234..."
                className="w-full rounded-xl border bg-transparent p-4 outline-none transition gd focus:border-[var(--pc)]"
              />
            </div>

            <div data-gsap="contact-form-field">
              <label className="mb-2 block font-medium">Vehicle</label>

              <input
                type="text"
                placeholder="Toyota Camry 2018"
                className="w-full rounded-xl border bg-transparent p-4 outline-none transition gd focus:border-[var(--pc)]"
              />
            </div>

            <div
              data-gsap="contact-form-field"
              className="md:col-span-2"
            >
              <label className="mb-2 block font-medium">
                Service Interested In
              </label>

              <select className="w-full rounded-xl border bg-transparent p-4 outline-none transition gd focus:border-[var(--pc)]">
                <option>Auto Repairs</option>
                <option>Vehicle Diagnostics</option>
                <option>Infotainment Installation</option>
                <option>Vehicle Upgrades</option>
                <option>Car Tinting</option>
                <option>Car Detailing</option>
              </select>
            </div>

            <div
              data-gsap="contact-form-field"
              className="md:col-span-2"
            >
              <label className="mb-2 block font-medium">Message</label>

              <textarea
                rows={7}
                placeholder="Tell us more about your vehicle..."
                className="w-full rounded-xl border bg-transparent p-4 outline-none transition gd focus:border-[var(--pc)]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-8 flex items-center gap-3 rounded-full px-8 py-4 font-semibold transition btn1 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <FaPaperPlane />

            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
