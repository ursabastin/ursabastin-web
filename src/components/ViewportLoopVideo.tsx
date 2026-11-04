"use client";

import React, { useEffect, useRef } from "react";

export default function ViewportLoopVideo() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isFullyInViewRef = useRef<boolean>(false);

  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame) return;

    const tryPlayWithFullAudio = async () => {
      if (!video || !isFullyInViewRef.current) return;
      try {
        video.muted = false;
        video.volume = 1.0;
        await video.play();
      } catch {
        // If browser blocks unmuted autoplay before first gesture, start frame loop and unmute on any gesture
        try {
          video.muted = true;
          await video.play();
        } catch {
          // Ignore if still blocked
        }
      }
    };

    const stopVideoAndAudio = () => {
      if (!video) return;
      if (!video.paused) {
        video.pause();
      }
    };

    const evaluateVisibility = () => {
      if (!frame || !video) return;
      if (document.hidden) {
        isFullyInViewRef.current = false;
        stopVideoAndAudio();
        return;
      }

      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const vw = window.innerWidth || document.documentElement.clientWidth;

      // Strictly require the COMPLETE video box to be inside the visible screen
      const fullyVisible =
        rect.height > 0 &&
        rect.width > 0 &&
        rect.top >= 0 &&
        rect.bottom <= vh &&
        rect.left >= 0 &&
        rect.right <= vw;

      isFullyInViewRef.current = fullyVisible;

      if (fullyVisible) {
        tryPlayWithFullAudio();
      } else {
        stopVideoAndAudio();
      }
    };

    const unlockAudioOnInteraction = () => {
      if (!video || !isFullyInViewRef.current) return;
      video.muted = false;
      video.volume = 1.0;
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    const observer = new IntersectionObserver(
      () => {
        evaluateVisibility();
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 0.95, 0.99, 1.0],
      }
    );

    observer.observe(frame);
    evaluateVisibility();

    window.addEventListener("scroll", evaluateVisibility, { passive: true });
    window.addEventListener("resize", evaluateVisibility, { passive: true });
    document.addEventListener("visibilitychange", evaluateVisibility);

    window.addEventListener("pointerdown", unlockAudioOnInteraction, {
      passive: true,
    });
    window.addEventListener("touchstart", unlockAudioOnInteraction, {
      passive: true,
    });
    window.addEventListener("keydown", unlockAudioOnInteraction, {
      passive: true,
    });
    window.addEventListener("click", unlockAudioOnInteraction, {
      passive: true,
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", evaluateVisibility);
      window.removeEventListener("resize", evaluateVisibility);
      document.removeEventListener("visibilitychange", evaluateVisibility);
      window.removeEventListener("pointerdown", unlockAudioOnInteraction);
      window.removeEventListener("touchstart", unlockAudioOnInteraction);
      window.removeEventListener("keydown", unlockAudioOnInteraction);
      window.removeEventListener("click", unlockAudioOnInteraction);
    };
  }, []);

  return (
    <div className="pt-2 space-y-2.5">
      <p className="text-xs font-semibold text-noir-bone tracking-wide">
        Enjoy this.
      </p>

      <div
        ref={frameRef}
        onContextMenu={(e) => e.preventDefault()}
        className="mx-auto w-full max-w-[380px] border-2 border-noir-bone bg-noir-bg p-2 shadow-sm select-none"
      >
        <div className="relative w-full aspect-square overflow-hidden border border-noir-border bg-noir-card">
          <video
            ref={videoRef}
            src="/media/enjoy-this.mp4"
            loop
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            className="w-full h-full object-cover pointer-events-none select-none"
          />
        </div>
      </div>
    </div>
  );
}
