"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";

const SHOWREEL_SRC = "/videos/showreel/showreel.mp4";
const SHOWREEL_POSTER =
  "/images/projects/community-coworking/busy-workspace.webp";

export function Showreel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], [48, -48]);
  const numberX = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video || unavailable) return;
    if (video.paused) {
      try {
        await video.play();
        setPlaying(true);
      } catch {
        setUnavailable(true);
      }
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="showreel"
      className="relative z-10 overflow-hidden bg-white section-pad-sm pt-16 md:pt-24 lg:pt-28"
      aria-labelledby="showreel-heading"
    >
      <div className="container-full">
        <div className="grid items-end gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <Reveal>
            <div className="relative max-w-md pb-2 lg:pb-10">
              <motion.span
                aria-hidden
                className="decorative-type absolute -top-10 -left-4 text-[clamp(5rem,14vw,9rem)] text-soft"
                style={reduceMotion ? undefined : { x: numberX }}
              >
                01
              </motion.span>
              <p className="eyebrow relative text-primary">Showreel</p>
              <h2
                id="showreel-heading"
                className="display-md relative mt-4 text-navy"
              >
                Motion with intention.
              </h2>
              <p className="relative mt-5 text-base leading-relaxed text-muted md:text-lg">
                A cinematic cut of recent stills and film — paced for atmosphere,
                not noise.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <motion.div
              className="relative"
              style={reduceMotion ? undefined : { y: mediaY }}
            >
              <div className="media-frame relative aspect-[16/10] rounded-[1.25rem] shadow-[0_40px_100px_rgba(11,29,81,0.14)] md:rounded-[1.5rem]">
                <Image
                  src={SHOWREEL_POSTER}
                  alt="Showreel still from community co-working coverage"
                  fill
                  className={`object-cover transition-opacity duration-500 ${playing ? "opacity-0" : "opacity-100"}`}
                  sizes="(max-width: 1024px) 100vw, 70vw"
                />
                <video
                  ref={videoRef}
                  className="absolute inset-0 h-full w-full object-cover"
                  poster={SHOWREEL_POSTER}
                  playsInline
                  preload="none"
                  controls={playing}
                  onEnded={() => setPlaying(false)}
                  onPause={() => setPlaying(false)}
                  onPlay={() => setPlaying(true)}
                  onError={() => setUnavailable(true)}
                >
                  <source src={SHOWREEL_SRC} type="video/mp4" />
                </video>

                {!playing ? (
                  <button
                    type="button"
                    onClick={togglePlayback}
                    className="focus-ring group absolute inset-0 flex items-center justify-center"
                    aria-label={
                      unavailable
                        ? "Showreel video not available yet"
                        : "Play showreel"
                    }
                  >
                    <span className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-navy/10" />
                    <span className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-white text-navy shadow-xl transition-transform duration-300 group-hover:scale-105 md:h-20 md:w-20">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                    {unavailable ? (
                      <span className="absolute right-4 bottom-4 left-4 rounded-full bg-black/55 px-4 py-2 text-center text-xs text-white backdrop-blur-sm md:left-auto md:max-w-xs md:text-sm">
                        Add{" "}
                        <code className="font-mono">
                          public/videos/showreel/showreel.mp4
                        </code>{" "}
                        to enable playback.
                      </span>
                    ) : null}
                  </button>
                ) : null}
              </div>

              <p className="mt-4 flex items-center justify-between text-sm text-muted">
                <span>Highlight reel</span>
                <span className="font-display text-navy/40">01 / Showreel</span>
              </p>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}