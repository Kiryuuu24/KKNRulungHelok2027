// Satu-satunya tempat plugin GSAP didaftarkan.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Observer } from 'gsap/Observer';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger, Observer, useGSAP);
gsap.ticker.lagSmoothing(0);
export { gsap, ScrollTrigger, Observer, useGSAP };
