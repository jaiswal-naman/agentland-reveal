"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AUDIT_ROWS = [
  {
    process: "Invoice Processing",
    hours: "340 hrs/month",
    savings: "$28,000/yr",
    priority: "High",
  },
  {
    process: "Customer Onboarding",
    hours: "180 hrs/month",
    savings: "$15,000/yr",
    priority: "High",
  },
  {
    process: "Report Generation",
    hours: "120 hrs/month",
    savings: "$9,600/yr",
    priority: "Medium",
  },
];

export default function ActProof() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);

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

      // Headline appears
      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      );

      // Hold
      tl.to({}, { duration: 0.3 });

      // Headline fades up, card floats in
      tl.to(headlineRef.current, {
        y: -60,
        opacity: 0.3,
        fontSize: "24px",
        duration: 0.8,
        ease: "power2.out",
      });

      tl.fromTo(
        cardRef.current,
        { opacity: 0, y: 80, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power2.out" },
        "-=0.4"
      );

      // Rows appear one by one
      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        tl.fromTo(
          row,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" },
          idx === 0 ? "-=0.2" : "-=0.1"
        );
      });

      // Hold
      tl.to({}, { duration: 0.4 });

      // CTA appears
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );

      // Hold on CTA
      tl.to({}, { duration: 0.6 });

      // Fade out everything
      tl.to([cardRef.current, ctaRef.current, headlineRef.current], {
        opacity: 0,
        duration: 0.6,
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
      {/* Headline */}
      <div
        ref={headlineRef}
        className="absolute inset-0 flex items-center justify-center px-8 opacity-0"
      >
        <h2
          className="text-center font-medium leading-tight tracking-tight"
          style={{
            fontSize: "clamp(28px, 4.5vw, 56px)",
            color: "#EDEDED",
            maxWidth: "900px",
          }}
        >
          See what you&apos;re leaving on the table.
        </h2>
      </div>

      {/* Audit card */}
      <div
        ref={cardRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-8 opacity-0"
      >
        <div
          className="glass-card glow-box w-full max-w-lg p-8"
          style={{
            background:
              "linear-gradient(135deg, rgba(26,26,31,0.9) 0%, rgba(17,17,19,0.95) 100%)",
          }}
        >
          {/* Card header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: "#6366F1" }}
              >
                Free Audit Preview
              </span>
              <h3
                className="text-lg font-medium mt-1"
                style={{ color: "#EDEDED" }}
              >
                Automation Opportunities
              </h3>
            </div>
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                background: "rgba(99, 102, 241, 0.1)",
                border: "1px solid rgba(99, 102, 241, 0.2)",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6366F1"
                strokeWidth="2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
          </div>

          {/* Rows */}
          <div className="flex flex-col gap-3">
            {AUDIT_ROWS.map((row, i) => (
              <div
                key={i}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                className="flex items-center justify-between py-3 px-4 rounded-lg opacity-0"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <div className="flex flex-col">
                  <span
                    className="text-sm font-medium"
                    style={{ color: "#EDEDED" }}
                  >
                    {row.process}
                  </span>
                  <span className="text-xs mt-0.5" style={{ color: "#666" }}>
                    {row.hours}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "#6366F1" }}
                  >
                    {row.savings}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background:
                        row.priority === "High"
                          ? "rgba(99,102,241,0.15)"
                          : "rgba(255,255,255,0.05)",
                      color:
                        row.priority === "High" ? "#818CF8" : "#666",
                    }}
                  >
                    {row.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div
            className="mt-4 pt-4 flex items-center justify-between"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
          >
            <span className="text-sm" style={{ color: "#A1A1A1" }}>
              Total Annual Savings
            </span>
            <span className="text-xl font-semibold gradient-text">
              $52,600
            </span>
          </div>
        </div>

        {/* CTA below card */}
        <div ref={ctaRef} className="mt-10 opacity-0">
          <a href="#audit" className="cta-button cta-ghost">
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
        </div>
      </div>
    </section>
  );
}
