import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const { t } = useTranslation();

  const brandName = t("brand");

  return (
    <footer className="footer" id="contacts">
      <div className="footer__inner">

        {/* НОВЫЙ БОЛЬШОЙ БРЕНД */}
        <div className="footer__brand footer__brand--hero">

          <Link to="/" className="footerBrand" aria-label="На головну">

            <img
              src={logo}
              alt={brandName}
              className="footerBrand__logo"
            />

            <div className="footerBrand__text">
              <div className="footerBrand__title">
                {brandName}
              </div>

              <div className="footerBrand__sub">
                REHABILITATION
              </div>
            </div>

          </Link>

          <div className="footer__muted">
            {t("footer.tagline")}
          </div>

        </div>

        {/* контакты */}
        <div className="footer__col">
          <div className="footer__title">
            {t("footer.contactsTitle")}
          </div>

          <a className="footer__link" href="tel:+380000000000">
            +38 (000) 000-00-00
          </a>

          <a className="footer__link" href="mailto:allsanum@studio.com">
            allsanum@studio.com
          </a>

          <div className="footer__muted">
            {t("footer.addressNote")}
          </div>
        </div>

        {/* соцсети */}
        <div className="footer__col">
          <div className="footer__title">
            {t("footer.socialTitle")}
          </div>

          <div className="footer__social">
            <a
              className="socialBtn"
              href="https://www.instagram.com/allsanum.in.the.city/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>

            <a
              className="socialBtn"
              href="https://www.facebook.com/allsanum.in.the.city"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
          </div>
        </div>

      </div>

      <div className="footer__bottom">
        <span>
          © {year} {brandName}. {t("footer.rights")} {t("footer.websiteNote")}
        </span>
      </div>

    </footer>
  );
}