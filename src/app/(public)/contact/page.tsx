import type { Metadata } from "next";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
} from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with CaterPro about packages, bookings, partnerships or any questions about your event.",
};

const { contact } = siteConfig.footer;

const channels = [
  {
    icon: MailIcon,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: PhoneIcon,
    label: "Phone",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
  },
  {
    icon: MapPinIcon,
    label: "Address",
    value: contact.address,
    href: null,
  },
];

const goodToKnow = [
  {
    icon: MessageCircleIcon,
    title: "Booking questions",
    description:
      "Include your event date, location and expected guest count so we can answer precisely.",
  },
  {
    icon: ClockIcon,
    title: "Partnership enquiries",
    description:
      "Tell us about your catering team and the kinds of packages you would like to list.",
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
            CaterPro partner? Send us a message and our team will respond as
            soon as possible.
          </p>
        </div>
      </header>

      <section aria-labelledby="contact-details-heading" className="bg-brand-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-12 lg:px-8">
          <div className="flex flex-col gap-6">
            <div>
              <h2
                id="contact-details-heading"
                className="font-heading text-2xl font-semibold text-brand-charcoal"
              >
                Reach us directly
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-forest">
                Prefer to contact us yourself? Use any of the channels below.
              </p>
            </div>

            <ul className="flex flex-col gap-4">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const body = (
                  <>
                    <span
                      aria-hidden="true"
                      className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-forest"
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                        {channel.label}
                      </span>
                      <span className="mt-0.5 block break-words text-sm font-medium text-brand-charcoal">
                        {channel.value}
                      </span>
                    </span>
                  </>
                );

                return (
                  <li key={channel.label}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="group flex items-center gap-4 rounded-xl bg-white p-5 ring-1 ring-brand-forest/10 outline-none transition-all hover:ring-brand-orange/60 focus-visible:ring-3 focus-visible:ring-brand-orange/60"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-xl bg-white p-5 ring-1 ring-brand-forest/10">
                        {body}
                      </div>
                    )}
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
