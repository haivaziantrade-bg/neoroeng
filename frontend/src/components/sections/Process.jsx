import { BookOpen, Brain, ClipboardCheck, MessageCircle, Radio, Moon } from "lucide-react";

const steps = [
  {
    icon: BookOpen,
    title: "Лекция",
    desc: "Получавате ясна и структурирана информация — без излишни усложнения.",
  },
  {
    icon: Brain,
    title: "Активатори",
    desc: "Активирате мозъка със специални упражнения за фокус и асоциации.",
  },
  {
    icon: ClipboardCheck,
    title: "Фиксатори",
    desc: "Задачи за закрепване на новото знание чрез повторение и контекст.",
  },
  {
    icon: MessageCircle,
    title: "Speaking Boosters",
    desc: "Практикувате говорене с реални диалози, ситуации и бърза реакция.",
  },
  {
    icon: Radio,
    title: "Audio 14 Hz / 4 Hz",
    desc: "Слушате специални аудио програми за дълбоко запаметяване.",
  },
  {
    icon: Moon,
    title: "Нощно закрепване",
    desc: "Докато спите, мозъкът преглежда и затвърждава наученото.",
  },
];

export default function Process() {
  return (
    <section id="process" className="ne-section ne-section--alt" data-testid="section-process">
      <div className="ne-section__inner">
        <div className="ne-section__head">
          <span className="ne-overline">Block 05 — Процес</span>
          <h2 className="title">
            От нова информация → <span className="accent">до автоматична реч</span>
          </h2>
        </div>

        <div className="ne-timeline">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="ne-timeline__step"
                data-testid={`process-step-${i + 1}`}
              >
                <div className="num">0{i + 1} / 06</div>
                <div className="icon-wrap">
                  <Icon size={22} />
                </div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
