import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  text,
  center,
  light,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className={cn("eyebrow", light && "!text-ochre")}>{eyebrow}</p>
      <h2
        className={cn(
          "mt-3 text-3xl leading-tight font-semibold md:text-5xl",
          light ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed",
            light ? "text-white/75" : "text-ink-soft",
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}
