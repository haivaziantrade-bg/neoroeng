const IMG = "https://customer-assets.emergentagent.com/job_646a43c0-5b8f-4562-825d-c670989e0fd7/artifacts/dmzqorqb_PICTURE%205%20-%20%D0%BA%D0%B0%D0%BA%20%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D1%8F%D1%82%20%D0%B0%D1%83%D0%B4%D0%B8%D0%BE.png";

export default function Audio() {
  return (
    <section id="audio" className="ne-section" data-testid="section-audio">
      <div className="ne-section__inner">
        <div className="ne-section__head">
          <span className="ne-overline">Block 06 — Audio 14 Hz / 4 Hz</span>
          <h2 className="title">
            Английският <span className="accent">продължава да се активира</span> дори извън урока
          </h2>
          <p className="sub">
            Към всеки урок получавате специални аудио файлове с 14 Hz и 4 Hz честоти —
            бета вълни за фокус през деня и тета вълни за дълбока фиксация преди сън.
          </p>
        </div>

        <div className="ne-split ne-split--reverse">
          <div className="ne-split__media">
            <img src={IMG} alt="Как работят аудио честоти 14 Hz / 4 Hz" loading="lazy" />
          </div>
          <div className="ne-split__text">
            <p>
              <strong>14 Hz — Beta вълни.</strong> За слушане през деня по време на
              разходка, спорт, шофиране или ежедневни задачи. Мозъкът е активен, анализира
              и разбира информацията.
            </p>
            <p>
              <strong>4 Hz — Theta вълни.</strong> За слушане вечер или преди сън. Дълбока
              обработка и спокойна фиксация — информацията се записва трайно в дългосрочната памет.
            </p>
            <div className="quote">
              Така английският започва да остава в паметта по естествен начин — без излишно напрежение.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
