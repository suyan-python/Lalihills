import { useReducedMotion } from "framer-motion";

export default function useDisableAmbientMotion() {
  const reduceMotion = useReducedMotion();
  const isTouchDevice =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  return Boolean(reduceMotion || isTouchDevice);
}
