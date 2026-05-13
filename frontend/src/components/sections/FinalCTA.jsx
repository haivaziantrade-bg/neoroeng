import { Sparkles } from "lucide-react";
import { useLeadForm } from "@/context/LeadFormContext";

const reasons = [
  "са започвали много пъти",
  "разбират, но не говорят",
  "искат увереност",
  "искат английският да стане естествена част от живота им",
];

export default function FinalCTA() {
  const { openForm } = useLeadForm();
  return (
    <section id="cta" className="ne-final" data-testid="section-final-cta">
      <div className="ne-final__bg" aria-hidden="true" />
      <div className="ne-final__inner">
        <span className="ne-overline">Block 09 — Запиши се сега</span>
        <h2>
          Спрете да се мъчите с английския. Започнете да използвате мозъка си на{" "}
          <span className="max">MAX</span>
        </h2>
        <p>NeuroEnglish е създаден за хора, които:</p>
        <ul>
          {reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <button
          className="ne-btn"
          onClick={() => openForm("Final CTA — Запиши се за диагностика")}
          data-testid="final-cta-button"
        >
          <Sparkles size={16} />
          Запиши се за диагностика
        </button>
      </div>
    </section>
  );
}
