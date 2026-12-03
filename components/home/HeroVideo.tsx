"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cloudinaryVideoUrl } from "@/lib/cloudinary";

const VIDEO_LOAD_DELAY_MS = 450;

function playVideo(video: HTMLVideoElement) {
  void video.play().catch((error: unknown) => {
    if (error instanceof DOMException && ["AbortError", "NotAllowedError"].includes(error.name)) {
      return;
    }

    console.error("Could not play the homepage hero video.", error);
  });
}

export function HeroVideo({ videoPath, posterPath }: { videoPath?: string; posterPath?: string }) {
  const videoSrc = videoPath ? cloudinaryVideoUrl(videoPath) : undefined;
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [posterReady, setPosterReady] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!motionQuery.matches);

    update();
    motionQuery.addEventListener("change", update);
    return () => motionQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!videoSrc || (posterPath && !posterReady) || !motionAllowed || !("IntersectionObserver" in window)) return;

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
    }, { rootMargin: "0px", threshold: 0.1 });

    observer.observe(frame);
    return () => {
      observer.disconnect();
      if (loadTimeout !== undefined) window.clearTimeout(loadTimeout);
      video.pause();
    };
  }, [motionAllowed, posterPath, posterReady, videoSrc]);

  return (
    <div
      ref={frameRef}
      className="hero-film-frame relative isolate aspect-[4/3] w-full min-w-0 overflow-hidden rounded-[1.5rem] border border-ivory/20 bg-charcoal shadow-[0_28px_80px_rgba(0,0,0,0.3)] sm:aspect-[16/11] md:aspect-[16/10]"
    >
      {posterPath && <Image
        src={posterPath}
        alt=""
        fill
        sizes="(min-width: 1408px) 720px, (min-width: 1024px) 54vw, calc(100vw - 40px)"
        loading="eager"
        fetchPriority="high"
        onLoad={() => setPosterReady(true)}
        onError={() => setPosterReady(true)}
        className="object-cover"
      />}
      {videoPath && <video
        ref={videoRef}
        aria-hidden="true"
        tabIndex={-1}
        width={1280}
        height={800}
        className="absolute inset-0 size-full object-cover"
        style={{ opacity: hasPlayed ? 1 : 0 }}
        onPlaying={() => setHasPlayed(true)}
        muted
        loop
        playsInline
        preload="none"
      />}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[1rem] border border-ivory/10"
      />
    </div>
  );
}
