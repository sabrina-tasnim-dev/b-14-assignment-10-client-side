import { ChefHatIcon, ClockIcon, HeartIcon, LeafIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const reasons = [
  {
    icon: LeafIcon,
    title: "Fresh, quality ingredients",
    description:
      "Menus are built around fresh produce and carefully sourced ingredients.",
  },
  {
    icon: ChefHatIcon,
    title: "Experienced culinary teams",
    description:
      "Professional chefs and catering managers handle every booking with care.",
  },
  {
    icon: ClockIcon,
    title: "Reliable, on-time service",
    description:
      "Food is prepared and served according to your event schedule.",
  },
  {
    icon: HeartIcon,
    title: "Menus made for your event",
    description:
      "Choose from curated packages or request a menu that fits your occasion.",
  },
];

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-brand-light/40"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          id="why-choose-heading"
          eyebrow="Why CaterPro"
          title="Why choose CaterPro"
          description="A catering experience built around quality food, clear communication and events that run smoothly."
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <li
                key={reason.title}
                className="flex flex-col gap-3 rounded-xl bg-white p-6 ring-1 ring-brand-forest/10"
              >
                <span
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center rounded-lg bg-brand-forest text-brand-cream"
                >
                  <Icon className="size-5" />
                </span>
                <h3 className="font-heading text-base font-semibold text-brand-charcoal">
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed text-brand-forest/90">
                  {reason.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
