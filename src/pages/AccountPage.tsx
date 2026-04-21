import { useEffect, useState } from "react";
import { authApi, logout } from "../api/auth";
import type { UserPublic } from "../api/authTypes";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTheme } from "../hooks/useTheme";
import {
  reviewLabel,
  sentimentClass,
  sentimentKey,
  starsText,
} from "../components/ui/reviewsUi";
import PageFrame from "../components/PageFrame";

type ShopOrderItem = {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
  slug?: string;
};

type ShopOrder = {
  id: string;
  type: "shop";
  title: string;
  createdAt: string;
  status: "paid" | "pending" | "failed";
  totalAmount: number;
  items: ShopOrderItem[];
};


const API = import.meta.env.VITE_API_URL || "";

type ReviewMini = {
  id: number;
  author_name: string;
  rating: number;
  sentiment?: string | null;
  created_at: string;
  is_featured: boolean;
};

type Specialist = {
  name: string;
  role: string;
  link: string;
};

type ActiveCard = {
  id: string | number;
  title: string;
  type: "health" | "practice" | "recovery" | string;
  typeLabel: string;
  description: string;
  sessionsTotal?: number;
  sessionsLeft?: number;
  price: number;
  status: "active" | "pending" | "used";
  features: string[];
  specialist?: Specialist | null;
  nextSession?: {
    date: string;
    time: string;
    place: string;
  } | null;
  validUntil?: string | null;
};

type PaymentItem = {
  id: string | number;
  title: string;
  amount: number;
  status: "paid" | "pending" | "failed";
  createdAt: string;
  method?: string;
};

function readActiveCards(): ActiveCard[] {
  try {
    const raw = localStorage.getItem("activeCards");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readPayments(): PaymentItem[] {
  try {
    const raw = localStorage.getItem("paymentsHistory");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function formatDateShort(date: string) {
  try {
    return new Intl.DateTimeFormat("uk-UA", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(date));
  } catch {
    return date;
  }
}

function paymentStatusLabel(status: PaymentItem["status"]) {
  if (status === "paid") return "Оплачено";
  if (status === "pending") return "Очікує";
  return "Неуспішно";
}

function cardStatusLabel(status: ActiveCard["status"]) {
  if (status === "active") return "Активна";
  if (status === "pending") return "Очікує";
  return "Використана";
}

function readShopOrders(): ShopOrder[] {
  try {
    const raw = localStorage.getItem("accountShopOrders");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function removeShopOrder(orderId: string) {
  try {
    const raw = localStorage.getItem("accountShopOrders");
    if (!raw) return;

    const parsed = JSON.parse(raw);
    const next = Array.isArray(parsed)
      ? parsed.filter((order) => order.id !== orderId)
      : [];

    localStorage.setItem("accountShopOrders", JSON.stringify(next));
  } catch {
    // ignore
  }
}

function clearShopOrders() {
  localStorage.removeItem("accountShopOrders");
}

export default function AccountPage() {
  const [me, setMe] = useState<UserPublic | null>(null);
  const [latestReviews, setLatestReviews] = useState<ReviewMini[]>([]);
  const [activeCards] = useState<ActiveCard[]>(() => readActiveCards());
  const [payments] = useState<PaymentItem[]>(() => readPayments());
  const [shopOrders, setShopOrders] = useState<ShopOrder[]>(() => readShopOrders());
  const paidPayments = payments.filter((payment) => payment.status === "paid");
  const paidPaymentsCount = paidPayments.length;
  const paidSum = paidPayments.reduce((sum, payment) => sum + payment.amount, 0);
  const latestPayment = payments[0] ?? null;
  const latestPaidPayment = paidPayments[0] ?? null;

  const navigate = useNavigate();
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    fetch(`${API}/api/reviews?limit=5&only_published=true`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setLatestReviews)
      .catch(() => setLatestReviews([]));
  }, []);

  useEffect(() => {
    authApi
      .me()
      .then((u) => {
        setMe(u);
        localStorage.setItem("role", u.role);

        if (u.role === "admin") {
          navigate("/admin", { replace: true });
        }
      })
      .catch(() => {
        navigate("/auth", { replace: true });
      });
  }, [navigate]);

  const onLogout = () => {
    logout();
    window.location.href = "/";
  };
  
  const roleLabel = me?.role === "admin" ? t("account.admin") : t("account.client");
  const roleClass =
    me?.role === "admin"
      ? "roleBadge roleBadge--coral"
      : "roleBadge roleBadge--blue";

  const featuredCard = activeCards[0] ?? null;
  const hasActiveCard = Boolean(featuredCard);

  const kpi = {
    bookings: activeCards.filter((card) => card.nextSession).length,
    requests: 0,
    subscription: hasActiveCard ? "Активний пакет" : "—",
  };

  const paidCards = activeCards.filter(
    (card) => card.status === "active" || card.status === "used"
  );

  const paidShopOrders = shopOrders.filter((order) => order.status === "paid");

  const heroStats = [
    {
      value: paidCards.length > 0 ? paidCards.length : "—",
      label: "оплачені карти",
    },
    {
      value: paidShopOrders.length > 0 ? paidShopOrders.length : "—",
      label: "оплачені товари",
    },
    {
      value: paidPaymentsCount > 0 ? paidPaymentsCount : "—",
      label: "успішних оплат",
    },
  ];

  const handleRemoveShopOrder = (orderId: string) => {
    removeShopOrder(orderId);
    setShopOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  const handleClearShopOrders = () => {
    clearShopOrders();
    setShopOrders([]);
  };
  
  const visibleShopOrders = shopOrders.slice(0, 2);
  const [uploadedDocs, setUploadedDocs] = useState<
    Array<{ id: string; name: string; size: number; createdAt: string }>
  >(() => {
    try {
      const raw = localStorage.getItem("accountDocuments");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  
  const handleUploadDocument = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const nextDocs = Array.from(files).map((file) => ({
      id: `${file.name}-${Date.now()}`,
      name: file.name,
      size: file.size,
      createdAt: new Date().toISOString(),
    }));

    setUploadedDocs((prev) => {
      const updated = [...nextDocs, ...prev];
      localStorage.setItem("accountDocuments", JSON.stringify(updated));
      return updated;
    });

    event.target.value = "";
  };

  const userHealthSummary = {
    activeCards: activeCards.length,
    shopOrders: shopOrders.length,
    lastPayment: latestPaidPayment
      ? new Date(latestPaidPayment.createdAt).toLocaleDateString("uk-UA")
      : "—",
    paymentStatus:
      payments.some((payment) => payment.status === "pending")
        ? "Очікує оплату"
        : paidPayments.length > 0
          ? "Оплачено"
          : "Не оплачено",
    currentWeight: "—",
    weightChange: "—",
    uploadedDocs: uploadedDocs.length,
    visitsCount: activeCards.filter((card) => card.status === "active" || card.status === "used").length,
    nextVisit:
      activeCards.find((card) => card.nextSession)?.nextSession
        ? `${activeCards.find((card) => card.nextSession)?.nextSession?.date} · ${activeCards.find((card) => card.nextSession)?.nextSession?.time}`
        : "Ще не заплановано",
  };

  const handleRemoveDocument = (docId: string) => {
    setUploadedDocs((prev) => {
      const updated = prev.filter((doc) => doc.id !== docId);
      localStorage.setItem("accountDocuments", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <PageFrame>
      <div className="container section">
        <div className="cab cab--premium">
          <header className="cab__top">
            <div>
              <h1 className="cab__title">{t("account.title")}</h1>
              <p className="cab__sub muted">{t("account.subtitle")}</p>
            </div>

            <div className="cab__actions">
              {me && <span className={roleClass}>{roleLabel}</span>}

              <button className="btn btn--ghost" type="button" onClick={toggleTheme}>
                {theme === "dark" ? "Світла тема" : "Темна тема"}
              </button>

              <button className="btn btn--ghost" type="button" onClick={() => navigate("/")}>
                {t("account.home")}
              </button>

              <button className="btn btn--primary" type="button" onClick={onLogout}>
                {t("account.logout")}
              </button>
            </div>
          </header>

          <section className="accountHero accountHero--dark">
            <div className="accountHero__content">
              <span className="accountHero__badge">Особистий кабінет</span>
              <h2 className="accountHero__hello">
                ВІТАЄМО, {(me?.email?.split("@")[0] || "ГОСТЮ").toUpperCase()} 🌿
              </h2>
              <div className={`roleBadge ${me?.role}`}>
                {me?.role === "admin" ? "👑 Адміністратор" : "Користувач"}
              </div>
              <p>
                Тут зберігаються ваші карти, оплати, найближчі сеанси та коротка історія взаємодії
                з простором відновлення.
              </p>

              <div className="accountHero__actions">
                <button className="primaryBtn" onClick={() => navigate("/schedule")}>
                  Запланувати
                </button>

                <button className="ghostBtn" onClick={() => navigate("/health-cards")}>
                  Переглянути карти
                </button>
              </div>
            </div>

            <div className="accountHero__stats">
              {heroStats.map((item, index) => (
                <div
                  className="heroMiniCard heroMiniCard--dark"
                  key={index}
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className="heroMiniCard__value">{item.value ?? "—"}</div>
                  <div className="heroMiniCard__label">{item.label}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="membershipHero membershipHero--dark">
            <div className="membershipHero__left">
              <span className="membershipHero__chip">
                {hasActiveCard ? featuredCard.typeLabel : "Карта"}
              </span>

              <h2>{hasActiveCard ? featuredCard.title : "Карта ще не активована"}</h2>

              <p>
                {hasActiveCard
                  ? featuredCard.description
                  : "Після оформлення карта зʼявиться тут автоматично. Поки що блок працює як плейсхолдер без фейкових значень."}
              </p>

              <div className="membershipHero__meta">
                <div className="membershipMetric">
                  <strong>{hasActiveCard ? featuredCard.sessionsLeft : "—"}</strong>
                  <span>залишилось</span>
                </div>

                <div className="membershipMetric">
                  <strong>{hasActiveCard ? featuredCard.sessionsTotal : "—"}</strong>
                  <span>всього сеансів</span>
                </div>

                <div className="membershipMetric">
                  <strong>{hasActiveCard ? `${featuredCard.price} грн` : "—"}</strong>
                  <span>вартість</span>
                </div>
              </div>
            </div>

            <div className="membershipHero__right">
              <div className="membershipHero__statusBox">
                <span>Статус</span>
                <strong>
                  {hasActiveCard ? cardStatusLabel(featuredCard.status) : "Не активована"}
                </strong>
              </div>

              <div className="membershipHero__statusBox">
                <span>Ваш спеціаліст</span>
                <strong>
                  {hasActiveCard
                    ? featuredCard.specialist?.name || "Підберемо після запису"
                    : "Після оформлення буде призначено"}
                </strong>
                <small>
                  {hasActiveCard
                    ? featuredCard.specialist?.role || "масажист / тренер"
                    : "масажист / тренер"}
                </small>
              </div>

              <div className="membershipHero__statusBox">
                <span>Найближчий сеанс</span>
                <strong>
                  {hasActiveCard && featuredCard.nextSession
                    ? `${featuredCard.nextSession.date} · ${featuredCard.nextSession.time}`
                    : "Ще не заплановано"}
                </strong>
                <small>
                  {hasActiveCard && featuredCard.nextSession
                    ? featuredCard.nextSession.place
                    : "натисніть «Запланувати»"}
                </small>
              </div>
            </div>
          </section>
          
          <section className="accountSection">
            <div className="accountSectionHead">
              <h2>Мої товари</h2>
              <div className="accountSectionHead__actions">
                <span>замовлення магазину</span>

                {shopOrders.length > 0 && (
                  <button
                    type="button"
                    className="miniGhostBtn"
                    onClick={handleClearShopOrders}
                  >
                    Очистити всі
                  </button>
                )}
              </div>
            </div>

            {shopOrders.length > 0 ? (
              <div className="shopOrdersGrid">
                {visibleShopOrders.map((order) => {
                  const previewItems = order.items.slice(0, 2);
                  const hiddenCount = order.items.length - previewItems.length;

                  return (
                    <article className="shopOrderCard" key={order.id}>
                      <div className="shopOrderCard__top">
                        <div>
                          <div className="shopOrderCard__badge">Магазин</div>
                          <h3>{order.title}</h3>
                          <p className="shopOrderCard__meta">
                            {new Date(order.createdAt).toLocaleDateString("uk-UA")} · {order.totalAmount} грн
                          </p>
                        </div>

                        <div className="shopOrderCard__actionsBox">
                          <div className="shopOrderCard__status">
                            {order.status === "paid" ? "Оплачено" : "Не оплачено"}
                          </div>

                          <button
                            type="button"
                            className="miniGhostBtn"
                            onClick={() => handleRemoveShopOrder(order.id)}
                          >
                            Видалити
                          </button>
                        </div>
                      </div>

                      <div className="shopOrderItems shopOrderItems--compact">
                        {previewItems.map((product) => (
                          <div className="shopOrderItem" key={`${order.id}-${product.id}`}>
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.title}
                                className="shopOrderItem__image"
                              />
                            ) : (
                              <div className="shopOrderItem__image shopOrderItem__image--empty" />
                            )}

                            <div className="shopOrderItem__content">
                              <strong>{product.title}</strong>
                              <span>
                                {product.quantity} × {product.price} грн
                              </span>
                            </div>
                          </div>
                        ))}

                        {hiddenCount > 0 && (
                          <div className="shopOrderItem shopOrderItem--more">
                            <span>Ще {hiddenCount} товар(ів)</span>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}

                {shopOrders.length > 2 && (
                  <div className="shopOrdersNote">
                    Показано 2 останні замовлення з {shopOrders.length}
                  </div>
                )}
              </div>
            ) : (
              <div className="accountEmptyCard accountEmptyCard--dark">
                <h3>У вас поки немає товарів магазину</h3>
                <p>Після оформлення товарів у кошику вони зʼявляться тут.</p>
                <button className="primaryBtn" onClick={() => navigate("/shop")}>
                  Перейти до магазину
                </button>
              </div>
            )}
          </section>

          <section className="accountSection">
            <div className="accountSectionHead">
              <h2>Мої карти</h2>
              <span>активні пакети, абонементи та відновлення</span>
            </div>

            {hasActiveCard ? (
              <div className="accountCardsGrid">
                {activeCards.map((card) => (
                  <article className="memberCard memberCard--dark" key={card.id}>
                    <div className="memberCard__top">
                      <div>
                        <div className="memberCard__badge">{card.typeLabel}</div>
                        <h3>{card.title}</h3>
                      </div>

                      <div className={`memberCard__status memberCard__status--${card.status}`}>
                        {cardStatusLabel(card.status)}
                      </div>
                    </div>

                    <p className="memberCard__desc">{card.description}</p>

                    <div className="memberCard__meta">
                      <div>
                        <strong>{card.sessionsLeft}</strong>
                        <span>залишилось</span>
                      </div>

                      <div>
                        <strong>{card.sessionsTotal}</strong>
                        <span>всього</span>
                      </div>

                      <div>
                        <strong>{card.price} грн</strong>
                        <span>вартість</span>
                      </div>
                    </div>

                    {!!card.features?.length && (
                      <ul className="memberCard__list">
                        {card.features.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    )}

                    <div className="memberCard__actions">
                      <button className="primaryBtn" onClick={() => navigate("/schedule")}>
                        Запланувати
                      </button>

                      <button className="ghostBtn" onClick={() => navigate("/health-cards")}>
                        Детальніше
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="accountEmptyCard accountEmptyCard--dark">
                <h3>У вас поки немає активних карт</h3>
                <p>
                  Після оформлення покупки карта автоматично зʼявиться тут. Трохи пізніше це
                  підв’яжемо до реальних карт здоров’я.
                </p>

                <button className="primaryBtn" onClick={() => navigate("/health-cards")}>
                  Перейти до карт
                </button>
              </div>
            )}
          </section>

          <div className="cab__grid cab__grid--enhanced">
            <section className="card">
              <div className="card__head">
                <h2>{t("account.profile")}</h2>
                <span className="muted">ALLSANUM</span>
              </div>

              <div className="profile">
                <div className={`avatar ${me?.role === "admin" ? "avatar--admin" : "avatar--user"}`}>
                  {(me?.email?.[0] || "L").toUpperCase()}
                </div>

                <div className="profile__meta">
                  <div className="profile__row">
                    <span className="label">Роль</span>
                    <span className={`value roleText ${me?.role}`}>
                      {me?.role === "admin" ? "Адміністратор" : "Користувач"}
                    </span>
                  </div>              
                    {me?.role === "admin" && (
                      <button className="adminBtn" onClick={() => navigate("/admin")}>
                        Перейти в адмін-панель
                      </button>
                    )}
                  <div className="profile__row">
                    <span className="label">{t("account.phone")}</span>
                    <span className="value">{me?.phone ?? "—"}</span>
                  </div>

                  <div className="profile__row">
                    <span className="label">{t("account.id")}</span>
                    <span className="value">#{me?.id ?? "—"}</span>
                  </div>

                  <div className="profile__row">
                    <span className="label">Активна карта</span>
                    <span className="value">{featuredCard?.title ?? "—"}</span>
                  </div>
                </div>
              </div>

              <div className="card__foot">
                <button className="btn btn--primary" onClick={() => navigate("/about#contacts")}>
                  {t("account.writeToStudio")}
                </button>

                <button className="btn btn--ghost" onClick={() => navigate("/cart")}>
                  {t("account.subscriptions")}
                </button>
              </div>
            </section>

            <section className="card">
              <div className="card__head">
                <h2>{t("account.quickActions")}</h2>
                <span className="muted">{t("account.noFinePrint")}</span>
              </div>

              <div className="quick">
                <button className="quick__item" onClick={() => navigate("/massage")}>
                  <div className="quick__icon">💆</div>
                  <div>
                    <div className="quick__title">{t("account.qaMassage")}</div>
                    <div className="muted">{t("account.qaMassageHint")}</div>
                  </div>
                </button>

                <button className="quick__item" onClick={() => navigate("/training")}>
                  <div className="quick__icon">🧘</div>
                  <div>
                    <div className="quick__title">{t("account.qaTraining")}</div>
                    <div className="muted">{t("account.qaTrainingHint")}</div>
                  </div>
                </button>

                <button className="quick__item" onClick={() => navigate("/rehabilitation")}>
                  <div className="quick__icon">🌿</div>
                  <div>
                    <div className="quick__title">{t("account.qaRehabilitation")}</div>
                    <div className="muted">{t("account.qaRehabilitationHint")}</div>
                  </div>
                </button>

                <button className="quick__item" onClick={() => navigate("/cart")}>
                  <div className="quick__icon">🧾</div>
                  <div>
                    <div className="quick__title">{t("account.subscriptions")}</div>
                    <div className="muted">{t("account.choosePlan")}</div>
                  </div>
                </button>
              </div>
            </section>

            <section className="card">
              <div className="card__head">
                <h2>Останні платежі</h2>
                <span className="muted">історія оплат</span>
              </div>

              {payments.length === 0 ? (
                <p className="muted">Поки що платежів немає.</p>
              ) : (
                <div className="paymentList">
                  {payments.slice(0, 5).map((payment) => (
                    <article className="paymentItem" key={payment.id}>
                      <div className="paymentItem__main">
                        <strong>{payment.title}</strong>
                        <span>{formatDateShort(payment.createdAt)}</span>
                      </div>
                      <div className="paymentItem__side">
                        <strong>{payment.amount} грн</strong>
                        <span className={`paymentBadge paymentBadge--${payment.status}`}>
                          {paymentStatusLabel(payment.status)}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              <div className="paymentsSummary">
                <div className="paymentsSummary__box">
                  <span>Успішно оплачено</span>
                  <strong>{paidSum} грн</strong>
                </div>
                <div className="paymentsSummary__box">
                  <span>Останній платіж</span>
                  <strong>{latestPayment ? formatDateShort(latestPayment.createdAt) : "—"}</strong>
                </div>
              </div>
            </section>

            <section className="card">
              <div className="card__head">
                <h2>Останні відгуки</h2>
                <span className="muted">публічні</span>
              </div>

              {latestReviews.length === 0 ? (
                <p className="muted">Поки що немає опублікованих відгуків.</p>
              ) : (
                <div className="cardsGrid" style={{ gridTemplateColumns: "1fr", gap: 10 }}>
                  {latestReviews.map((r) => (
                    <article className={`reviewCard ${sentimentClass(r.sentiment)}`} key={r.id}>
                      <div className="reviewCard__top">
                        <div className="reviewCard__name">{r.author_name}</div>
                        <div className="reviewCard__rating" aria-label={`rating ${r.rating}`}>
                          {starsText(r.rating)}
                        </div>
                      </div>

                      <div className="reviewCard__meta">
                        <span className="tag">{reviewLabel[sentimentKey(r.sentiment)]}</span>
                        {r.is_featured ? <span className="tag tag--hot">featured</span> : null}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="card">
              <div className="card__head">
                <h2>{t("account.status")}</h2>
                <span className="muted">розумний міні-дашборд</span>
              </div>

              <div className="stats">
                <div className="stat">
                  <div className="stat__num">{kpi.bookings}</div>
                  <div className="stat__label">{t("account.bookings")}</div>
                </div>
                <div className="stat">
                  <div className="stat__num">{kpi.requests}</div>
                  <div className="stat__label">{t("account.requests")}</div>
                </div>
                <div className="stat">
                  <div className="stat__num">{kpi.subscription}</div>
                  <div className="stat__label">{t("account.subscription")}</div>
                </div>
              </div>
              </section>

              <section className="accountSection">
              <div className="accountSectionHead">
                <h2>Мій стан</h2>
                <span>особиста аналітика та прогрес</span>
              </div>

              <div className="userStateCard">
                <div className="userStateCard__top">
                  <div>
                    <div className="userStateCard__badge">ALLSANUM CARE</div>
                    <h3>Ваш особистий стан і динаміка</h3>
                    <p>
                      Тут зберігатимуться ваші активні карти, оплати, прогрес, відвідування
                      та медичні документи.
                    </p>
                  </div>

                  <div className="userStateCard__cta">
                    <button className="payBtn" type="button">
                      Оплатити
                    </button>
                  </div>
                </div>

                <div className="userStateGrid">
                  <div className="userStateMetric">
                    <span>Активних карт</span>
                    <strong>{userHealthSummary.activeCards}</strong>
                  </div>

                  <div className="userStateMetric">
                    <span>Товарів замовлено</span>
                    <strong>{userHealthSummary.shopOrders}</strong>
                  </div>

                  <div className="userStateMetric">
                    <span>Остання оплата</span>
                    <strong>{userHealthSummary.lastPayment}</strong>
                  </div>

                  <div className="userStateMetric">
                    <span>Статус</span>
                    <strong>{userHealthSummary.paymentStatus}</strong>
                  </div>
                </div>

                <div className="userStateColumns">
                  <div className="userStateBox">
                    <h4>Прогрес</h4>
                    <div className="userStateList">
                      <div>
                        <span>Поточна вага</span>
                        <strong>{userHealthSummary.currentWeight}</strong>
                      </div>
                      <div>
                        <span>Зміна ваги</span>
                        <strong>{userHealthSummary.weightChange}</strong>
                      </div>
                      <div>
                        <span>Відвідувань</span>
                        <strong>{userHealthSummary.visitsCount}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="userStateBox">
                    <h4>Документи</h4>
                    {uploadedDocs.length > 0 && (
                      <div className="uploadedDocsList">
                        {uploadedDocs.slice(0, 5).map((doc) => (
                          <div className="uploadedDocItem" key={doc.id}>
                            <div className="uploadedDocItem__left">
                              <span>{doc.name}</span>
                              <small>{Math.round(doc.size / 1024)} KB</small>
                            </div>

                            <button
                              className="uploadedDocItem__remove"
                              onClick={() => handleRemoveDocument(doc.id)}
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="userStateList">
                      <div>
                        <span>Аналізи / УЗД / рекомендації</span>
                        <strong>{userHealthSummary.uploadedDocs}</strong>
                      </div>
                      <div>
                        <span>Наступний запис</span>
                        <strong>{userHealthSummary.nextVisit}</strong>
                      </div>
                    </div>

                    <div className="userStateBox__actions">
                      <label className="miniGhostBtn" htmlFor="account-doc-upload">
                        Завантажити файл
                      </label>
                      <input
                        id="account-doc-upload"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                        multiple
                        onChange={handleUploadDocument}
                        hidden
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}