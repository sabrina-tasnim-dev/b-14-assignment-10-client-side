import { cn } from "cn";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-heading text-3xl font-semibold tracking-tight text-brand-charcoal sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base text-brand-forest sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
