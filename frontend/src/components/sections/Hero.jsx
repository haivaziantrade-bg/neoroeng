import { Activity, Sparkles } from "lucide-react";
import { useLeadForm } from "@/context/LeadFormContext";

export default function Hero() {
  const { openForm } = useLeadForm();

  return (
    <section id="hero" className="ne-hero" data-testid="section-hero">
      <div className="ne-hero__bg" aria-hidden="true">
        <div className="stars" />
        <div className="glow-orb a" />
        <div className="glow-orb b" />
        <div className="grid-overlay" />
      </div>

      <div className="ne-hero__content">
        <div className="ne-hero__pill">
          <span className="dot" />
          <span>NEURO · LANGUAGE · SYSTEM</span>
        </div>

        <h1 className="ne-hero__title">
          NeuroEnglish —{" "}
          <span className="accent">английски, който преминава в речта</span>
        </h1>

        <p className="ne-hero__subtitle">
          Система за активиране на дългосрочната памет чрез интерактивно обучение,
          speaking практика и аудио <strong>14 Hz / 4 Hz</strong>.
        </p>

        <p className="ne-hero__body">
          Повечето хора не се провалят в английския, защото са неспособни.
          Провалят се, защото учат по начин, който мозъкът не запаметява дългосрочно.{" "}
          <strong>NeuroEnglish е създаден, за да промени точно това.</strong>
        </p>

        <div className="ne-hero__cta-row">
          <button
            className="ne-btn"
            onClick={() => openForm("Hero — Запиши се за диагностика")}
            data-testid="hero-cta-button"
          >
            <Sparkles size={16} />
            Запиши се за диагностика
          </button>
          <a
            href="#problem"
            className="ne-btn ne-btn--ghost"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("problem")?.scrollIntoView({ behavior: "smooth" });
            }}
            data-testid="hero-scroll-button"
          >
            <Activity size={16} />
            Виж как работи
          </a>
        </div>

        <div className="ne-hero__stats">
          <div className="stat">
            <div className="num">20+ г.</div>
            <div className="label">Преподавателски опит</div>
          </div>
          <div className="stat">
            <div className="num">14 / 4 Hz</div>
            <div className="label">Audio активация</div>
          </div>
          <div className="stat">
            <div className="num">6 нива</div>
            <div className="label">На обучение</div>
          </div>
        </div>
      </div>
    </section>
  );
}
