import { useEffect } from "react";
import Lenis from "lenis";

const SmoothScroll = () => {
  useEffect(() => {
    const prefersNativeScroll = window.matchMedia(
      "(prefers-reduced-motion: reduce), (pointer: coarse)",
    );

    if (prefersNativeScroll.matches) return undefined;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.15,
      smoothWheel: true,
      syncTouch: true,
      wheelMultiplier: 0.8,
      anchors: true,
    });

    let frameId;
    const animate = (time) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(animate);
    };

    const start = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(frameId);
        lenis.stop();
      } else {
        lenis.start();
        start();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    start();

    return () => {
      cancelAnimationFrame(frameId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      lenis.destroy();
    };
  }, []);

  return null;
};

export default SmoothScroll;
