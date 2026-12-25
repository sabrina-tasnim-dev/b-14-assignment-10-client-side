import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { cn } from "cn";
import type { MenuItem } from "@/types";

type MenuItemCardProps = {
  item: MenuItem;
  className?: string;
};

export function MenuItemCard({ item, className }: MenuItemCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-forest/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-brand-orange/50",
        className
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.imageAlt ?? item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center bg-brand-light/50 px-4 text-center"
          >
            <span className="text-sm font-medium text-brand-forest">
              {item.name}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        {item.category && (
          <Badge variant="secondary" className="w-fit">
            {item.category}
          </Badge>
        )}
        <h3 className="font-heading text-base font-semibold text-brand-charcoal">
          {item.name}
        </h3>
        {item.description && (
          <p className="text-sm leading-relaxed text-brand-forest/90">
            {item.description}
          </p>
        )}
      </div>
    </article>
  );
}
