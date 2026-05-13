const IMG = "https://customer-assets.emergentagent.com/job_646a43c0-5b8f-4562-825d-c670989e0fd7/artifacts/dox9s8vr_1%20%D0%97%D0%B0%D1%89%D0%BE%20%D0%B1%D0%BB%D0%BE%D0%BA%D0%B8%D1%80%D0%B0%D1%82%D0%B5%2C%20%D0%BA%D0%BE%D0%B3%D0%B0%D1%82%D0%BE%20%D1%82%D1%80%D1%8F%D0%B1%D0%B2%D0%B0%20%D0%B4%D0%B0%20%D0%B3%D0%BE%D0%B2%D0%BE%D1%80%D0%B8%D1%82%D0%B5.png";

export default function Problem() {
  return (
    <section id="problem" className="ne-section" data-testid="section-problem">
      <div className="ne-section__inner">
        <div className="ne-section__head">
          <span className="ne-overline">Block 02 — Проблемът</span>
          <h2 className="title">
            Защо <span className="accent">блокирате</span>, когато трябва да говорите английски?
          </h2>
        </div>

        <div className="ne-split">
          <div className="ne-split__media">
            <img src={IMG} alt="Защо блокирате, когато трябва да говорите" loading="lazy" />
          </div>
          <div className="ne-split__text">
            <p>
              По време на урок всичко изглежда ясно. Разбирате думите. Разпознавате
              граматиката. Дори понякога можете спокойно да отговаряте.
            </p>
            <p>Но в реална ситуация внезапно:</p>
            <ul>
              <li>забравяте думи,</li>
              <li>започвате да превеждате,</li>
              <li>губите увереност,</li>
              <li>мислите твърде бавно,</li>
              <li>замълчавате.</li>
            </ul>
            <div className="quote">
              Това не е липса на способности. Това е начинът, по който мозъкът реагира под стрес.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
