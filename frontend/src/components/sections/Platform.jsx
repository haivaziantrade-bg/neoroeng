import {
  Video,
  Sparkles,
  Mic,
  Headphones,
  TrendingUp,
  Smartphone,
} from "lucide-react";

const features = [
  {
    icon: Video,
    title: "Кратки и ясни уроци",
    desc: "Структурирана информация на малки порции — без претоварване.",
  },
  {
    icon: Sparkles,
    title: "Интерактивни упражнения",
    desc: "Активатори, фиксатори и игри за дълбоко запаметяване.",
  },
  {
    icon: Mic,
    title: "Speaking практика",
    desc: "Реални диалози и ситуации за бърза речева реакция.",
  },
  {
    icon: Headphones,
    title: "Audio 14 Hz / 4 Hz",
    desc: "Интегрирана аудио система за активация на мозъка.",
  },
  {
    icon: TrendingUp,
    title: "Проследяване на прогреса",
    desc: "Виждате растежа си стъпка по стъпка, ясно и измеримо.",
  },
  {
    icon: Smartphone,
    title: "Телефон · таблет · компютър",
    desc: "Учете отвсякъде, дори при натоварен график.",
  },
];

export default function Platform() {
  return (
    <section id="platform" className="ne-section ne-section--alt" data-testid="section-platform">
      <div className="ne-section__inner">
        <div className="ne-section__head">
          <span className="ne-overline">Block 07 — Платформа</span>
          <h2 className="title">
            Удобна платформа, създадена за <span className="accent">реалния живот</span>
          </h2>
          <p className="sub">
            Всичко е организирано така, че да можете да учите дори при натоварен график.
          </p>
        </div>

        <div className="ne-features">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="ne-features__item"
                data-testid={`platform-feature-${i + 1}`}
              >
                <div className="ico">
                  <Icon size={20} />
                </div>
                <div>
                  <h5>{f.title}</h5>
                  <p>{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
