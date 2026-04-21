import { useEffect } from "react";
import type { MassageDetail } from "../data/massageDetails";
import { viberLinks } from "../config/contacts";

type Props = {
  open: boolean;
  onClose: () => void;
  item: MassageDetail | null;
};

export default function MassageDrawer({ open, onClose, item }: Props) {
  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!item) return null;

  return (
    <div
      className={`drawerOverlay ${open ? "open" : ""}`}
      onClick={onClose}
    >
      <aside
        className="drawer"
        onClick={(e) => e.stopPropagation()}
        aria-modal="true"
        role="dialog"
      >
        <div className="drawer__header">
          <div className="drawer__headText">
            <div className="drawer__kicker">Формат: індивідуальна сесія</div>
            <h2 className="drawer__title">{item.title}</h2>
            <p className="drawer__subtitle">{item.subtitle}</p>
          </div>

          <button
            className="drawer__close"
            onClick={onClose}
            aria-label="Закрити"
            type="button"
          >
            ✕
          </button>
        </div>

        <div className="drawer__chips">
          {item.tags.map((tag) => (
            <span key={tag} className="chip chip--soft">
              {tag}
            </span>
          ))}
        </div>

        <div className="drawer__content">
          {item.importantTitle && (
            <div className="drawer__info">
              <div className="drawer__infoTitle">ℹ️ {item.importantTitle}</div>
              <ul className="drawer__list">
                {(item.importantBullets ?? []).map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          )}

          {item.sections.map((section) => (
            <section key={section.title} className="drawer__section">
              <h3 className="drawer__h3">{section.title}</h3>
              {section.content.split("\n\n").map((paragraph, i) => (
                <p key={i} className="drawer__p">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="drawer__footer">
          <a
            className="btn btn--primary drawer__cta"
            href={viberLinks.iryna}
            target="_blank"
            rel="noreferrer"
          >
            Записатися у Viber
          </a>

          <button
            className="btn drawer__secondary"
            onClick={onClose}
            type="button"
          >
            Закрити
          </button>
        </div>
      </aside>
    </div>
  );
}
