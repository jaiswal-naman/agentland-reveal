"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROBLEMS = [
  "They don't know what to automate.",
  "They spend 80% of time on connectors.",
  "They hire teams they can't find.",
  "They drown in tools that don't talk to each other.",
];

function SplitWords({
  text,
  refCallback,
}: {
  text: string;
  refCallback: (el: HTMLDivElement | null) => void;
}) {
  return (
    <div
      ref={refCallback}
      className="absolute inset-0 flex items-center justify-center px-8 opacity-0"
    >
      <p
        className="text-center font-light leading-tight tracking-tight"
        style={{
          fontSize: "clamp(28px, 4.5vw, 56px)",
          color: "#EDEDED",
          maxWidth: "1000px",
        }}
      >
        {text.split(" ").map((word, i) => (
          <span
            key={i}
            className="inline-block mr-[0.3em] word-span"
            style={{ opacity: 0 }}
          >
            {word}
          </span>
        ))}
      </p>
    </div>
  );
}

export default function ActProblem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sentenceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bgPulseRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      sentenceRefs.current.forEach((sentenceEl, idx) => {
        if (!sentenceEl) return;
        const words = sentenceEl.querySelectorAll(".word-span");

        // Fade in the sentence container
        tl.to(sentenceEl, { opacity: 1, duration: 0.1 });

        // Reveal words one by one
        tl.to(words, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
        });

        // Background pulse
        if (bgPulseRef.current) {
          tl.fromTo(
            bgPulseRef.current,
            { opacity: 0 },
            { opacity: 0.06, duration: 0.2, ease: "power2.out" },
            "<"
          );
          tl.to(bgPulseRef.current, {
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          });
        }

        // Hold
        tl.to({}, { duration: 0.4 });

        // Fade out (except last one fades too)
        tl.to(sentenceEl, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
        });

        // Small gap between sentences
        if (idx < PROBLEMS.length - 1) {
          tl.to({}, { duration: 0.2 });
        }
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
      {/* Background pulse glow */}
      <div
        ref={bgPulseRef}
        className="absolute inset-0 opacity-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(99, 102, 241, 0.15), transparent)",
        }}
      />

      {PROBLEMS.map((text, i) => (
        <SplitWords
          key={i}
          text={text}
          refCallback={(el) => {
            sentenceRefs.current[i] = el;
          }}
        />
      ))}
    </section>
  );
}
