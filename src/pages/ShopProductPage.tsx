import { Link, useNavigate, useParams } from "react-router-dom";
import { shopProducts } from "../data/shopData";
import "../styles/shop.css";
import { useCart } from "../context/useCart";

export default function ShopProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = shopProducts.find(
    (item) => item.slug === slug || String(item.id) === slug
  );

  if (!product) {
    return (
      <div className="page">
        <main className="container section">
          <h1>Товар не знайдено</h1>
          <Link to="/shop" className="btn btn--primary">
            ← Назад до магазину
          </Link>
        </main>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(String(product.id));
    alert(`Додано в кошик: ${product.title}`);
  };

  const handleBuyNow = () => {
    addToCart(String(product.id));
    navigate("/cart");
  };

  return (
    <div className="page">
      <main className="container section">
        <div className="shopBreadcrumbs">
          <Link to="/">Головна</Link>
          <span>/</span>
          <Link to="/shop">Магазин</Link>
          <span>/</span>
          <span>{product.title}</span>
        </div>

        <div className="productDetails">
          <div className="productDetails__imageWrap">
            <img
              src={product.image}
              alt={product.title}
              className="productDetails__image"
            />
          </div>

          <div className="productDetails__content">
            <h1 className="productDetails__title">{product.title}</h1>

            <div className="shopCard__priceRow">
              <span className="shopCard__price">{product.price} грн</span>
              {product.oldPrice && (
                <span className="shopCard__oldPrice">{product.oldPrice} грн</span>
              )}
            </div>

            <p className="muted productDetails__text">
              Якісний товар для практики, відновлення та м’якої підтримки тіла.
              Пізніше тут можна додати повний опис, характеристики, спосіб використання
              та рекомендації.
            </p>

            <div className="productDetails__actions">
              <Link
                to="/shop"
                className="shopCard__btn shopCard__btn--ghost shopCard__linkBtn"
              >
                ← До магазину
              </Link>

              <button
                type="button"
                className="shopCard__btn shopCard__btn--primary"
                onClick={handleAddToCart}
              >
                У кошик
              </button>

              <button
                type="button"
                className="shopCard__btn shopCard__btn--ghost"
                onClick={handleBuyNow}
              >
                Купити зараз
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}