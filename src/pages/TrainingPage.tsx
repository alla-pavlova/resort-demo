import { Link } from "react-router-dom";
import { useMemo, useState } from "react";

import ProgramSheet from "../components/ProgramSheet";
import { programDetails } from "../data/programDetails";
import type { ProgramDetail } from "../data/programDetails";

import PageHero from "../components/sections/PageHero";
import CallButton from "../components/ui/CallButton";
import { phones, viberLinks } from "../config/contacts";
import PageFrame from "../components/PageFrame";

import TrainingTopicSheet from "../components/TrainingTopicSheet";
import { trainingTopicDetails } from "../data/trainingData";
import type { TrainingTopicDetail } from "../data/trainingData";

import { places, pricing, videoOfWeek, irynaTextUA } from "../data/trainingData";
import type { Place, Session } from "../data/trainingData";

type FocusItem = {
  num: string;
  title: string;
  points: string[];
  image?: string;
  detailId?: TrainingTopicDetail["id"];
};

const focus: FocusItem[] = [
  {
    num: "01",
    title: "Опорно-руховий апарат",
    points: [
      "Біль у спині та шиї",
      "Скутість грудного відділу",
      "Мобільність тазу та кульшових",
      "Постава, слабкі стабілізатори",
      "Напруга після сидячої роботи",
    ],
    image: "/rehab/run.png",
    detailId: "focus-musculoskeletal",
  },
  {
    num: "02",
    title: "Кардіо-респіраторна система",
    points: [
      "Поверхневе дихання",
      "Реакції на стрес",
      "Напруга діафрагми та грудної клітки",
      "М’яке повернення витривалості",
    ],
    image: "/rehab/heart.png",
  },
  {
    num: "03",
    title: "Нервова система та відновлення",
    points: [
      "Хронічна втома",
      "Тривожність, порушення сну",
      "Перенапруга та головні болі",
      "Заспокоєння тіла через рух",
    ],
    image: "/rehab/spine.png",
  },
];

type ProgramCard = {
  id: string;
  title: string;
  image: string;
  tag: string;
};

const programs: ProgramCard[] = [
  {
    id: "heart",
    title: "Здорове серце",
    image: "/programs/heart.jpg",
    tag: "дихання + м’яке кардіо",
  },
  {
    id: "back",
    title: "Здорова спина",
    image: "/programs/back.jpg",
    tag: "стабілізація + постава",
  },
  {
    id: "weight",
    title: "Легка вага",
    image: "/programs/weight.jpg",
    tag: "м’яка сила + регулярність",
  },
];

export default function TrainingPage() {
  const [programOpen, setProgramOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<ProgramDetail | null>(null);
  const [topicOpen, setTopicOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<TrainingTopicDetail | null>(null);

  const [aboutOpen, setAboutOpen] = useState(false);
  const [placesOpen, setPlacesOpen] = useState(false);

  const programMap = useMemo(() => new Map(programDetails.map((p) => [p.id, p])), []);
  const openProgram = (id: string) => {
    setSelectedProgram(programMap.get(id) ?? null);
    setProgramOpen(true);
  };

  const topicMap = useMemo(() => new Map(trainingTopicDetails.map((t) => [t.id, t])), []);
  const openTopic = (id: TrainingTopicDetail["id"]) => {
    setSelectedTopic(topicMap.get(id) ?? null);
    setTopicOpen(true);
  };

  const aboutPreview = useMemo(() => {
    const lines = irynaTextUA.split("\n").filter(Boolean);
    return lines.slice(0, 10).join("\n");
  }, []);

  return (
    <PageFrame>
      <div className="page trainingPage">
        <PageHero
          title="Йогатерапія та тренування"
          subtitle="Практики для відновлення, рухливості та стабільної опори в тілі."
          image="/hero/yoga_therapy.jpg"
          viberLink={viberLinks.group}
        />

        <main className="container">
          <div className="pageTop">
            <div>
              <h1 className="pageTitle">Йогатерапія та тренування</h1>
              <p className="pageLead">
                М’який і послідовний підхід до руху, відновлення та зміцнення тіла. Без
                перевантаження, з увагою до самопочуття та реальних потреб людини.
              </p>
            </div>

            <div className="pageTop__actions">
              <a className="btn btn--primary" href={viberLinks.group} target="_blank" rel="noreferrer">
                Запис у Viber
              </a>
              <CallButton phone={phones.iryna} className="btn" label="Call" />
              <Link className="btn" to="/schedule">
                Розклад →
              </Link>
            </div>
          </div>

          <section className="section">
            <div className="card" style={{ padding: 18 }}>
              <div className="card__head" style={{ marginBottom: 10 }}>
                <h2 style={{ margin: 0 }}>Що таке йогатерапія і як побудований підхід</h2>
                <span className="muted">
                  м’яка практика з опорою на анатомію, рух і відновлення
                </span>
              </div>

              <p className="muted" style={{ whiteSpace: "pre-line", margin: 0 }}>
                {aboutOpen ? irynaTextUA : aboutPreview}
              </p>

              <div className="section__actions" style={{ marginTop: 12, justifyContent: "flex-end" }}>
                <button className="btn" onClick={() => setAboutOpen((v) => !v)}>
                  {aboutOpen ? "Згорнути ↑" : "Розгорнути ↓"}
                </button>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="card" style={{ padding: 18 }}>
              <div className="card__head" style={{ marginBottom: 10 }}>
                <h2 style={{ margin: 0 }}>Локації та розклад</h2>
                <span className="muted">натисни — і відкриється список</span>
              </div>

              <p className="muted" style={{ marginTop: 6 }}>
                Тут зібрані локації, час занять і короткий опис форматів, щоб було легко
                обрати зручний варіант.
              </p>

              <div className="section__actions" style={{ marginTop: 12 }}>
                <button className="btn btn--primary" onClick={() => setPlacesOpen((v) => !v)}>
                  {placesOpen ? "Сховати розклад ↑" : "Показати розклад ↓"}
                </button>
                <a className="btn" href={viberLinks.group} target="_blank" rel="noreferrer">
                  Запис у Viber →
                </a>
                <Link className="btn" to="/schedule">
                  Розклад →
                </Link>
              </div>

              {placesOpen ? (
                <div style={{ marginTop: 14 }}>
                  <div className="trainingChess">
                    {places.map((place: Place, idx: number) => (
                      <article className={`trainingBlock ${idx % 2 ? "is-reverse" : ""}`} key={place.id}>
                        <div
                          className="trainingBlock__media"
                          style={{ backgroundImage: `url(${place.image || ""})` }}
                        >
                          <div className="trainingBlock__mediaOverlay" />
                        </div>

                        <div className="trainingBlock__content">
                          <h3 className="trainingBlock__title" style={{ marginTop: 0 }}>
                            {place.name}
                          </h3>
                          {place.subtitle ? <p className="trainingBlock__sub">{place.subtitle}</p> : null}

                          {place.bullets?.length ? (
                            <ul className="trainingList">
                              {place.bullets.map((x: string) => (
                                <li key={x}>{x}</li>
                              ))}
                            </ul>
                          ) : null}

                          <div className="trainingScheduleMini">
                            <div className="trainingScheduleMini__title">Час</div>
                            <div className="trainingScheduleMini__rows">
                              {place.sessions.map((s: Session, i: number) => (
                                <div className="trainingScheduleMini__row" key={`${place.id}-${i}`}>
                                  <span className="dotTiny" aria-hidden />
                                  <span>
                                    {s.day} — {s.time}
                                    {s.title ? <span className="muted"> • {s.title}</span> : null}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <p className="muted" style={{ marginTop: 10 }}>
                            {place.address}
                            {place.note ? <span className="muted"> • {place.note}</span> : null}
                          </p>

                          <div className="section__actions" style={{ marginTop: 14 }}>
                            <a className="btn btn--primary" href={viberLinks.group} target="_blank" rel="noreferrer">
                              Запис у Viber
                            </a>
                            <Link className="btn" to="/schedule">
                              Розклад →
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </section>

          <section className="section">
            <div className="card" style={{ padding: 18 }}>
              <div className="card__head" style={{ marginBottom: 10 }}>
                <h2 style={{ margin: 0 }}>{videoOfWeek.title}</h2>
                <span className="muted">
                  домашня практика для тих, кому зручніше займатися онлайн
                </span>
              </div>

              <p className="muted" style={{ marginTop: 6 }}>
                Якщо зараз не виходить відвідувати заняття офлайн, можна почати з
                домашніх практик. Онлайн-матеріали допомагають підтримувати регулярність
                і поступово включати тіло в роботу.
              </p>

              <div
                style={{
                  marginTop: 12,
                  borderRadius: 16,
                  overflow: "hidden",
                  border: "1px solid rgba(0,0,0,.06)",
                  background: "#fff",
                }}
              >
                <iframe
                  width="100%"
                  height="420"
                  src={videoOfWeek.embed}
                  title="YouTube video"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ display: "block", border: 0 }}
                />
              </div>

              <div className="section__actions" style={{ marginTop: 14 }}>
                <a className="btn btn--primary" href={videoOfWeek.url} target="_blank" rel="noreferrer">
                  Дивитися на YouTube →
                </a>
                <Link className="btn" to="/blog">
                  Блог →
                </Link>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="pageTop" style={{ marginBottom: 10 }}>
              <div>
                <h2 className="pageTitle" style={{ fontSize: 28 }}>
                  З якими запитами ми працюємо?
                </h2>
                <p className="pageLead">
                  Йогатерапія, м’які силові формати та робота з напругою допомагають
                  зробити тіло більш стійким, рухливим і витривалим у повсякденному житті.
                </p>
              </div>
            </div>

            <div className="focusGrid">
              {focus.map((f) => (
                <article className="focusCard" key={f.num}>
                  <div className="focusCard__num">{f.num}</div>

                  <div className="focusCard__body">
                    <h3 className="focusCard__title">{f.title}</h3>

                    <ul className="focusList">
                      {f.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>

                    {f.detailId ? (
                      <button
                        type="button"
                        className="linkBtn focusCard__more"
                        onClick={() => {
                          if (f.detailId) openTopic(f.detailId);
                        }}
                      >
                        Детальніше →
                      </button>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section">
            <h2 style={{ marginBottom: 10 }}>Тематичні програми для різних запитів</h2>

            <div className="programGrid">
              {programs.map((c) => (
                <article className="programCard" key={c.id}>
                  <div
                    className="programCard__img"
                    style={{ backgroundImage: `url(${c.image})` }}
                    aria-hidden="true"
                  />

                  <div className="programCard__foot">
                    <div className="programCard__title">{c.title}</div>
                    <div className="programCard__tag">{c.tag}</div>

                    <button className="linkBtn" onClick={() => openProgram(c.id)}>
                      Детальніше →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="card" style={{ padding: 18 }}>
              <div className="card__head">
                <h2 style={{ margin: 0 }}>Не виходить офлайн? Доступний онлайн-формат</h2>
                <span className="muted">YouTube + блог</span>
              </div>

              <p className="muted" style={{ marginTop: 8 }}>
                Якщо зараз незручно відвідувати заняття офлайн, можна почати з домашніх
                практик. У блозі також зібрані матеріали про тіло, рух і відновлення
                простою та зрозумілою мовою.
              </p>

              <div className="section__actions" style={{ marginTop: 12 }}>
                <a className="btn btn--primary" href={videoOfWeek.url} target="_blank" rel="noreferrer">
                  YouTube-канал →
                </a>
                <Link className="btn" to="/blog">
                  Блог →
                </Link>
                <a className="btn" href={viberLinks.group} target="_blank" rel="noreferrer">
                  Запис у Viber →
                </a>
              </div>
            </div>
          </section>

          <section className="section section--alt">
            <h2>Вартість</h2>
            <p className="pageLead" style={{ marginTop: 6 }}>
              💰 Тренування — <b>{pricing.training}</b>
            </p>
            <p className="muted">
              Для запису вкажіть локацію, зручний день і час, а також коротко опишіть
              свій запит.
            </p>
            <div className="section__actions">
              <a className="btn btn--primary" href={viberLinks.group} target="_blank" rel="noreferrer">
                Написати у Viber
              </a>
              <CallButton phone={phones.serhii} className="btn" label="Call" />
            </div>
          </section>
        </main>
      </div>

      <ProgramSheet
        open={programOpen}
        onClose={() => setProgramOpen(false)}
        item={selectedProgram}
      />

      <TrainingTopicSheet
        open={topicOpen}
        onClose={() => setTopicOpen(false)}
        item={selectedTopic}
      />
    </PageFrame>
  );
}