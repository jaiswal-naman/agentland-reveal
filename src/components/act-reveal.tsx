"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TAGLINE_WORDS = ["Connect.", "Discover.", "Build.", "Deploy.", "Monitor."];

const PHASES = [
  {
    label: "CONNECT",
    headline: "Your systems, unified.",
    visual: "integration",
  },
  {
    label: "DISCOVER",
    headline: "Every opportunity, found.",
    visual: "scan",
  },
  {
    label: "BUILD",
    headline: "One click. It's live.",
    visual: "deploy",
  },
  {
    label: "MONITOR",
    headline: "Full visibility. Always.",
    visual: "dashboard",
  },
];

/* ── Mini visuals for each phase ─── */
function PhaseVisual({ type }: { type: string }) {
  if (type === "integration") {
    return (
      <div className="relative w-64 h-64 mx-auto mt-12">
        {/* Center hub */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full"
          style={{
            background:
              "linear-gradient(135deg, #6366F1, #818CF8)",
            boxShadow: "0 0 40px rgba(99, 102, 241, 0.4)",
          }}
        />
        {/* Orbiting nodes */}
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x = Math.cos(rad) * 100;
          const y = Math.sin(rad) * 100;
          return (
            <div key={i}>
              {/* Connection line */}
              <div
                className="absolute top-1/2 left-1/2 h-px origin-left"
                style={{
                  width: "100px",
                  background:
                    "linear-gradient(90deg, rgba(99,102,241,0.4), rgba(99,102,241,0.1))",
                  transform: `rotate(${deg}deg)`,
                }}
              />
              {/* Node */}
              <div
                className="absolute w-8 h-8 rounded-lg"
                style={{
                  top: `calc(50% + ${y}px - 16px)`,
                  left: `calc(50% + ${x}px - 16px)`,
                  background: "#1A1A1F",
                  border: "1px solid #2A2A30",
                  boxShadow: "0 0 20px rgba(99, 102, 241, 0.1)",
                }}
              />
            </div>
          );
        })}
      </div>
    );
  }

  if (type === "scan") {
    return (
      <div className="flex flex-col gap-3 mt-12 max-w-sm mx-auto">
        {["Invoice Processing", "Customer Onboarding", "Data Migration"].map(
          (item, i) => (
            <div
              key={i}
              className="glass-card px-5 py-3 flex items-center gap-3"
              style={{
                borderColor:
                  i === 0
                    ? "rgba(99, 102, 241, 0.3)"
                    : "#2A2A30",
              }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background:
                    i === 0 ? "#6366F1" : "#666",
                }}
              />
              <span
                className="text-sm font-light"
                style={{ color: i === 0 ? "#EDEDED" : "#A1A1A1" }}
              >
                {item}
              </span>
              <span
                className="ml-auto text-xs font-medium"
                style={{
                  color: i === 0 ? "#6366F1" : "#666",
                }}
              >
                {i === 0 ? "High Impact" : i === 1 ? "Medium" : "Quick Win"}
              </span>
            </div>
          )
        )}
      </div>
    );
  }

  if (type === "deploy") {
    return (
      <div
        className="mt-12 max-w-md mx-auto rounded-xl p-5 font-mono text-sm"
        style={{
          background: "#111113",
          border: "1px solid #2A2A30",
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div
            className="w-3 h-3 rounded-full"
            style={{ background: "#666" }}
          />
          <div
            className="w-3 h-3 rounded-full"
            style={{ background: "#666" }}
          />
          <div
            className="w-3 h-3 rounded-full"
            style={{ background: "#666" }}
          />
        </div>
        <div style={{ color: "#666" }}>$ agentland deploy invoice-agent</div>
        <div style={{ color: "#A1A1A1" }} className="mt-1">
          Building agent...
        </div>
        <div style={{ color: "#A1A1A1" }}>Connecting integrations...</div>
        <div className="mt-1" style={{ color: "#6366F1" }}>
          Agent deployed successfully.
        </div>
      </div>
    );
  }

  // dashboard
  return (
    <div
      className="mt-12 max-w-md mx-auto rounded-xl p-5"
      style={{
        background: "#111113",
        border: "1px solid #2A2A30",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium" style={{ color: "#A1A1A1" }}>
          Agent Performance
        </span>
        <span className="text-xs" style={{ color: "#666" }}>
          Live
        </span>
      </div>
      <div className="flex gap-6">
        {[
          { label: "Tasks/hr", value: "2,847" },
          { label: "Uptime", value: "99.9%" },
          { label: "Saved", value: "$42K" },
        ].map((m, i) => (
          <div key={i} className="flex flex-col">
            <span
              className="text-2xl font-semibold"
              style={{ color: i === 2 ? "#6366F1" : "#EDEDED" }}
            >
              {m.value}
            </span>
            <span className="text-xs mt-1" style={{ color: "#666" }}>
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ActReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const phaseRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Phase 0: Black pause
      tl.to({}, { duration: 0.5 });

      // Phase 1: "AgentLand." character by character
      if (brandRef.current) {
        const chars = brandRef.current.querySelectorAll(".char-span");
        tl.to(brandRef.current, { opacity: 1, duration: 0.1 });
        tl.to(chars, {
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
        });
      }

      // Hold on brand name
      tl.to({}, { duration: 0.4 });

      // Phase 2: Tagline words light up
      if (taglineRef.current) {
        const words = taglineRef.current.querySelectorAll(".tagline-word");
        tl.to(taglineRef.current, { opacity: 1, duration: 0.3 });
        words.forEach((word) => {
          tl.to(word, {
            color: "#6366F1",
            textShadow:
              "0 0 20px rgba(99,102,241,0.5), 0 0 40px rgba(99,102,241,0.25)",
            duration: 0.3,
            ease: "power2.out",
          });
          tl.to({}, { duration: 0.15 });
          tl.to(word, {
            color: "#EDEDED",
            textShadow: "none",
            duration: 0.4,
            ease: "power2.out",
          });
        });
      }

      // Hold
      tl.to({}, { duration: 0.3 });

      // Phase 3: Fade out brand + tagline
      tl.to([brandRef.current, taglineRef.current], {
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
      });

      // Phase 4: Each platform phase appears one at a time
      phaseRefs.current.forEach((phaseEl, idx) => {
        if (!phaseEl) return;

        tl.fromTo(
          phaseEl,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
        );

        // Hold
        tl.to({}, { duration: 0.6 });

        // Fade out
        if (idx < PHASES.length - 1) {
          tl.to(phaseEl, {
            opacity: 0,
            y: -40,
            duration: 0.5,
            ease: "power2.in",
          });
          tl.to({}, { duration: 0.2 });
        } else {
          // Last phase fades out too
          tl.to(phaseEl, {
            opacity: 0,
            duration: 0.6,
            ease: "power2.in",
          });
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
      {/* Brand name: character by character */}
      <div
        ref={brandRef}
        className="absolute inset-0 flex flex-col items-center justify-center opacity-0"
      >
        <h1
          className="font-semibold tracking-tight leading-none"
          style={{
            fontSize: "clamp(60px, 10vw, 120px)",
          }}
        >
          {"AgentLand.".split("").map((char, i) => (
            <span
              key={i}
              className="char-span inline-block"
              style={{ opacity: 0, color: "#EDEDED" }}
            >
              {char}
            </span>
          ))}
        </h1>

        {/* Tagline below brand */}
        <div
          ref={taglineRef}
          className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2 opacity-0"
          style={{
            fontSize: "clamp(16px, 2vw, 24px)",
          }}
        >
          {TAGLINE_WORDS.map((word, i) => (
            <span
              key={i}
              className="tagline-word font-light tracking-wide"
              style={{ color: "#A1A1A1" }}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Four phases */}
      {PHASES.map((phase, i) => (
        <div
          key={i}
          ref={(el) => {
            phaseRefs.current[i] = el;
          }}
          className="absolute inset-0 flex flex-col items-center justify-center px-8 opacity-0"
        >
          <span
            className="text-sm font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: "#6366F1" }}
          >
            {phase.label}
          </span>
          <h2
            className="text-center font-medium leading-tight tracking-tight"
            style={{
              fontSize: "clamp(28px, 4vw, 52px)",
              color: "#EDEDED",
              maxWidth: "800px",
            }}
          >
            {phase.headline}
          </h2>
          <PhaseVisual type={phase.visual} />
        </div>
      ))}
    </section>
  );
}
