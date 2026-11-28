"use client";

import { useEffect, useRef, useState } from "react";
import { cloudinaryImageUrl, cloudinaryVideoUrl } from "@/lib/cloudinary";

const VIDEO_PATH = "/images/brand/video.mp4";
const POSTER_PATH = "/images/home-refresh/home-wedding-ritual.webp";
const videoSrc = cloudinaryVideoUrl(VIDEO_PATH);
const posterSrc = cloudinaryImageUrl(POSTER_PATH, 1280);

export function HeroVideo({ onPlaybackUpdate }: { onPlaybackUpdate: (video: HTMLVideoElement) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const [userRequestedPlay, setUserRequestedPlay] = useState(false);
  const [preferences, setPreferences] = useState({ ready: false, reducedMotion: false, mobile: false });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const update = () => {
      setPreferences({ ready: true, reducedMotion: motionQuery.matches, mobile: mobileQuery.matches });
    };

    update();
    motionQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);
    return () => {
      motionQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
    };
  }, []);

  const autoPlay = preferences.ready && !preferences.reducedMotion && !preferences.mobile && !failed;
  const shouldLoadVideo =
    preferences.ready && !failed && (autoPlay || userRequestedPlay);

  useEffect(() => {
    if (preferences.reducedMotion && !userRequestedPlay) {
      videoRef.current?.pause();
    }
  }, [preferences.reducedMotion, userRequestedPlay]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      setPlaybackError(false);
      setUserRequestedPlay(true);
      if (!video.getAttribute("src")) {
        video.src = videoSrc;
        video.load();
      }
      void video.play().catch(() => setPlaybackError(true));
    } else {
      video.pause();
    }
  };

  const toggleAudio = () => {
    const video = videoRef.current;
    if (!video || !shouldLoadVideo || failed) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <>
      {failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 size-full bg-cover bg-center"
          style={{ backgroundImage: `url("${posterSrc}")` }}
        />
      )}
      <video
        ref={videoRef}
        className={`absolute inset-0 z-0 size-full object-cover${failed ? " hidden" : ""}`}
        aria-label="Chithrika Digital Studio brand film. Use the video controls to play or pause."
        autoPlay={autoPlay}
        muted
        loop
        playsInline
        preload={shouldLoadVideo ? "metadata" : "none"}
        poster={posterSrc}
        // Desktop autoplay is declared in markup; mobile/reduced-motion playback
        // attaches the source synchronously from the user's Play gesture.
        src={autoPlay ? videoSrc : undefined}
        onLoadedMetadata={(event) => onPlaybackUpdate(event.currentTarget)}
        onTimeUpdate={(event) => onPlaybackUpdate(event.currentTarget)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setFailed(true);
          setPlaying(false);
        }}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
      >
        Your browser does not support the video. A still image is shown instead.
      </video>
      <div className="absolute bottom-5 left-5 z-30 flex items-center gap-2">
        {!failed && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={playing ? "Pause hero video" : "Play hero video"}
            aria-pressed={playing}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-ivory/70 bg-charcoal/90 px-4 text-xs font-semibold text-ivory shadow-lg backdrop-blur transition-colors hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {playing ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current"><path d="M7 5h4v14H7zm6 0h4v14h-4z" /></svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current"><path d="M8 5v14l11-7z" /></svg>
            )}
            {playing ? "Pause" : "Play"} video
          </button>
        )}
        {shouldLoadVideo && !failed && (
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={muted ? "Unmute video audio" : "Mute video audio"}
            aria-pressed={!muted}
            className="inline-flex size-10 items-center justify-center rounded-full border border-ivory/70 bg-charcoal/90 text-ivory shadow-lg backdrop-blur transition-colors hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
              <path d="M4 10v4h4l5 4V6l-5 4H4Z" fill="currentColor" />
              {muted ? (
                <path d="m17 9 4 6m0-6-4 6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
              ) : (
                <path d="M16 9a5 5 0 0 1 0 6m2-8a8 8 0 0 1 0 10" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
              )}
            </svg>
          </button>
        )}
        {failed && (
          <p role="status" className="rounded-full border border-ivory/70 bg-charcoal/90 px-4 py-2 text-xs font-medium text-ivory shadow-lg">
            Video unavailable. Showing a still image.
          </p>
        )}
        {playbackError && !failed && (
          <p role="status" className="rounded-full border border-ivory/70 bg-charcoal/90 px-4 py-2 text-xs font-medium text-ivory shadow-lg">
            Video playback is unavailable. Showing a still image.
          </p>
        )}
      </div>
    </>
  );
}
