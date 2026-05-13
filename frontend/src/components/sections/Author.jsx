const IMG = "https://customer-assets.emergentagent.com/job_646a43c0-5b8f-4562-825d-c670989e0fd7/artifacts/pm365h77_picture%207%20-%20photo.png";

export default function Author() {
  return (
    <section id="author" className="ne-section" data-testid="section-author">
      <div className="ne-section__inner">
        <div className="ne-section__head">
          <span className="ne-overline">Block 08 — Автор</span>
        </div>

        <div className="ne-author">
          <div className="ne-author__photo">
            <div className="ring" aria-hidden="true" />
            <img src={IMG} alt="Олга Христова" loading="lazy" />
          </div>
          <div className="ne-author__body">
            <h3>Олга Христова</h3>
            <div className="role">Преподавател · Психолог · Създател на NeuroEnglish</div>
            <p>
              Преподавател по английски с над <strong>20 години опит</strong> и психолог
              по образование.
            </p>
            <p>
              След години работа с ученици и възрастни се ражда NeuroEnglish — система,
              която комбинира езиково обучение, психология и работа с начина, по който
              мозъкът реално запаметява и използва информация.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
