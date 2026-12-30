import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function revealOnScroll(trigger: Element | null, start = "top 85%") {
  return {
    trigger: trigger ?? undefined,
    start,
    once: true,
  };
}

export default gsap;
