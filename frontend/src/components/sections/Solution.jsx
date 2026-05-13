import { Sparkles } from "lucide-react";
import { useLeadForm } from "@/context/LeadFormContext";

const IMG = "https://customer-assets.emergentagent.com/job_646a43c0-5b8f-4562-825d-c670989e0fd7/artifacts/qv1vs10h_3%20%D0%BA%D0%B0%D0%BA%20%D0%BC%D0%BE%D0%B7%D1%8A%D0%BA%20%D0%B7%D0%B0%D0%BF%D0%BE%D0%BC%D0%BD%D1%8F.png";

export default function Solution() {
  const { openForm } = useLeadForm();
  return (
    <section id="solution" className="ne-section" data-testid="section-solution">
      <div className="ne-section__inner">
        <div className="ne-section__head">
          <span className="ne-overline">Block 04 — Решението</span>
          <h2 className="title">
            NeuroEnglish прехвърля знанията{" "}
            <span className="accent">в дългосрочната памет</span>
          </h2>
        </div>

        <div className="ne-split">
          <div className="ne-split__media">
            <img src={IMG} alt="Как мозъкът запомня английски думи" loading="lazy" />
          </div>
          <div className="ne-split__text">
            <p>
              Вместо просто да слушате уроци и да запаметявате механично, системата
              активира мозъка на няколко нива едновременно. Обучението комбинира:
            </p>
            <ul>
              <li>кратки видео уроци,</li>
              <li>vocabulary система,</li>
              <li>интерактивни активатори,</li>
              <li>упражнения за фиксация,</li>
              <li>speaking практика,</li>
              <li>аудио 14 Hz / 4 Hz.</li>
            </ul>
            <p>
              Всички елементи работят заедно, за да превърнат английския в{" "}
              <strong>автоматична реакция</strong>, а не в теория, която забравяте след
              два дни.
            </p>
            <button
              className="ne-btn mt-4"
              onClick={() => openForm("Solution — Запиши се за диагностика")}
              data-testid="solution-cta-button"
            >
              <Sparkles size={16} />
              Запиши се за диагностика
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
