import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, UtensilsCrossedIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Package } from "@/types";

type PackageCardProps = {
  pkg: Package;
};

export function PackageCard({ pkg }: PackageCardProps) {
  return (
    <Card className="h-full pt-0 transition-shadow hover:shadow-lg">
      {pkg.image ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={pkg.image}
            alt={pkg.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            unoptimized
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/10] w-full items-center justify-center bg-brand-light/60 text-brand-forest"
        >
          <UtensilsCrossedIcon className="size-8" />
        </div>
      )}
      <CardHeader className="pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {pkg.category?.name && <Badge variant="secondary">{pkg.category.name}</Badge>}
          <span className="text-sm font-semibold text-brand-orange">
            {pkg.pricePerPerson}
            <span className="font-normal text-muted-foreground"> / person</span>
          </span>
        </div>
        <CardTitle className="text-base">{pkg.name}</CardTitle>
        <CardDescription className="line-clamp-2">
          {pkg.description}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Link
          href={`/packages/${pkg.id}`}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          View details
          <ArrowRightIcon />
        </Link>
      </CardFooter>
    </Card>
  );
}
