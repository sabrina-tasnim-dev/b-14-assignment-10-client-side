import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRightIcon, UtensilsCrossedIcon } from "lucide-react";
import { cn } from "cn";
import type { MenuCategory } from "@/types";

type MenuCategoryCardProps = {
  category: MenuCategory;
  icon?: LucideIcon;
  className?: string;
};

export function MenuCategoryCard({
  category,
  icon: Icon = UtensilsCrossedIcon,
  className,
}: MenuCategoryCardProps) {
  const fit = category.imageFit ?? "contain";
  const isContain = fit === "contain";

  const body = (
    <>
      <div
        className={cn(
          "relative aspect-[4/3] w-full shrink-0 overflow-hidden",
          isContain && "bg-white"
        )}
      >
        {category.image ? (
          <>
            {isContain && (
              <Image
                src={category.image}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="scale-110 object-cover blur-lg"
                unoptimized
              />
            )}
            <Image
              src={category.image}
              alt={category.imageAlt ?? category.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={cn(
                "object-center",
                isContain
                  ? "object-contain p-[6%]"
                  : "object-cover transition-transform duration-500 group-hover:scale-105"
              )}
              unoptimized
            />
            {!isContain && (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/45 via-transparent to-transparent"
              />
            )}
          </>
        ) : (
          <div
            aria-hidden="true"
            className="relative flex h-full w-full items-center justify-center overflow-hidden bg-brand-light/50"
          >
            <span className="absolute -right-8 -top-10 size-32 rounded-full bg-brand-cream/80" />
            <span className="absolute -bottom-12 -left-8 size-40 rounded-full bg-brand-sage/40" />
            <span className="relative flex size-16 items-center justify-center rounded-2xl bg-white/85 text-brand-forest shadow-sm ring-1 ring-brand-forest/10 transition-transform duration-500 group-hover:scale-110">
              <Icon className="size-8" />
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
        <h3 className="font-heading text-lg font-semibold text-brand-charcoal">
          {category.name}
        </h3>
        {category.description && (
          <p className="text-sm leading-relaxed text-brand-forest/90">
            {category.description}
          </p>
        )}
        <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-semibold text-brand-orange">
          Explore
          <ArrowRightIcon
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>
    </>
  );

  const cardClasses =
    "group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-forest/10 outline-none transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-brand-orange/50 focus-visible:ring-3 focus-visible:ring-brand-orange/60";

  return (
    <li className={cn("h-full", className)}>
      {category.href ? (
        <Link href={category.href} className={cardClasses}>
          {body}
        </Link>
      ) : (
        <div className={cardClasses}>{body}</div>
      )}
    </li>
  );
}
