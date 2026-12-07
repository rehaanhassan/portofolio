import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-soft section-pad"
      aria-labelledby="about-heading"
    >
      <p
        aria-hidden
        className="decorative-type absolute top-6 left-[-3%] text-[clamp(5rem,18vw,13rem)] text-white/80"
      >
        ABOUT
      </p>

      <div className="container-full relative grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none">
            <div className="media-frame relative aspect-[4/5] overflow-hidden rounded-[1.35rem] shadow-[0_30px_80px_rgba(11,29,81,0.12)]">
              <Image
                src="/images/hero/window-lit-workspace.webp"
                alt="Documentary frame from a community co-working day"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 480px"
              />
            </div>
            <div className="absolute -right-3 -bottom-5 hidden w-40 overflow-hidden rounded-[1rem] border-[5px] border-soft shadow-xl md:block lg:-right-6">
              <div className="relative aspect-square">
                <Image
                  src="/images/hero/two-person-portrait.webp"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="160px"
                  aria-hidden
                />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="lg:pl-4">
            <p className="eyebrow text-primary">About</p>
            <h2 id="about-heading" className="display-md mt-4 text-navy">
              Quiet direction.
              <br />
              Honest moments.
            </h2>
            <div className="mt-6 max-w-lg space-y-4 text-base leading-relaxed text-muted md:text-lg">
              <p>
                I&apos;m an independent photographer and videographer based in
                the United Kingdom, working with people and brands who care about
                how a story feels.
              </p>
              <p>
                Whether it&apos;s an event, a portrait session or a short film,
                the approach stays the same: attentive observation, thoughtful
                light and edits that leave room for emotion.
              </p>
            </div>
            <Button href="/#contact" variant="ink" className="mt-8">
              Start a project
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
