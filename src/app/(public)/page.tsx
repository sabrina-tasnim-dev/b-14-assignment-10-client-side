import type { Metadata } from "next";
import { AfterMealDelights } from "@/components/home/AfterMealDelights";
import { FeaturedPackages } from "@/components/home/FeaturedPackages";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PartnerCta } from "@/components/home/PartnerCta";
import { PopularCategories } from "@/components/home/PopularCategories";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export const metadata: Metadata = {
  title: "Catering for Every Occasion",
  description:
    "Discover catering packages for weddings, corporate events and private parties, request a booking and let professional catering teams handle the rest.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedPackages />
      <HowItWorks />
      <PopularCategories />
      <AfterMealDelights />
      <WhyChooseUs />
      <Testimonials />
      <PartnerCta />
    </>
  );
}
