import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// The browser bar of a phone comes and goes: it must not move the page
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
