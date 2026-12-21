import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { HeroImageStack, type HeroImageItem } from "./HeroImageStack";

const trustPoints = [
  "Fresh, quality ingredients",
  "Professional catering teams",
  "Reliable, on-time service",
];

export function Hero() {
  const images: HeroImageItem[] = siteConfig.heroImages.map((image) => ({
    ...image,
    available: fs.existsSync(path.join(process.cwd(), "public", image.src)),
  }));

  return (
    <section
      aria-labelledby="hero-heading"
      className="overflow-hidden bg-brand-cream"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start gap-5">
          <p className="rounded-full border border-brand-forest/20 bg-brand-light/40 px-3 py-1 text-xs font-semibold tracking-wide text-brand-forest uppercase">
            Catering made simple
          </p>
          
          <h1
            id="hero-heading"
            className="font-heading text-4xl leading-tight font-semibold tracking-tight text-brand-charcoal sm:text-5xl"
          >
            Delicious catering for{" "}
            <span className="text-brand-forest">events worth remembering</span>
          </h1>
          <p className="max-w-xl text-base text-brand-forest sm:text-lg">
            Browse curated catering packages, request a booking in minutes and
            let professional catering teams handle the rest — for weddings,
            corporate events and celebrations of every size.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/packages"
              className={buttonVariants({ size: "lg" })}
            >
              Browse Packages
              <ArrowRightIcon />
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Become a Partner
            </Link>
          </div>
          <ul className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:gap-x-5">
            {trustPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-brand-charcoal/80"
              >
                <span
                  aria-hidden="true"
                  className="flex size-5 items-center justify-center rounded-full bg-brand-light text-brand-forest"
                >
                  <CheckIcon className="size-3" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <HeroImageStack images={images} />
          <p className="mt-5 text-center text-xs text-brand-forest/70 sm:text-sm">
            Select a photo to bring it forward
          </p>
        </div>
      </div>
    </section>
  );
}
