import { useEffect, useState, useCallback } from "react";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../hooks/useTheme";

import logo from "../../assets/logo.png";
import Popover, { type AnchorRect } from "../ui/Popover";
import Modal from "../ui/Modal";
import SearchPopover from "../SearchPopover";
import StartMapModalContent from "../start/StartMapModalContent";
import SideMenuDrawer from "./SideMenuDrawer";

import { useMe } from "../../hooks/useMe";
import { useCart } from "../../context/useCart";

type MenuKey = "massage" | "training" | "collections";

type Props = {
  brandName?: string;
  onStart?: () => void;
};

type ViberLinks = {
  admin: string;
  owner: string;
  group: string;
};

export default function SiteHeader({ brandName = "ALLSANUM", onStart }: Props) {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [anchorRect, setAnchorRect] = useState<AnchorRect | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navigate = useNavigate();
  const { me } = useMe();
  const { t, i18n } = useTranslation();
  const currentLang: "uk" | "ru" | "en" =
    i18n.language === "ru" ? "ru" : i18n.language === "en" ? "en" : "uk";

  const { items, totalCount } = useCart();
  const cartCount = typeof totalCount === "number" ? totalCount : items.length;

  const OPEN_COUNT_KEY = "search_open_count_v1";
  const OPEN_CLEAR_AFTER = 20;
  const RECENT_KEY = "search_recent_v2";

  const viber: ViberLinks = {
    admin: "https://viber.com",
    owner: "https://viber.com",
    group: "https://viber.com",
  };

  function clearRecent() {
    localStorage.removeItem(RECENT_KEY);
  }

  function bumpOpenCountAndMaybeClear() {
    const raw = localStorage.getItem(OPEN_COUNT_KEY);
    const n = raw ? Number(raw) : 0;
    const next = Number.isFinite(n) ? n + 1 : 1;

    if (next >= OPEN_CLEAR_AFTER) {
      clearRecent();
      localStorage.setItem(OPEN_COUNT_KEY, "0");
      return;
    }

    localStorage.setItem(OPEN_COUNT_KEY, String(next));
  }

  const onSearchToggle = () => {
    setIsSearchOpen((prev) => {
      const next = !prev;
      if (next) bumpOpenCountAndMaybeClear();
      return next;
    });
  };

  const onAccountClick = () => {
    navigate(me ? "/account" : "/auth");
  };

  const onCartClick = () => {
    navigate("/cart");
  };

  const closePopover = useCallback(() => {
    setOpenMenu(null);
    setAnchorRect(null);
  }, []);

  const closeAll = useCallback(() => {
    setOpenMenu(null);
    setAnchorRect(null);
    setStartOpen(false);
    setIsSearchOpen(false);
    setMenuOpen(false);
  }, []);

  const openPopover = (k: MenuKey, el: HTMLElement) => {
    const r = el.getBoundingClientRect();

    setAnchorRect({
      top: r.top,
      left: r.left,
      bottom: r.bottom,
      width: r.width,
      height: r.height,
    });

    setOpenMenu((prev) => (prev === k ? null : k));
    setStartOpen(false);
    setMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeAll();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);

  const onLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("token");
    localStorage.removeItem("me");

    closeAll();
    navigate("/auth");
    window.location.reload();
  };

  return (
    <>
      <header className={`header ${scrolled ? "header--solid" : ""}`}>
        <div className="header__inner">
          <Link
            className="brand brand--activcoreLike"
            to="/"
            onClick={closeAll}
            aria-label="На головну"
          >
            <img
              src={logo}
              alt={brandName}
              className="brand__logoMark"
            />

            <span className="brand__textBlock">
              <span className="brand__title">{brandName}</span>
              <span className="brand__sub">REHABILITATION</span>
            </span>
          </Link>

          <nav className="nav nav--desktop" aria-label="Навігація">
            <button
              type="button"
              className="nav__btn"
              onClick={(e) => openPopover("massage", e.currentTarget)}
            >
              {t("menu.massage")}
            </button>

            <button
              type="button"
              className="nav__btn"
              onClick={(e) => openPopover("training", e.currentTarget)}
            >
              {t("menu.training")}
            </button>

            <button
              type="button"
              className="nav__btn"
              onClick={(e) => openPopover("collections", e.currentTarget)}
            >
              {t("menu.herbs")}
            </button>

            <NavLink to="/about" onClick={closeAll}>
              {t("menu.about")}
            </NavLink>

            <NavLink to="/schedule" onClick={closeAll}>
              {t("menu.schedule")}
            </NavLink>

            <NavLink to="/blog" onClick={closeAll}>
              {t("menu.blog")}
            </NavLink>

            <NavLink
              to="/health-cards"
              className={({ isActive }) =>
                `navLink ${isActive ? "navLink--active" : ""}`
              }
              onClick={closeAll}
            >
              Карти здоров&apos;я
            </NavLink>

            <NavLink to="/reviews" onClick={closeAll}>
              {t("menu.reviews")}
            </NavLink>
          </nav>

          <div className="header__right">
            <div className="headerActions">
              <button
                className="iconBtn"
                type="button"
                onClick={onSearchToggle}
                aria-label="Пошук"
              >
                <IconSearch />
              </button>

              <button
                className="iconBtn"
                type="button"
                onClick={onCartClick}
                aria-label="Кошик"
              >
                <IconCart />
                {cartCount > 0 && <span className="badge">{cartCount}</span>}
              </button>

              <button
                className="iconBtn"
                type="button"
                onClick={onAccountClick}
                aria-label="Кабінет"
              >
                <IconUser />
              </button>
            </div>
            <button
              className="iconBtn themeBtn"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Світла тема" : "Темна тема"}
              title={theme === "dark" ? "Світла тема" : "Темна тема"}
            >
              {theme === "dark" ? <IconSun /> : <IconMoon />}
            </button>
            <button
              className="burger burger--withLabel"
              type="button"
              aria-label="Відкрити меню"
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((prev) => !prev);
                closePopover();
                setStartOpen(false);
              }}
            >
            <button className="burger burger--withLabel">
              <span className="burger__label">MENU</span>
            </button>

              <span className="burger__lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        <SearchPopover
          open={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          lang={currentLang === "ru" ? "ru" : "ua"}
        />
      </header>

      <SideMenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        me={me}
        onLogout={onLogout}
        onOpenMap={() => {
          setStartOpen(true);
          setMenuOpen(false);
        }}
        onOpenSearch={() => {
          setIsSearchOpen(true);
        }}
        onChangeLanguage={(lang: "uk" | "ru" | "en") => {
          void i18n.changeLanguage(lang);
        }}
        viberUrl={viber.admin}
      />

      <Popover
        open={openMenu === "massage"}
        onClose={closePopover}
        anchorRect={anchorRect}
      >
        <div className="mega__grid">
          <div className="mega__col">
            <div className="mega__title">{t("menu.massage")}</div>

            <Link className="mega__item" to="/massage" onClick={closeAll}>
              <div className="mega__itemTitle">Види масажу</div>
              <div className="mega__itemDesc">
                Релакс, лікувальний, спортивний
              </div>
            </Link>

            <Link className="mega__item" to="/massage" onClick={closeAll}>
              <div className="mega__itemTitle">Кому підходить</div>
              <div className="mega__itemDesc">
                Спина, шия, напруга, відновлення
              </div>
            </Link>
          </div>

          <div className="mega__side">
            <div className="mega__sideTitle">Швидкий запис</div>
            <a
              className="btn btn--primary"
              href={viber.admin}
              target="_blank"
              rel="noreferrer"
            >
              Viber
            </a>
            <div className="mega__sideNote">Швидкий зв&apos;язок для запису</div>
          </div>
        </div>
      </Popover>

      <Popover
        open={openMenu === "training"}
        onClose={closePopover}
        anchorRect={anchorRect}
      >
        <div className="mega__grid">
          <div className="mega__col">
            <div className="mega__title">{t("menu.training")}</div>

            <Link className="mega__item" to="/training" onClick={closeAll}>
              <div className="mega__itemTitle">Формати</div>
              <div className="mega__itemDesc">Індивідуально, групи, онлайн</div>
            </Link>

            <Link className="mega__item" to="/training" onClick={closeAll}>
              <div className="mega__itemTitle">Напрями</div>
              <div className="mega__itemDesc">Йогатерапія, рух, відновлення</div>
            </Link>
          </div>

          <div className="mega__side">
            <div className="mega__sideTitle">Швидкий старт</div>
            <button
              className="btn btn--primary"
              type="button"
              onClick={() => {
                closePopover();
                onStart?.();
              }}
            >
              Мапа
            </button>
            <div className="mega__sideNote">Швидкий вибір напряму</div>
          </div>
        </div>
      </Popover>

      <Popover
        open={openMenu === "collections"}
        onClose={closePopover}
        anchorRect={anchorRect}
      >
        <div className="mega__grid">
          <div className="mega__col">
            <div className="mega__title">Добірки</div>

            <Link className="mega__item" to="/herbs" onClick={closeAll}>
              <div className="mega__itemTitle">Авторські добірки</div>
              <div className="mega__itemDesc">
                Авторські вправи та індивідуальний підбір
              </div>
            </Link>

            <Link className="mega__item" to="/shop" onClick={closeAll}>
              <div className="mega__itemTitle">Корисне</div>
              <div className="mega__itemDesc">
                Масла для тіла, добавки, товари для практики
              </div>
            </Link>

            <Link className="mega__item" to="/herbs#order" onClick={closeAll}>
              <div className="mega__itemTitle">Як замовити</div>
              <div className="mega__itemDesc">
                Доставка, самовивіз, консультація
              </div>
            </Link>
          </div>
        </div>
      </Popover>
      
      <Modal
        open={startOpen}
        onClose={() => setStartOpen(false)}
        title="Пошук адреси"
        overlayClassName="modal--map"
      >
        <StartMapModalContent
          lang={
            i18n.language === "ru"
              ? "ru"
              : i18n.language === "en"
              ? "en"
              : "uk"
          }
        />
      </Modal>
    </>
  );
}

function IconUser() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M20 21a8 8 0 1 0-16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M10.5 18a7.5 7.5 0 1 1 7.5-7.5A7.5 7.5 0 0 1 10.5 18Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.5 16.5 21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconCart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 7h15l-1.5 9H7.5L6 7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M6 7 5 3H2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
        fill="currentColor"
      />
    </svg>
  );
}
function IconSun() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M12 2v2.5M12 19.5V22M22 12h-2.5M4.5 12H2M19.07 4.93l-1.77 1.77M6.7 17.3l-1.77 1.77M19.07 19.07l-1.77-1.77M6.7 6.7 4.93 4.93" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconMoon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}