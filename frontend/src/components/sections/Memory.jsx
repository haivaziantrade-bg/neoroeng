const IMG = "https://customer-assets.emergentagent.com/job_646a43c0-5b8f-4562-825d-c670989e0fd7/artifacts/x37rqqpw_2%20%D0%9A%D1%80%D0%B0%D1%82%D0%BA%D0%BE%D1%81%D1%80%D0%BE%D1%87%D0%BD%D0%B0%20vs.%20%D0%B4%D1%8A%D0%BB%D0%B3%D0%BE%D1%81%D1%80%D0%BE%D1%87%D0%BD%D0%B0%20%D0%BF%D0%B0%D0%BC%D0%B5%D1%82.png";

export default function Memory() {
  return (
    <section id="memory" className="ne-section ne-section--alt" data-testid="section-memory">
      <div className="ne-section__inner">
        <div className="ne-section__head">
          <span className="ne-overline">Block 03 — Невро механизъм</span>
          <h2 className="title">
            Краткосрочна <span className="accent">vs.</span> дългосрочна памет
          </h2>
        </div>

        <div className="ne-split ne-split--reverse">
          <div className="ne-split__media">
            <img src={IMG} alt="Краткосрочна vs дългосрочна памет" loading="lazy" />
          </div>
          <div className="ne-split__text">
            <p>
              Когато учим нови думи или граматика, информацията първо влиза в{" "}
              <strong>краткосрочната памет</strong>. Там тя е лесно достъпна
              веднага след урок, но е нестабилна и бързо изчезва — особено при
              напрежение, претоварване и стрес.
            </p>
            <p>
              За свободна реч е необходима <strong>дългосрочната памет</strong>.
              Там се намират автоматичните реакции — както при родния език.
            </p>
            <div className="quote">
              Именно затова целта на NeuroEnglish не е просто да ви даде знания,
              а да помогне на мозъка ви да ги закрепи дълбоко и трайно.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
