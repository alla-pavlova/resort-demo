import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { viberLinks } from "../config/contacts";
import PageHero from "../components/sections/PageHero";
import PageFrame from "../components/PageFrame";

import MassageDrawer from "../components/MassageDrawer";
import { massageDetails } from "../data/massageDetails";

export default function MassagePage() {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<null | (typeof massageDetails)[number]["id"]>(null);

  const selected = useMemo(
    () => massageDetails.find((x) => x.id === selectedId) ?? null,
    [selectedId]
  );

  const showDetails = (id: (typeof massageDetails)[number]["id"]) => {
    setSelectedId(id);
    setOpen(true);
  };

  return (
    <PageFrame>
      <PageHero
        title="Масаж"
        subtitle="Терапевтичні, тайські та відновлювальні практики — м’яко, уважно, без перевантаження."
        image="/hero/face.jpg"
        viberLink={viberLinks.iryna}
        secondaryTo="/#massage"
        secondaryText="← На головну"
      />

      <div className="page">
        <main className="container">
          <section className="section">
            <div className="section__actions" style={{ justifyContent: "flex-end" }}>
              <a className="btn btn--primary" href={viberLinks.iryna} target="_blank" rel="noreferrer">
                Записатися у Viber
              </a>
              <Link className="btn" to="/#massage">
                ← На головну
              </Link>
            </div>

            <section className="section">
              <h2>Напрямки масажу</h2>

              <div className="massageBlock">
                <img src="/massage/visceral.jpg" alt="Вісцеральний масаж" />
                <div>
                  <h3>Вісцеральний масаж</h3>
                  <p>
                    М’яка робота через живіт, спрямована на покращення рухливості тканин,
                    кровообігу та загального балансу в тілі.
                  </p>
                  <p>
                    Такий формат допомагає зменшити внутрішню напругу, покращити відчуття
                    опори в тілі та підтримати процес відновлення.
                  </p>

                  <button className="linkBtn" onClick={() => showDetails("visceral")} type="button">
                    Детальніше →
                  </button>
                </div>
              </div>

              <div className="massageBlock reverse">
                <img src="/massage/breast.jpg" alt="Масаж грудної зони" />
                <div>
                  <h3>Масаж грудної зони</h3>
                  <p>
                    Делікатна робота для покращення крово- та лімфотоку, зменшення напруги
                    в грудній клітці, плечах і прилеглих тканинах.
                  </p>
                  <p className="muted">
                    Проводиться лише за відсутності протипоказань і має підтримувальний характер.
                  </p>

                  <button className="linkBtn" onClick={() => showDetails("breast")} type="button">
                    Детальніше →
                  </button>
                </div>
              </div>

              <div className="massageBlock">
                <img src="/massage/thai.jpg" alt="Тайський масаж" />
                <div>
                  <h3>Тайський масаж</h3>
                  <p>
                    Формат глибокої, але контрольованої роботи з тілом, який поєднує
                    натискання, мобілізацію суглобів і м’який стрейчинг.
                  </p>
                  <p>
                    Допомагає зменшити скутість, покращити рухливість і повернути тілу легкість.
                  </p>

                  <button className="linkBtn" onClick={() => showDetails("thai")} type="button">
                    Детальніше →
                  </button>
                </div>
              </div>

              <div className="massageBlock reverse">
                <img src="/massage/face.jpg" alt="Міофасціальний масаж обличчя" />
                <div>
                  <h3>Міофасціальний масаж обличчя</h3>
                  <p>
                    Робота з м’язовою напругою, відтоком і станом тканин у зоні обличчя,
                    шиї та щелепи.
                  </p>
                  <p>
                    Допомагає зменшити спазми, повернути легкість і покращити загальне
                    відчуття комфорту.
                  </p>

                  <button className="linkBtn" onClick={() => showDetails("face")} type="button">
                    Детальніше →
                  </button>
                </div>
              </div>

              <div className="massageBlock">
                <img src="/massage/fullbody.jpg" alt="Загальний масаж тіла" />
                <div>
                  <h3>Загальний масаж тіла</h3>
                  <p>
                    Комплексна робота з тілом як єдиною системою: спина, шия, кінцівки,
                    а за потреби — додаткові зони.
                  </p>
                  <p>
                    Тривалість сеансу дозволяє глибше опрацювати напругу та дати тілу
                    повноцінне відновлення.
                  </p>

                  <button className="linkBtn" onClick={() => showDetails("fullbody")} type="button">
                    Детальніше →
                  </button>
                </div>
              </div>
            </section>
          </section>
        </main>
      </div>

      <MassageDrawer
        open={open}
        onClose={() => setOpen(false)}
        item={selected}
      />
    </PageFrame>
  );
}