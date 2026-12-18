import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  HandshakeIcon,
  HeartHandshakeIcon,
  ChefHatIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/home/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how CaterPro connects hosts with professional catering teams and makes booking catering for any occasion simple.",
};

const values = [
  {
    icon: SparklesIcon,
    title: "Quality on every plate",
    description:
      "Menus are built around fresh ingredients and careful preparation, so the food matches the occasion.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Clear, honest booking",
    description:
      "Package details, pricing and guest minimums are shown up front, and catering managers confirm every request.",
  },
  {
    icon: ChefHatIcon,
    title: "Professional catering teams",
    description:
      "Experienced chefs and catering managers plan, prepare and serve each event from start to finish.",
  },
  {
    icon: HeartHandshakeIcon,
    title: "Support at every step",
    description:
      "From your first question to the final course, our team is available to help you plan with confidence.",
  },
];

const audiences = [
  {
    icon: SearchIcon,
    title: "For hosts",
    description:
      "Browse catering packages, compare menus and pricing, then request a booking with your event date, location and guest count. Catering managers review every request, and you can follow the progress from your dashboard.",
    cta: { label: "Browse packages", href: "/packages" },
  },
  {
    icon: HandshakeIcon,
    title: "For catering partners",
    description:
      "Showcase your packages and menus to customers planning weddings, corporate events and private parties. Catering managers keep listings, bookings and events organised in one place.",
    cta: { label: "Become a partner", href: "/contact" },
  },
];

const storyImage = siteConfig.heroImages[2];

export default function AboutPage() {
  return (
    <>
      <header className="bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">
            About CaterPro
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-4xl leading-tight font-semibold tracking-tight text-brand-charcoal sm:text-5xl">
            Catering that brings people together
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-forest sm:text-lg">
            {siteConfig.description}
          </p>
        </div>
      </header>

      <section aria-labelledby="story-heading" className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">
              Our mission
            </p>
            <h2
              id="story-heading"
              className="font-heading text-3xl font-semibold tracking-tight text-brand-charcoal sm:text-4xl"
            >
              Great events start with the right menu
            </h2>
            <p className="text-base leading-relaxed text-brand-forest">
              CaterPro exists to take the guesswork out of hiring a caterer.
              Hosts should be able to see what is on the menu, what it costs and
              who is preparing it before they commit to anything.
            </p>
            <p className="text-base leading-relaxed text-brand-forest">
              We bring professional catering teams and event hosts onto one
              platform: packages are listed with full menus and transparent
              per-person pricing, booking requests reach the right catering
              manager, and every event stays organised from enquiry to final
              course.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/packages" className={buttonVariants({ size: "lg" })}>
                Explore packages
                <ArrowRightIcon />
              </Link>
              <Link
                href="/contact"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Talk to our team
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl ring-1 ring-brand-forest/10">
            <Image
              src={storyImage.src}
              alt={storyImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="values-heading"
        className="bg-brand-light/40"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            id="values-heading"
            eyebrow="What we stand for"
            title="The CaterPro promise"
            description="Four principles guide every package, booking and event on the platform."
          />

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <li
                  key={value.title}
                  className="flex flex-col gap-3 rounded-xl bg-white p-6 ring-1 ring-brand-forest/10"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-lg bg-brand-forest text-brand-cream"
                  >
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-heading text-base font-semibold text-brand-charcoal">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-brand-forest/90">
                    {value.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="audience-heading" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            id="audience-heading"
            eyebrow="Who we serve"
            title="Built for hosts and catering teams"
            description="CaterPro gives both sides of every event the tools they need to meet in the middle."
          />

          <ul className="mt-12 grid gap-6 lg:grid-cols-2">
            {audiences.map((audience) => {
              const Icon = audience.icon;
              return (
                <li
                  key={audience.title}
                  className="flex h-full flex-col gap-4 rounded-2xl bg-brand-cream p-7 ring-1 ring-brand-forest/10"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-12 items-center justify-center rounded-lg bg-brand-light text-brand-forest"
                  >
                    <Icon className="size-6" />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-brand-charcoal">
                    {audience.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-brand-forest/90 sm:text-base">
                    {audience.description}
                  </p>
                  <div className="mt-auto pt-2">
                    <Link
                      href={audience.cta.href}
                      className={buttonVariants({ variant: "outline" })}
                    >
                      {audience.cta.label}
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="about-cta-heading"
        className="bg-brand-forest text-brand-cream"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand-light uppercase">
            Ready when you are
          </p>
          <h2
            id="about-cta-heading"
            className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Plan your next event with CaterPro
          </h2>
          <p className="max-w-2xl text-base text-brand-cream/85 sm:text-lg">
            Browse packages for weddings, corporate events and celebrations, or
            reach out with questions about your event.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Link href="/packages" className={buttonVariants({ size: "lg" })}>
              <UsersIcon />
              Browse packages
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "border-brand-cream/40 bg-transparent text-brand-cream hover:bg-brand-cream/10 hover:text-brand-cream",
              })}
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
