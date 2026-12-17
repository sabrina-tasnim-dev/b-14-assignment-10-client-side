import {
  CalendarCheckIcon,
  ChefHatIcon,
  PartyPopperIcon,
  SearchIcon,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    icon: SearchIcon,
    title: "Browse packages",
    description:
      "Explore catering packages and menus tailored to your event type and guest count.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Request your booking",
    description:
      "Share your event date, location and requirements so the catering team can confirm.",
  },
  {
    icon: ChefHatIcon,
    title: "We prepare",
    description:
      "The confirmed menu is prepared fresh by professional chefs and kitchen teams.",
  },
  {
    icon: PartyPopperIcon,
    title: "Enjoy your event",
    description:
      "Food is served on time so you can focus on your guests and the celebration.",
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works-heading" className="bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          id="how-it-works-heading"
          eyebrow="How it works"
          title="Booking catering in four simple steps"
          description="From first browse to final toast, CaterPro keeps the process clear and stress-free."
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="relative flex flex-col gap-3 rounded-xl bg-white p-6 ring-1 ring-brand-forest/10"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-lg bg-brand-light text-brand-forest"
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-brand-orange uppercase">
                    Step {index + 1}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-brand-charcoal">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-brand-forest/90">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
