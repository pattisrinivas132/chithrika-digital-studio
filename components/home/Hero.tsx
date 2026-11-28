"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { HeroVideo } from "@/components/home/HeroVideo";
import { cn } from "@/lib/utils";

const EDGE_BLUR_SECONDS = 5;

export function Hero() {
  const [textBlurActive, setTextBlurActive] = useState(true);

  const updateTextBlur = (video: HTMLVideoElement) => {
    const secondsRemaining = video.duration - video.currentTime;
    const shouldBlur =
      video.currentTime < EDGE_BLUR_SECONDS ||
      (Number.isFinite(secondsRemaining) && secondsRemaining <= EDGE_BLUR_SECONDS);

    setTextBlurActive((current) => (current === shouldBlur ? current : shouldBlur));
  };

  return (
    <section
      data-surface="dark"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-charcoal text-ivory"
    >
      <HeroVideo onPlaybackUpdate={updateTextBlur} />
      <Container className="relative z-20 w-full py-28 text-center sm:py-36 lg:py-40">
        <div className="relative mx-auto w-fit max-w-full">
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-x-4 -inset-y-5 z-0 rounded-[2rem] transition-all duration-700 sm:-inset-x-6 sm:-inset-y-6",
              textBlurActive ? "bg-charcoal/35 backdrop-blur" : "bg-transparent backdrop-blur-none",
            )}
          />
          <div className="relative z-10">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold sm:text-xs">
              Photography &amp; films <span aria-hidden="true">·</span> Wanaparthy, Telangana
            </p>
            <h1 className="mx-auto mt-5 max-w-[12ch] text-balance font-display text-[clamp(3rem,6.5vw,7.25rem)] font-normal leading-[0.92] tracking-[-0.025em]">
              Your story,
              <br />
              <span className="text-gold">beautifully remembered.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-beige sm:mt-6 sm:text-base">
              Weddings, families and milestones, captured with care.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-8">
              <ButtonLink href="/portfolio" variant="solid-light">Explore portfolio</ButtonLink>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:text-gold"
              >
                Book a session
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
