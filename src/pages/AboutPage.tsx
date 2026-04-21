import { Link } from "react-router-dom";
import PageHero from "../components/sections/PageHero";
import CallButton from "../components/ui/CallButton";
import { phones, viberLinks } from "../config/contacts";
import PageFrame from "../components/PageFrame";

export default function AboutPage() {
  return (
    <PageFrame>
      <PageHero
        title="Про нас"
        subtitle="Сучасний підхід до відновлення тіла, руху та внутрішнього балансу"
        image="/hero/yoga1.jpg"
      />

      <main className="container">
        <div className="pageTop">
          <div>
            <h1 className="pageTitle">Про підхід</h1>

            <p className="pageLead">
              Це простір, де тіло розглядається як система, а не набір окремих симптомів.
              Робота будується через рух, дихання та уважне ставлення до стану людини.
            </p>

            <p className="muted" style={{ marginTop: 12 }}>
              Основна ідея — не “виправити” тіло силою, а допомогти йому повернути природну
              рівновагу. Без перевантаження, без агресивних методів, без культу “через біль”.
            </p>

            <p className="muted" style={{ marginTop: 12 }}>
              Практики поєднують роботу з м’язами, фасціями, диханням і нервовою системою.
              Це дозволяє зменшити напругу, покращити рухливість і поступово відновити ресурс тіла.
            </p>

            <p className="muted" style={{ marginTop: 12 }}>
              Важлива частина процесу — участь самої людини.
              Результат формується не лише на сеансі, а й у повсякденному житті:
              через рух, звички та увагу до свого стану.
            </p>
          </div>

          <div className="section__actions">
            <a
              className="btn btn--primary"
              href={viberLinks.group}
              target="_blank"
              rel="noreferrer"
            >
              Записатися у Viber
            </a>

            <CallButton phone={phones.iryna} className="btn" label="Call" />
          </div>

          <div className="pageTop__actions">
            <Link className="btn" to="/#about">
              На головну →
            </Link>
          </div>
        </div>

        {/* БЛОК Філософія */}
        <section className="section">
          <h2></h2>

          <p className="muted">
            Тіло — це не просто фізична форма. Це відображення способу життя,
            навантаження, рівня стресу і навіть мислення.
          </p>

          <p className="muted">
            Відновлення починається не з інтенсивності, а з уваги.
            Коли з’являється контакт із тілом — з’являється і можливість змін.
          </p>
        </section>

        {/* БЛОК ПОДХОДА */}
        <section className="section section--alt">
          <h2>Як будується робота</h2>

          <div className="grid" style={{ gap: 16 }}>
            <div className="card" style={{ padding: 16 }}>
              <h3>01. Оцінка стану</h3>
              <p className="muted">
                Враховується рухливість, напруга, асиметрії та загальний стан тіла.
              </p>
            </div>

            <div className="card" style={{ padding: 16 }}>
              <h3>02. Індивідуальний підхід</h3>
              <p className="muted">
                Немає універсальних рішень — робота адаптується під конкретний запит і стан.
              </p>
            </div>

            <div className="card" style={{ padding: 16 }}>
              <h3>03. Поступове відновлення</h3>
              <p className="muted">
                Без різких навантажень — тіло повертає ресурс крок за кроком.
              </p>
            </div>

            <div className="card" style={{ padding: 16 }}>
              <h3>04. Система</h3>
              <p className="muted">
                Поєднання практик, рекомендацій і самостійної роботи дає стабільний результат.
              </p>
            </div>
          </div>
        </section>

        {/* СЕРТИФИКАТЫ */}
        <section className="section">
          <h2>Досвід та навчання</h2>
          <p className="muted">
            Постійне вдосконалення практик і навчання сучасним підходам до роботи з тілом.
          </p>

          <div className="certGrid">
            <a
              href="/certificates/i-sajes.png"
              target="_blank"
              rel="noreferrer"
              className="certCard"
            >
              <img src="/certificates/i-sajes.png" alt="certificate" />
              <div className="certCard__caption">
                "SAJES Basic Practice"
              </div>
            </a>

            <a
              href="/certificates/i-sert.png"
              target="_blank"
              rel="noreferrer"
              className="certCard"
            >
              <img src="/certificates/i-sert.png" alt="certificate" />
              <div className="certCard__caption">
                "Yoga Therapy for Back Pain"
              </div>
            </a>

            <a
              href="/certificates/s-sajes.png"
              target="_blank"
              rel="noreferrer"
              className="certCard"
            >
              <img src="/certificates/s-sajes.png" alt="certificate" />
              <div className="certCard__caption">
                "Advanced Practice"
              </div>
            </a>
          </div>

          <div className="section__actions" style={{ marginTop: 16 }}>
            <Link className="btn" to="/#massage">
              ← На головну
            </Link>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}