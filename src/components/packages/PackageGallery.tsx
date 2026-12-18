"use client";

import Image from "next/image";
import { useState } from "react";
import { UtensilsCrossedIcon } from "lucide-react";
import { cn } from "cn";

type PackageGalleryProps = {
  images: string[];
  alt: string;
};

export function PackageGallery({ images, alt }: PackageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div
        aria-hidden="true"
        className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-brand-light/50 text-brand-forest"
      >
        <UtensilsCrossedIcon className="size-12" />
      </div>
    );
  }

  const selected = images[Math.min(selectedIndex, images.length - 1)];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-brand-light/40 ring-1 ring-brand-forest/10">
        <Image
          src={selected}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          priority
          unoptimized
        />
      </div>

      {images.length > 1 && (
        <ul className="flex flex-wrap gap-2">
          {images.map((image, index) => (
            <li key={image}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image ${index + 1} of ${images.length}`}
                aria-pressed={index === selectedIndex}
                className={cn(
                  "relative size-16 overflow-hidden rounded-lg ring-1 outline-none transition-all focus-visible:ring-3 focus-visible:ring-brand-orange/60",
                  index === selectedIndex
                    ? "ring-2 ring-brand-orange"
                    : "ring-brand-forest/20 hover:ring-brand-forest/50"
                )}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                  unoptimized
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
