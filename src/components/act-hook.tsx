"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ActHook() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stat79Ref = useRef<HTMLDivElement>(null);
  const sub79Ref = useRef<HTMLDivElement>(null);
  const stat11Ref = useRef<HTMLDivElement>(null);
  const sub11Ref = useRef<HTMLDivElement>(null);
  const gapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Phase 1: 79% fades in
      tl.fromTo(
        stat79Ref.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }
      );

      // Phase 1b: subtitle fades in
      tl.fromTo(
        sub79Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.3"
      );

      // Hold
      tl.to({}, { duration: 0.5 });

      // Phase 2: 79% shrinks and fades, 11% appears
      tl.to(stat79Ref.current, {
        opacity: 0,
        scale: 0.7,
        duration: 0.8,
        ease: "power2.in",
      });
      tl.to(
        sub79Ref.current,
        { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" },
        "<"
      );

      tl.fromTo(
        stat11Ref.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
        "-=0.3"
      );
      tl.fromTo(
        sub11Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.3"
      );

      // Hold
      tl.to({}, { duration: 0.5 });

      // Phase 3: Both stats fade, gap text appears
      tl.to(stat11Ref.current, {
        opacity: 0,
        scale: 0.7,
        duration: 0.8,
        ease: "power2.in",
      });
      tl.to(
        sub11Ref.current,
        { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" },
        "<"
      );

      tl.fromTo(
        gapRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
        "-=0.3"
      );

      // Hold on gap text
      tl.to({}, { duration: 0.8 });

      // Fade out at end
      tl.to(gapRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.in",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ background: "#09090B" }}
    >
      {/* 79% stat */}
      <div
        ref={stat79Ref}
        className="absolute inset-0 flex flex-col items-center justify-center opacity-0"
      >
        <span
          className="font-light tracking-tighter leading-none"
          style={{
            fontSize: "clamp(100px, 15vw, 180px)",
            color: "#EDEDED",
          }}
        >
          79%
        </span>
        <p
          ref={sub79Ref}
          className="mt-4 text-center font-light tracking-wide opacity-0"
          style={{
            fontSize: "clamp(18px, 2.5vw, 28px)",
            color: "#A1A1A1",
            maxWidth: "600px",
          }}
        >
          of companies are adopting AI agents
        </p>
      </div>

      {/* 11% stat */}
      <div
        ref={stat11Ref}
        className="absolute inset-0 flex flex-col items-center justify-center opacity-0"
      >
        <span
          className="font-light tracking-tighter leading-none gradient-text glow-indigo"
          style={{
            fontSize: "clamp(100px, 15vw, 180px)",
          }}
        >
          11%
        </span>
        <p
          ref={sub11Ref}
          className="mt-4 text-center font-light tracking-wide opacity-0"
          style={{
            fontSize: "clamp(18px, 2.5vw, 28px)",
            color: "#A1A1A1",
            maxWidth: "600px",
          }}
        >
          have reached production
        </p>
      </div>

      {/* Gap text */}
      <div
        ref={gapRef}
        className="absolute inset-0 flex items-center justify-center px-8 opacity-0"
      >
        <h2
          className="text-center font-medium leading-tight tracking-tight"
          style={{
            fontSize: "clamp(32px, 5vw, 64px)",
            color: "#EDEDED",
            maxWidth: "900px",
          }}
        >
          That gap costs companies everything.
        </h2>
      </div>
    </section>
  );
}
