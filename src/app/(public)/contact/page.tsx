import type { Metadata } from "next";
import {
  CalendarIcon,
  ClipboardListIcon,
  HandshakeIcon,
  InfoIcon,
  ListChecksIcon,
  MessageSquareIcon,
} from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with CaterPro about packages, bookings, partnerships or any questions about your event.",
};

const enquiryTypes = [
  {
    icon: ClipboardListIcon,
    title: "Catering enquiries",
    description:
      "Share the event type, date, location and expected guest count so we can point you towards the right packages.",
  },
  {
    icon: CalendarIcon,
    title: "Existing bookings",
    description:
      "Keep your booking reference and event details handy when you have questions about an event you have already booked.",
  },
  {
    icon: MessageSquareIcon,
    title: "Event & menu questions",
    description:
      "Tell us about dietary requirements, service style and your schedule so menu and logistics questions are easy to answer.",
  },
  {
    icon: HandshakeIcon,
    title: "Partnership enquiries",
    description:
      "Catering teams interested in listing packages can describe their service areas, specialties and sample menus.",
  },
];

const goodToKnow = [
  {
    icon: ListChecksIcon,
    title: "What to include",
    description:
      "Event date, location, guest count and any dietary requirements make it much easier to understand what you need.",
  },
  {
    icon: InfoIcon,
    title: "Online Enquiry Status",
    description:
      "Online messaging is not available yet. You can use this form to prepare your enquiry, but it cannot be submitted through the website at this time.",
  },
];

export default function ContactPage() {
  return (
    <>
      <header className="bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">
            Contact
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-4xl leading-tight font-semibold tracking-tight text-brand-charcoal sm:text-5xl">
            Get in touch
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-forest sm:text-lg">
            Questions about a package, an existing booking or becoming a
            CaterPro partner? Use the guide below to prepare a clear catering
            or event enquiry.
          </p>
        </div>
      </header>

      <section aria-labelledby="contact-details-heading" className="bg-brand-cream">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-12 lg:px-8">
          <div className="flex flex-col gap-6">
            <div>
              <h2
                id="contact-details-heading"
                className="font-heading text-2xl font-semibold text-brand-charcoal"
              >
                Contacting CaterPro
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-forest">
                A little context about your event goes a long way. Pick the
                topic that matches your question so your enquiry is easy to act
                on.
              </p>
            </div>

            <ul className="flex flex-col gap-4">
              {enquiryTypes.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-center gap-4 rounded-xl bg-white p-5 ring-1 ring-brand-forest/10"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-forest"
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-brand-charcoal">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-brand-forest/90">
                        {item.description}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <ul className="flex flex-col gap-3">
              {goodToKnow.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="rounded-xl border border-brand-forest/15 bg-white/60 p-4"
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold text-brand-charcoal">
                      <Icon
                        aria-hidden="true"
                        className="size-4 text-brand-orange"
                      />
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-brand-forest/90">
                      {item.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
