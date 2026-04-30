import React from "react";
import { cn } from "@/lib/utils";
import { motion, useAnimation, useInView, type Variants } from "framer-motion";

const InfoIcon = ({ type }: { type: "website" | "phone" | "address" }) => {
  const icons = {
    website: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5 text-[#b91c1c]"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" x2="22" y1="12" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    ),
    phone: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5 text-[#b91c1c]"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
      </svg>
    ),
    address: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5 text-[#b91c1c]"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
        <circle cx="12" cy="10" r="3"></circle>
      </svg>
    ),
  };
  return <div className="mr-2 flex-shrink-0">{icons[type]}</div>;
};

type MotionSectionProps = React.ComponentPropsWithoutRef<typeof motion.section>;

interface HeroSectionProps extends Omit<MotionSectionProps, "title"> {
  logo?: {
    url: string;
    alt: string;
    text?: string;
  };
  slogan?: string;
  title: React.ReactNode;
  subtitle: string;
  callToAction: {
    text: string;
    href: string;
  };
  backgroundImage: string;
  backgroundAlt?: string;
  contactInfo: {
    website: string;
    phone: string;
    address: string;
  };
}

const HeroSection = React.forwardRef<HTMLDivElement, HeroSectionProps>(
  (
    {
      className,
      logo,
      slogan,
      title,
      subtitle,
      callToAction,
      backgroundImage,
      backgroundAlt = "Hero visual",
      contactInfo,
      ...props
    },
    ref,
  ) => {
    const sectionRef = React.useRef<HTMLDivElement | null>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.35 });
    const controls = useAnimation();
    const imageControls = useAnimation();

    React.useEffect(() => {
      if (isInView) {
        controls.start("visible");
        imageControls.start("visible");
      }
    }, [isInView, controls, imageControls]);

    const containerVariants: Variants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.15,
          delayChildren: 0.2,
        },
      },
    };

    const itemVariants: Variants = {
      hidden: { y: 20, opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: {
          duration: 0.5,
          ease: "easeOut",
        },
      },
    };

    const imageVariants: Variants = {
      hidden: {
        clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
      },
      visible: {
        clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
        transition: { duration: 1.2, ease: [0.83, 0, 0.17, 1] },
      },
    };

    const assignRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        sectionRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }
      },
      [ref],
    );

    return (
      <motion.section
        ref={assignRef}
        className={cn(
          "relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#0f172a] text-white md:flex-row",
          className,
        )}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        {...props}
      >
        <div className="relative flex w-full flex-col justify-between gap-12 px-8 py-10 md:w-1/2 md:px-12 md:py-14 lg:w-3/5 lg:px-16">
          <motion.header className="space-y-4" variants={itemVariants}>
            {logo && (
              <div className="flex items-center gap-3">
                {logo.url && (
                  <img src={logo.url} alt={logo.alt} className="h-9 w-auto" />
                )}
                <div className="grid gap-1">
                  {logo.text && (
                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/70">
                      {logo.text}
                    </p>
                  )}
                  {slogan && (
                    <p className="text-xs uppercase tracking-[0.35em] text-white/40">
                      {slogan}
                    </p>
                  )}
                </div>
              </div>
            )}
          </motion.header>

          <motion.main
            className="max-w-xl space-y-8"
            variants={containerVariants}
          >
            <motion.h1
              className="font-semibold leading-tight text-white"
              variants={itemVariants}
            >
              {title}
            </motion.h1>
            <motion.p
              className="text-lg leading-relaxed text-white/70"
              variants={itemVariants}
            >
              {subtitle}
            </motion.p>
            <motion.a
              href={callToAction.href}
              className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-white transition hover:bg-[#d63b3b]"
              variants={itemVariants}
            >
              {callToAction.text}
            </motion.a>
          </motion.main>

          <motion.footer className="mt-auto" variants={itemVariants}>
            <div className="grid grid-cols-1 gap-4 text-sm text-white/70 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <InfoIcon type="website" />
                <span>{contactInfo.website}</span>
              </div>
              <div className="flex items-center gap-3">
                <InfoIcon type="phone" />
                <span>{contactInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <InfoIcon type="address" />
                <span>{contactInfo.address}</span>
              </div>
            </div>
          </motion.footer>
        </div>

        <motion.div
          className="relative w-full overflow-hidden md:w-1/2 lg:w-2/5"
          variants={imageVariants}
          initial="hidden"
          animate={imageControls}
        >
          <img
            src={backgroundImage}
            alt={backgroundAlt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0f172a]/70 via-[#0f172a]/20 to-transparent" />
        </motion.div>
      </motion.section>
    );
  },
);

HeroSection.displayName = "HeroSection";

export { HeroSection };
