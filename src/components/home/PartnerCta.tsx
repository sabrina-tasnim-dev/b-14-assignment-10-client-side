import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function PartnerCta() {
  return (
    <section
      aria-labelledby="partner-cta-heading"
      className="bg-brand-forest text-brand-cream"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand-light uppercase">
          Grow with us
        </p>
        <h2
          id="partner-cta-heading"
          className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Become a Catering Partner
        </h2>
        <p className="max-w-2xl text-base text-brand-cream/85 sm:text-lg">
          Are you a caterer, kitchen or culinary team? Join CaterPro to showcase
          your packages and reach customers planning their next event.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <Link href="/contact" className={buttonVariants({ size: "lg" })}>
            Get in touch
            <ArrowRightIcon />
          </Link>
          <Link
            href="/packages"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className:
                "border-brand-cream/40 bg-transparent text-brand-cream hover:bg-brand-cream/10 hover:text-brand-cream",
            })}
          >
            Explore packages
          </Link>
        </div>
      </div>
    </section>
  );
}
