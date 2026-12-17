"use client";

import Image from "next/image";
import { useState } from "react";
import { UtensilsCrossedIcon } from "lucide-react";
import { cn } from "cn";

export type HeroImageItem = {
  src: string;
  alt: string;
  available: boolean;
};

type SlotPosition = {
  x: number;
  y: number;
  rotate: number;
  scale: number;
};

const POSITIONS: SlotPosition[] = [
  { x: 0, y: 0, rotate: 0, scale: 1 },
  { x: 7, y: -5, rotate: -3, scale: 0.95 },
  { x: 14, y: -10, rotate: 4, scale: 0.9 },
];

const PLACEHOLDER_TINTS = [
  "bg-brand-light text-brand-forest",
  "bg-brand-sage text-brand-charcoal",
  "bg-white text-brand-forest",
];

export function HeroImageStack({ images }: { images: HeroImageItem[] }) {
  const [stack, setStack] = useState<number[]>(() =>
    images.map((_, index) => index).reverse()
  );

  function bringToFront(id: number) {
    setStack((previous) => {
      if (previous[previous.length - 1] === id) return previous;
      return [...previous.filter((item) => item !== id), id];
    });
  }

  return (
    <div className="relative mx-auto w-full max-w-xl px-[11%] pt-[11%] pb-[2%]">
      <div className="relative aspect-[3/2] w-full">
        {images.map((image, id) => {
          const depth = stack.indexOf(id);
          const distanceFromFront = stack.length - 1 - depth;
          const position =
            POSITIONS[Math.min(distanceFromFront, POSITIONS.length - 1)];
          const isFront = distanceFromFront === 0;

          return (
            <button
              key={image.src}
              type="button"
              aria-pressed={isFront}
              aria-label={`Bring ${image.alt} to front`}
              onClick={() => bringToFront(id)}
              className={cn(
                "absolute inset-0 cursor-pointer overflow-hidden rounded-2xl bg-white ring-1 ring-brand-charcoal/10 outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/70 motion-reduce:transition-none!",
                isFront
                  ? "shadow-2xl"
                  : "shadow-xl hover:ring-brand-orange/50 hover:shadow-2xl"
              )}
              style={{
                transform: `translate(${position.x}%, ${position.y}%) rotate(${position.rotate}deg) scale(${position.scale})`,
                zIndex: depth + 1,
                transitionProperty: "transform, box-shadow",
                transitionDuration: "500ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {image.available ? (
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 75vw, (max-width: 1024px) 45vw, 40vw"
                  className="object-cover object-center"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-full w-full flex-col items-center justify-center gap-2",
                    PLACEHOLDER_TINTS[id % PLACEHOLDER_TINTS.length]
                  )}
                >
                  <UtensilsCrossedIcon className="size-9" />
                  <span className="text-[11px] font-medium tracking-widest uppercase">
                    Photo coming soon
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
