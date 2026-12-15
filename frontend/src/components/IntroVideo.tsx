import { useEffect, useRef } from "react";

const reducedMotion = "(prefers-reduced-motion: reduce)";
const media = `${import.meta.env.BASE_URL}media/`;

export function IntroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    const preference =
      typeof window.matchMedia === "function"
        ? window.matchMedia(reducedMotion)
        : null;
    const sync = () => {
      if (!preference || preference.matches) {
        video.pause();
        return;
      }
      const playing = video.play();
      if (playing) playing.catch(() => undefined);
    };
    sync();
    preference?.addEventListener("change", sync);
    return () => preference?.removeEventListener("change", sync);
  }, []);
  return (
    <figure className="intro-video">
      <video
        ref={ref}
        src={`${media}intro.mp4`}
        poster={`${media}intro.jpg`}
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label="Gather in 20 seconds: a manager writes private feedback, an employee acknowledges it, and leaders see protected summaries."
      />
      <figcaption>Gather in 20 seconds</figcaption>
    </figure>
  );
}
