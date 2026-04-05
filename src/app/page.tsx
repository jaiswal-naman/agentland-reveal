import ActHook from "@/components/act-hook";
import ActProblem from "@/components/act-problem";
import ActReveal from "@/components/act-reveal";
import ActProof from "@/components/act-proof";
import ActClose from "@/components/act-close";

export default function Home() {
  return (
    <main>
      {/* ACT 1 — THE HOOK: 79% → 11% → gap (pins for 300vh) */}
      <ActHook />

      {/* Variable spacing between acts */}
      <div style={{ height: "200px" }} aria-hidden="true" />

      {/* ACT 2 — THE PROBLEM: Four problem statements (pins for 200vh) */}
      <ActProblem />

      {/* Variable spacing */}
      <div style={{ height: "150px" }} aria-hidden="true" />

      {/* ACT 3 — THE REVEAL: AgentLand + 4 phases (pins for 400vh) */}
      <ActReveal />

      {/* Variable spacing */}
      <div style={{ height: "180px" }} aria-hidden="true" />

      {/* ACT 4 — THE PROOF: Free audit card (pins for 200vh) */}
      <ActProof />

      {/* Variable spacing */}
      <div style={{ height: "120px" }} aria-hidden="true" />

      {/* ACT 5 — THE CLOSE: Founder quote + final CTA (pins for 150vh) */}
      <ActClose />

      {/* Bottom padding so the last section can unpin cleanly */}
      <div style={{ height: "50vh" }} aria-hidden="true" />
    </main>
  );
}
