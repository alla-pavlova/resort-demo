import { useMemo, useState } from "react";
import PageHero from "../components/sections/PageHero";
import { viberLinks } from "../config/contacts";
import { herbBlends } from "../data/herbBlends";
import type { HerbBlend } from "../data/herbBlends";
import PageFrame from "../components/PageFrame";

export default function HerbsPage() {
  const [active, setActive] = useState<HerbBlend | null>(null);

  const items = useMemo(() => herbBlends, []);

  return (
    <PageFrame>
      <div className="page">
        <PageHero
          title="Реабілітація"
          subtitle="Відновлення через рух, контроль тіла та підвісну терапію."
          image="/hero/rehabilitation.jpg"
          viberLink={viberLinks.iryna}
          secondaryTo="/#rehabilitation"
          secondaryText="← На головну"
        />

        <main className="container">
          <section className="section">
            <div className="section__actions" style={{ justifyContent: "flex-end" }}>
              <a
                className="btn btn--primary"
                href={viberLinks.iryna}
                target="_blank"
                rel="noreferrer"
              >
                Консультація у Viber
              </a>
            </div>

            <div className="herbsTop">
              <h2 className="herbsTitle">Напрями реабілітації</h2>
              <p className="muted rehabilitationLead">
                На сторінці зібрані основні формати роботи з тілом: від розвантаження
                хребта і суглобів до відновлення мобільності, стабільності та контролю
                руху.
              </p>
            </div>

            <div className="rehabilitationGrid">
              {items.map((b) => (
                <button
                  key={b.slug}
                  className="rehabilitationCard"
                  type="button"
                  onClick={() => setActive(b)}
                >
                  <div className="rehabilitationCard__media">
                    <img
                      className="rehabilitationCard__img"
                      src={b.image}
                      alt={b.title}
                      loading="lazy"
                    />
                    <div className="rehabilitationCard__badges">
                      {b.isAuthor && (
                        <span className="badgePill badgePill--hot">Індивідуальний підхід</span>
                      )}
                      {b.tags.slice(0, 2).map((t) => (
                        <span key={t} className="badgePill">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rehabilitationCard__body">
                    <div className="rehabilitationCard__name">{b.title}</div>
                    <div className="rehabilitationCard__sub muted">{b.subtitle}</div>
                  </div>

                  <div className="rehabilitationCard__foot">
                    <span className="linkLike">Детальніше →</span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section id="order" className="section" />

          <section className="section chooseBlock">
            <div className="chooseBlock__box">
              <h3>Як обрати напрям реабілітації?</h3>

              <div className="chooseGrid">
                <div>
                  <strong>🔸 Якщо є біль у спині, шиї або попереку</strong>
                  <p className="muted">
                    Підійдуть формати з розвантаженням хребта, м’якою мобілізацією та
                    стабілізацією.
                  </p>
                </div>

                <div>
                  <strong>🔸 Якщо є скутість, обмеження руху, “затиснене” тіло</strong>
                  <p className="muted">
                    Варто почати з мобілізаційних вправ і роботи у підвісній системі.
                  </p>
                </div>

                <div>
                  <strong>🔸 Якщо є відновлення після навантаження або травми</strong>
                  <p className="muted">
                    Підійде контрольований рух, поступове включення м’язів і безпечне
                    повернення до активності.
                  </p>
                </div>

                <div>
                  <strong>🔸 Якщо є слабкість глибоких м’язів і нестабільність</strong>
                  <p className="muted">
                    Корисні вправи на стабілізацію, баланс і контроль положення тіла.
                  </p>
                </div>

                <div>
                  <strong>🔸 Якщо є хронічна напруга і втома</strong>
                  <p className="muted">
                    Допоможе антистрес-напрям: м’яка робота з тілом, диханням і
                    розслабленням.
                  </p>
                </div>
              </div>

              <div className="section__actions" style={{ marginTop: 16 }}>
                <a
                  className="btn btn--primary"
                  href={viberLinks.iryna}
                  target="_blank"
                  rel="noreferrer"
                >
                  Отримати персональну рекомендацію
                </a>
              </div>
            </div>
          </section>

          {active && (
            <div className="herbPanelWrap" role="dialog" aria-modal="true">
              <div className="herbPanelOverlay" onClick={() => setActive(null)} />
              <div className="herbPanel">
                <div className="herbPanel__head">
                  <div>
                    <div className="herbPanel__title">{active.title}</div>
                    <div className="muted">{active.subtitle}</div>
                  </div>
                  <button
                    className="iconBtn"
                    onClick={() => setActive(null)}
                    aria-label="Close"
                    type="button"
                  >
                    ✕
                  </button>
                </div>

                <div className="herbPanel__grid">
                  <div className="herbPanel__media">
                    <img className="herbPanel__img" src={active.image} alt={active.title} />
                    <div className="herbPanel__tags">
                      {active.isAuthor && (
                        <span className="badgePill badgePill--hot">Індивідуальний підхід</span>
                      )}
                      {active.tags.map((t) => (
                        <span key={t} className="badgePill">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <section className="section introHerbs">
                    <h3>Важлива інформація</h3>
                    <div className="introHerbs__text">
                      <p>
                        Реабілітація — це не просто набір вправ, а системна робота з тілом,
                        у якій важливі безпека, послідовність і правильне навантаження.
                      </p>

                      <ul>
                        <li>
                          Підвісна терапія допомагає розвантажити хребет і суглоби та
                          включити м’язи без перевантаження.
                        </li>
                        <li>
                          Контрольовані рухи дозволяють поступово повернути мобільність,
                          силу та стабільність.
                        </li>
                        <li>
                          Робота будується індивідуально: з урахуванням болю, обмежень
                          руху, рівня підготовки та цілей.
                        </li>
                        <li>
                          М’який формат реабілітації підходить для профілактики, після
                          навантаження, а також для відновлення після травм.
                        </li>
                        <li>
                          Регулярні заняття допомагають зменшити напругу, повернути
                          відчуття опори в тілі та покращити якість руху.
                        </li>
                        <li>
                          Особлива увага приділяється глибоким м’язам, стабілізації та
                          координації.
                        </li>
                        <li>
                          Після заняття можуть бути надані рекомендації для домашньої
                          практики та щоденного режиму руху.
                        </li>
                      </ul>

                      <p>
                        Кожен формат роботи ми розглядаємо не як “разову процедуру”, а як
                        крок до більш вільного, стійкого і керованого руху в повсякденному
                        житті.
                      </p>
                    </div>
                  </section>

                  <div className="herbPanel__content">
                    <section className="miniBlock">
                      <h3>Що дає цей формат</h3>
                      <ul className="bullets">
                        {active.effect.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </section>

                    <section className="miniBlock">
                      <h3>Опис</h3>
                      {active.description.map((p, i) => (
                        <p key={i} className="muted" style={{ marginTop: i ? 10 : 0 }}>
                          {p}
                        </p>
                      ))}
                    </section>

                    <section className="miniBlock">
                      <h3>Для чого підходить</h3>
                      <div className="chips">
                        {active.ingredients.map((x) => (
                          <span key={x} className="chip">
                            {x}
                          </span>
                        ))}
                      </div>
                    </section>

                    <section className="miniBlock">
                      <h3>Як проходить заняття</h3>
                      <ol className="steps">
                        {active.howToUse.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ol>

                      {active.course ? (
                        <p className="muted" style={{ marginTop: 10 }}>
                          {active.course}
                        </p>
                      ) : null}

                      {active.notes?.length ? (
                        <div className="noteBox">
                          {active.notes.map((n) => (
                            <div key={n}>• {n}</div>
                          ))}
                        </div>
                      ) : null}
                    </section>

                    <div className="section__actions" style={{ marginTop: 14 }}>
                      <a
                        className="btn btn--primary"
                        href={viberLinks.iryna}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Записатися у Viber
                      </a>
                      <button className="btn btn--ghost" onClick={() => setActive(null)} type="button">
                        Закрити
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </PageFrame>
  );
}