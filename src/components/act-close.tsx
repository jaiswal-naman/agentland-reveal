"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const QUOTE_TEXT =
  "The bottleneck was never intelligence. It was knowing where to aim it.";

export default function ActClose() {
  const containerRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const attributionRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Phase 1: Quote appears word by word
      if (quoteRef.current) {
        const words = quoteRef.current.querySelectorAll(".quote-word");
        tl.to(quoteRef.current, { opacity: 1, duration: 0.1 });
        tl.to(words, {
          opacity: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: "power2.out",
        });
      }

      // Attribution fades in
      tl.fromTo(
        attributionRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.2"
      );

      // Hold
      tl.to({}, { duration: 0.5 });

      // Fade out quote + attribution
      tl.to([quoteRef.current, attributionRef.current], {
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
      });

      // Final statement + CTA
      tl.fromTo(
        finalRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }
      );
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.3"
      );

      // Hold on final
      tl.to({}, { duration: 0.8 });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ background: "#09090B" }}
    >
      {/* Founder quote */}
      <div
        ref={quoteRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-8 opacity-0"
      >
        <p
          className="text-center font-light leading-relaxed tracking-tight"
          style={{
            fontSize: "clamp(24px, 3.5vw, 44px)",
            color: "#EDEDED",
            maxWidth: "800px",
          }}
        >
          {QUOTE_TEXT.split(" ").map((word, i) => (
            <span
              key={i}
              className="quote-word inline-block mr-[0.3em]"
              style={{ opacity: 0 }}
            >
              {word}
            </span>
          ))}
        </p>

        <div
          ref={attributionRef}
          className="mt-10 flex flex-col items-center opacity-0"
        >
          <span
            className="text-base font-medium"
            style={{ color: "#EDEDED" }}
          >
            Naman Jaiswal
          </span>
          <span className="text-sm mt-1" style={{ color: "#666" }}>
            NIT Rourkela &middot; YC Startup School &apos;26
          </span>
        </div>
      </div>

      {/* Final statement */}
      <div
        ref={finalRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-8 opacity-0"
      >
        <h2
          className="text-center font-semibold leading-tight tracking-tight gradient-text glow-indigo-strong"
          style={{
            fontSize: "clamp(36px, 6vw, 80px)",
            maxWidth: "900px",
          }}
        >
          Your business.
          <br />
          Automated.
        </h2>

        <div ref={ctaRef} className="mt-12 flex flex-col items-center gap-4 opacity-0">
          <a href="#audit" className="cta-button cta-primary">
            Get Your Free Audit
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <span className="text-xs" style={{ color: "#666" }}>
            No commitment. See your opportunities in 48 hours.
          </span>
        </div>
      </div>
    </section>
  );
}
