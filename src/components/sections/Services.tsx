"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { easeEditorial } from "@/lib/motion";
import { cn } from "@/lib/utils";

const services = [
  {
    number: "01",
    title: "Photography",
    description:
      "Events, portraits and commercial stills shaped by timing, light and quiet direction.",
    label: "Still · Light · Frame",
  },
  {
    number: "02",
    title: "Videography",
    description:
      "Cinematic coverage for celebrations, brand films and live moments that need a narrative arc.",
    label: "Motion · Story · Pace",
  },
  {
    number: "03",
    title: "Video editing",
    description:
      "Colour, pace and sound designed to feel intentional across web, social and presentation.",
    label: "Cut · Grade · Sound",
  },
  {
    number: "04",
    title: "Social content",
    description:
      "Short-form sequences built for platform rhythm without losing craft.",
    label: "Vertical · Rhythm · Feed",
  },
] as const;

type ServiceIndex = 0 | 1 | 2 | 3;

export function Services() {
  const [active, setActive] = useState<ServiceIndex>(0);
  const reduceMotion = !!useReducedMotion();
  const current = services[active];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white section-pad"
      aria-labelledby="services-heading"
    >
      <div className="container-full">
        <Reveal>
          <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-primary">Services</p>
              <h2
                id="services-heading"
                className="display-md mt-4 max-w-xl text-navy"
              >
                Craft across stills and motion.
              </h2>
            </div>
            <p className="max-w-xs text-sm text-muted md:text-right">
              Four focused offerings — chosen for storytelling, not package
              fluff.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <ol className="divide-y divide-line border-y border-line">
              {services.map((service, index) => {
                const isActive = active === index;
                return (
                  <li key={service.number}>
                    <button
                      type="button"
                      className={cn(
                        "focus-ring group flex w-full items-start gap-5 py-6 text-left transition-colors md:gap-8 md:py-7",
                        isActive ? "opacity-100" : "opacity-55 hover:opacity-90",
                      )}
                      onMouseEnter={() => setActive(index as ServiceIndex)}
                      onFocus={() => setActive(index as ServiceIndex)}
                      onClick={() => setActive(index as ServiceIndex)}
                      aria-pressed={isActive}
                    >
                      <span className="font-display pt-1 text-sm font-bold text-primary">
                        {service.number}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "font-display block text-[clamp(1.6rem,3vw,2.35rem)] leading-[0.95] font-bold tracking-[-0.04em] transition-colors",
                            isActive ? "text-navy" : "text-navy/80",
                          )}
                        >
                          {service.title}
                        </span>
                        <span
                          className={cn(
                            "mt-2 block max-w-md text-sm leading-relaxed text-muted transition-all md:text-[0.95rem]",
                            isActive
                              ? "max-h-24 opacity-100"
                              : "max-h-0 overflow-hidden opacity-0 md:max-h-24 md:opacity-70",
                          )}
                        >
                          {service.description}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="relative min-h-[360px] md:min-h-[460px] lg:min-h-full">
              <div className="relative sticky top-28 aspect-[4/5] overflow-hidden rounded-[1.25rem] md:rounded-[1.5rem] lg:absolute lg:inset-0 lg:aspect-auto">
                {services.map((service, index) => (
                  <motion.div
                    key={service.number}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: active === index ? 1 : 0,
                      scale: active === index ? 1 : 1.04,
                    }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.55, ease: easeEditorial }
                    }
                    aria-hidden={active !== index}
                  >
                    <ServicePoster
                      index={index as ServiceIndex}
                      reduceMotion={reduceMotion}
                      active={active === index}
                    />
                  </motion.div>
                ))}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#080f24]/70 via-[#080f24]/20 to-transparent p-5 pt-20 md:p-6 md:pt-24">
                  <p className="eyebrow text-white/55">{current.label}</p>
                  <p className="font-display mt-1 text-2xl font-bold tracking-[-0.04em] text-white md:text-3xl">
                    {current.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center md:mt-12">
            <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
              Clear packages for one-off projects and monthly content — starting
              from £70.
            </p>
            <Link
              href="/#pricing"
              className="focus-ring inline-flex items-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#152a63]"
            >
              View pricing
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServicePoster({
  index,
  reduceMotion,
  active,
}: {
  index: ServiceIndex;
  reduceMotion: boolean;
  active: boolean;
}) {
  switch (index) {
    case 0:
      return <PhotographyPoster reduceMotion={reduceMotion} active={active} />;
    case 1:
      return <VideographyPoster reduceMotion={reduceMotion} active={active} />;
    case 2:
      return <EditingPoster reduceMotion={reduceMotion} active={active} />;
    default:
      return <SocialPoster reduceMotion={reduceMotion} active={active} />;
  }
}

function PhotographyPoster({
  reduceMotion,
  active,
}: {
  reduceMotion: boolean;
  active: boolean;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#15285f]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#203987] via-[#3664e8] to-[#9bb4f5]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_75%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
      <div className="grain opacity-45" />

      <p
        aria-hidden
        className="font-display absolute -left-2 top-[6%] text-[clamp(6rem,24vw,10rem)] leading-none font-extrabold tracking-[-0.09em] text-white/[0.08]"
      >
        4:5
      </p>

      <motion.div
        className="absolute top-[18%] left-[10%] h-[48%] w-[54%] rounded-[1.15rem] bg-white/15 shadow-[0_30px_70px_rgba(8,15,36,0.28)] ring-1 ring-white/35 backdrop-blur-[1px]"
        animate={
          reduceMotion || !active
            ? undefined
            : { y: [0, -10, 0], rotate: [-3, -1.8, -3] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-[12%] rounded-[0.65rem] bg-gradient-to-b from-white/25 to-white/5" />
      </motion.div>

      <motion.div
        className="absolute right-[8%] bottom-[20%] h-[40%] w-[46%] rounded-[1rem] bg-[#0b1d51]/35 shadow-[0_24px_50px_rgba(8,15,36,0.25)] ring-1 ring-white/20"
        animate={
          reduceMotion || !active
            ? undefined
            : { y: [0, 12, 0], rotate: [5, 3.2, 5] }
        }
        transition={{
          duration: 7.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.25,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_24%,rgba(255,255,255,0.45),transparent_50%)]" />
      </motion.div>

      <motion.div
        className="absolute top-[34%] right-[22%] h-16 w-16 rounded-full bg-white/25 blur-md"
        animate={
          reduceMotion || !active ? undefined : { opacity: [0.35, 0.7, 0.35] }
        }
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function VideographyPoster({
  reduceMotion,
  active,
}: {
  reduceMotion: boolean;
  active: boolean;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b1538]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a2f74] via-[#152961] to-[#0b1538]" />
      <div className="grain opacity-40" />

      <div className="absolute inset-x-0 top-0 h-[11%] bg-black/50" />
      <div className="absolute inset-x-0 bottom-0 h-[11%] bg-black/50" />

      <p
        aria-hidden
        className="font-display absolute top-1/2 left-1/2 w-[130%] -translate-x-1/2 -translate-y-[58%] text-center text-[clamp(5rem,20vw,9rem)] leading-none font-extrabold tracking-[-0.09em] text-white/[0.07]"
      >
        16:9
      </p>

      <div className="absolute inset-x-0 top-[26%] h-[38%] overflow-hidden">
        <motion.div
          className="flex h-full gap-3 px-5"
          animate={
            reduceMotion || !active ? undefined : { x: ["0%", "-40%"] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-full w-[42%] shrink-0 rounded-[0.85rem] ring-1 ring-white/20",
                i % 3 === 0
                  ? "bg-gradient-to-br from-white/25 to-primary/40"
                  : i % 3 === 1
                    ? "bg-gradient-to-br from-primary/50 to-[#0b1d51]/40"
                    : "bg-white/10",
              )}
            />
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute top-[48%] left-[6%] h-px w-[88%] bg-gradient-to-r from-transparent via-white/60 to-transparent"
        animate={
          reduceMotion || !active ? undefined : { opacity: [0.25, 0.85, 0.35] }
        }
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function EditingPoster({
  reduceMotion,
  active,
}: {
  reduceMotion: boolean;
  active: boolean;
}) {
  const rows = [
    [18, 42, 28, 56, 22, 48, 34, 40],
    [30, 20, 46, 26, 52, 18, 38, 44],
    [14, 24, 18, 32, 16, 28, 22, 26],
  ];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#101b4a]">
      <div className="absolute inset-0 bg-gradient-to-tr from-[#0d1740] via-[#1d3485] to-[#5b7ef0]" />
      <div className="grain opacity-40" />

      <p
        aria-hidden
        className="font-display absolute top-[8%] left-5 text-[clamp(4rem,14vw,6.5rem)] leading-none font-extrabold tracking-[-0.08em] text-white/[0.08]"
      >
        CUT
      </p>

      <div className="absolute top-[20%] right-5 left-5 grid grid-cols-5 gap-2">
        {["#ffffff", "#d8e0f7", "#7ea0f5", "#3664e8", "#0b1d51"].map((swatch) => (
          <div
            key={swatch}
            className="h-8 rounded-md ring-1 ring-white/15"
            style={{ backgroundColor: swatch }}
          />
        ))}
      </div>

      <div className="absolute right-5 bottom-[18%] left-5 space-y-4">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex items-end gap-1.5">
            {row.map((height, i) => (
              <motion.div
                key={`${rowIndex}-${i}`}
                className={cn(
                  "flex-1 rounded-[3px]",
                  rowIndex === 0
                    ? "bg-white/85"
                    : rowIndex === 1
                      ? "bg-primary/80"
                      : "bg-white/25",
                )}
                style={{ height }}
                animate={
                  reduceMotion || !active
                    ? undefined
                    : { opacity: [0.55, 1, 0.7] }
                }
                transition={{
                  duration: 2.6 + i * 0.08,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: rowIndex * 0.12,
                }}
              />
            ))}
          </div>
        ))}
      </div>

      <motion.div
        className="absolute top-[34%] bottom-[16%] w-px bg-white"
        animate={
          reduceMotion || !active
            ? { left: "46%" }
            : { left: ["16%", "82%", "16%"] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function SocialPoster({
  reduceMotion,
  active,
}: {
  reduceMotion: boolean;
  active: boolean;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#142863]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#2a4bb8] via-[#1c3b94] to-[#101b4a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_30%,rgba(255,255,255,0.2),transparent_60%)]" />
      <div className="grain opacity-40" />

      <p
        aria-hidden
        className="font-display absolute top-[7%] right-[-1%] text-[clamp(4.5rem,18vw,8rem)] leading-none font-extrabold tracking-[-0.09em] text-white/[0.08]"
      >
        9:16
      </p>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex h-[68%] w-[72%] items-end justify-center gap-3">
          {[
            { height: "72%", tone: "bg-white/15", delay: 0 },
            { height: "92%", tone: "bg-gradient-to-b from-white/40 to-primary/50", delay: 0.12 },
            { height: "64%", tone: "bg-white/20", delay: 0.24 },
            { height: "80%", tone: "bg-primary/35", delay: 0.36 },
          ].map((bar, i) => (
            <motion.div
              key={i}
              className={cn(
                "w-[22%] rounded-full ring-1 ring-white/20",
                bar.tone,
                i === 1 && "shadow-[0_24px_50px_rgba(8,15,36,0.3)]",
              )}
              style={{ height: bar.height }}
              animate={
                reduceMotion || !active
                  ? undefined
                  : { y: [0, i % 2 === 0 ? -10 : 10, 0] }
              }
              transition={{
                duration: 5.8 + i * 0.35,
                repeat: Infinity,
                ease: "easeInOut",
                delay: bar.delay,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
