import type { Metadata } from "next";
import { AfterMealDelights } from "@/components/home/AfterMealDelights";
import { FeaturedPackages } from "@/components/home/FeaturedPackages";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PartnerCta } from "@/components/home/PartnerCta";
import { PopularCategories } from "@/components/home/PopularCategories";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import {
  attachPackageCategories,
  fetchPublicCategories,
  fetchPublicPackages,
} from "@/lib/api/packages";
import { fetchPublicReviews } from "@/lib/api/reviews";
import type { Category, Package, Review } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Catering for Every Occasion",
  description:
    "Discover catering packages for weddings, corporate events and private parties, request a booking and let professional catering teams handle the rest.",
};

type SectionResult<T> = { data: T; error: string | null };

function settle<T>(
  promise: Promise<T>,
  fallback: T,
  message: string
): Promise<SectionResult<T>> {
  return promise.then(
    (data): SectionResult<T> => ({ data, error: null }),
    (error: unknown): SectionResult<T> => ({
      data: fallback,
      error: error instanceof Error ? error.message : message,
    })
  );
}

export default async function HomePage() {
  const [packagesResult, categoriesResult, reviewsResult] = await Promise.all([
    settle(fetchPublicPackages(), [] as Package[], "Unable to load packages."),
    settle(
      fetchPublicCategories(),
      [] as Category[],
      "Unable to load categories."
    ),
    settle(fetchPublicReviews(), [] as Review[], "Unable to load reviews."),
  ]);

  const categories = categoriesResult.data;
  const featuredPackages = attachPackageCategories(
    packagesResult.data.filter((pkg) => pkg.status !== "draft"),
    categories
  ).slice(0, 4);

  return (
    <>
      <Hero />
      <FeaturedPackages
        packages={featuredPackages}
        error={packagesResult.error}
      />
      <HowItWorks />
      <PopularCategories
        categories={categories.slice(0, 4)}
        error={categoriesResult.error}
      />
      <AfterMealDelights />
      <WhyChooseUs />
      <Testimonials
        reviews={reviewsResult.data}
        error={reviewsResult.error}
      />
      <PartnerCta />
    </>
  );
}
