"use client";

import { useEffect, useRef, useState } from "react";
import { cloudinaryImageUrl, cloudinaryVideoUrl } from "@/lib/cloudinary";

const VIDEO_PATH = "/images/brand/video.mp4";
const POSTER_PATH = "/images/home-refresh/home-wedding-ritual.webp";
const videoSrc = cloudinaryVideoUrl(VIDEO_PATH);
const posterSrc = cloudinaryImageUrl(POSTER_PATH, 1280);
const VIDEO_LOAD_DELAY_MS = 450;

function playVideo(video: HTMLVideoElement) {
  void video.play().catch((error: unknown) => {
    if (error instanceof DOMException && ["AbortError", "NotAllowedError"].includes(error.name)) {
      return;
    }

    console.error("Could not play the homepage hero video.", error);
  });
}

export function HeroVideo() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!motionQuery.matches);

    update();
    motionQuery.addEventListener("change", update);
    return () => motionQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!motionAllowed || !("IntersectionObserver" in window)) return;

    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video) return;

    let loadTimeout: number | undefined;
    let sourceAttached = video.getAttribute("src") === videoSrc;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;

      if (!entry.isIntersecting) {
        if (loadTimeout !== undefined) {
          window.clearTimeout(loadTimeout);
          loadTimeout = undefined;
        }
        video.pause();
        return;
      }

      if (sourceAttached) {
        playVideo(video);
        return;
      }
      if (loadTimeout !== undefined) return;

      loadTimeout = window.setTimeout(() => {
        loadTimeout = undefined;
        if (!frame.isConnected || sourceAttached) return;

        video.src = videoSrc;
        sourceAttached = true;
        video.load();
        playVideo(video);
      }, VIDEO_LOAD_DELAY_MS);
    }, { rootMargin: "180px 0px", threshold: 0.1 });

    observer.observe(frame);
    return () => {
      observer.disconnect();
      if (loadTimeout !== undefined) window.clearTimeout(loadTimeout);
      video.pause();
    };
  }, [motionAllowed]);

  return (
    <div
      ref={frameRef}
      className="relative isolate aspect-[4/3] w-full min-w-0 overflow-hidden rounded-[1.5rem] border border-ivory/20 bg-charcoal shadow-[0_28px_80px_rgba(0,0,0,0.3)] sm:aspect-[16/11] md:aspect-[16/10]"
    >
      <video
        ref={videoRef}
        aria-hidden="true"
        tabIndex={-1}
        width={1280}
        height={800}
        className="absolute inset-0 size-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster={posterSrc}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[1rem] border border-ivory/10"
      />
    </div>
  );
}
