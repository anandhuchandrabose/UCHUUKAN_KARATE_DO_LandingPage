import React, { useState } from "react";
import { cn } from "@/lib/utils";

type AccordionItem = {
  id: number;
  title: string;
  imageUrl: string;
  caption?: string;
  description?: string;
};

interface InteractiveImageAccordionProps
  extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  cta?: {
    label: string;
    href: string;
  };
  items: AccordionItem[];
}

interface AccordionItemProps {
  item: AccordionItem;
  isActive: boolean;
  onActivate: () => void;
}

const AccordionImageItem: React.FC<AccordionItemProps> = ({
  item,
  isActive,
  onActivate,
}) => (
  <div
    onMouseEnter={onActivate}
    onFocus={onActivate}
    tabIndex={0}
    className={cn(
      "relative h-[420px] overflow-hidden rounded-3xl transition-all duration-700 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b91c1c]",
      isActive ? "w-[380px]" : "w-[70px]",
    )}
    aria-label={item.title}
  >
    <img
      src={item.imageUrl}
      alt={item.caption ?? item.title}
      className="absolute inset-0 h-full w-full object-cover"
      loading="lazy"
      onError={(event) => {
        const target = event.currentTarget as HTMLImageElement;
        target.onerror = null;
        target.src =
          "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=720&q=80";
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
    <span
      className={cn(
        "absolute text-center text-lg font-semibold uppercase tracking-[0.25em] text-white transition-all duration-300",
        isActive
          ? "left-1/2 top-10 w-auto -translate-x-1/2 translate-y-0 opacity-0 pointer-events-none"
          : "left-1/2 top-1/2 w-auto -translate-x-1/2 -translate-y-1/2 -rotate-90 opacity-100",
      )}
    >
      {item.title}
    </span>
    <div
      className={cn(
        "absolute left-1/2 w-[82%] max-w-[320px] -translate-x-1/2 text-white transition-all duration-300",
        isActive
          ? "bottom-6 opacity-100 translate-y-0 text-center"
          : "bottom-6 opacity-0 translate-y-6 pointer-events-none",
      )}
    >
      <p className="text-lg font-semibold uppercase tracking-[0.25em]">
        {item.title}
      </p>
      {item.description ? (
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          {item.description}
        </p>
      ) : null}
    </div>
  </div>
);

const InteractiveImageAccordion: React.FC<InteractiveImageAccordionProps> = ({
  eyebrow,
  title,
  description,
  cta,
  items,
  className,
  ...props
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items.length) {
    return null;
  }

  return (
    <section
      className={cn(
        "interactive-accordion mx-auto flex w-full flex-col gap-10 px-6 py-16 md:flex-row md:items-center md:gap-16 md:px-12 lg:px-20",
        className,
      )}
      {...props}
    >
      <div className="w-full space-y-6 text-center md:w-2/5 md:text-left">
        {eyebrow ? (
          <span className="text-sm uppercase tracking-[0.35em] text-[#b91c1c]">
            {eyebrow}
          </span>
        ) : null}
        <h2 className="text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-tight text-[#0f172a]">
          {title}
        </h2>
        {description ? (
          <p className="text-lg leading-relaxed text-[#334155]">{description}</p>
        ) : null}
        {cta ? (
          <a
            href={cta.href}
            className="inline-flex items-center justify-center rounded-full bg-[#b91c1c] px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-[#d63b3b]"
          >
            {cta.label}
          </a>
        ) : null}
      </div>

      <div className="w-full overflow-hidden md:w-3/5">
        <div className="flex items-center justify-center gap-4 overflow-x-auto rounded-[36px] bg-[#f8fafc] p-4 shadow-[0_35px_60px_-40px_rgba(15,23,42,0.25)]">
          {items.map((item, index) => (
            <AccordionImageItem
              key={item.id}
              item={item}
              isActive={index === activeIndex}
              onActivate={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { InteractiveImageAccordion };
