import PageFrame from "../components/PageFrame";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";
import { savePurchaseToAccount } from "../services/purchases/savePurchaseToAccount";

type CartProduct = {
  id: string | number;
  title: string;
  subtitle?: string;
  unit?: string;
  price: number;
  category?: string;
  slug?: string;
  image?: string;
};

function saveShopItemsToAccount(
  shopItems: Array<{ item: CartProduct; quantity: number }>
) {
  const existingOrdersRaw = localStorage.getItem("accountShopOrders");
  const existingOrders = existingOrdersRaw ? JSON.parse(existingOrdersRaw) : [];

  const totalAmount = shopItems.reduce(
    (sum, { item, quantity }) => sum + item.price * quantity,
    0
  );

  const newOrder = {
    id: `shop_order_${Date.now()}`,
    type: "shop",
    title: "Замовлення товарів магазину",
    createdAt: new Date().toISOString(),
    status: "paid",
    totalAmount,
    items: shopItems.map(({ item, quantity }) => ({
      id: String(item.id),
      title: item.title,
      price: item.price,
      quantity,
      image: item.image ?? "",
      slug: item.slug ?? "",
    })),
  };

  localStorage.setItem(
    "accountShopOrders",
    JSON.stringify([newOrder, ...existingOrders])
  );
}

function getItemCategoryLabel(item: CartProduct) {
  if (item.category === "card") return "Карта здоров'я";
  if (item.category === "shop") return "Товар магазину";
  return "Сеанс";
}

function getCardType(item: CartProduct) {
  const text = `${item.title} ${item.subtitle ?? ""}`.toLowerCase();

  if (text.includes("практик")) return "practice";
  if (text.includes("віднов")) return "recovery";
  return "health";
}

function getCardLink(item: CartProduct) {
  if (item.slug) {
    return `/health-cards/${item.slug}`;
  }

  return `/health-cards?card=${encodeURIComponent(String(item.id))}`;
}

export default function CartPage() {
  const navigate = useNavigate();

  const {
    items,
    totalPrice,
    totalCount,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const handleCheckoutSuccess = () => {
  const cardItems = items.filter(({ item }) => {
  const text = `${item.title} ${item.subtitle ?? ""}`.toLowerCase();

    return (
      item.category === "card" ||
      text.includes("карта") ||
      text.includes("здоров") ||
      text.includes("віднов") ||
      text.includes("практик")
    );
  });

  const shopItems = items.filter(({ item }) => item.category === "shop");

  if (cardItems.length > 0) {
    cardItems.forEach(({ item, quantity }) => {
      savePurchaseToAccount({
        id: item.id,
        title: item.title,
        type: getCardType(item),
        typeLabel: "Карта",
        description: item.subtitle || item.unit || "Оформлено через кошик",
        price: item.price * quantity,
        features: [],
        sessionsTotal: 0,
      });
    });
  }

  if (shopItems.length > 0) {
    saveShopItemsToAccount(shopItems);
  }

  clearCart();
  navigate("/account");
};

  return (
    <PageFrame>
      <div className="cartPage">
        <div className="cartShell">
          <div className="cartShell__top">
            <div className="cartShell__eyebrow">Корзина</div>
            <h1 className="cartShell__title">Ваші вибрані послуги і товари</h1>
            <p className="cartShell__lead">
              Перевірте замовлення перед оформленням.
            </p>
          </div>

          {items.length === 0 ? (
            <div className="cartEmpty">
              <h2 className="cartEmpty__title">КОШИК ПОКИ ЩО ПОРОЖНІЙ</h2>
              <p className="cartEmpty__text">
                Додайте тренування, масаж або товари.
              </p>

              <div className="cartEmpty__actions">
                <Link to="/shop" className="btn btn--ghost">
                  ← До магазину
                </Link>

                <Link to="/health-cards" className="btn btn--primary">
                  Карти здоров’я
                </Link>
              </div>
            </div>
          ) : (
            <div className="cartLayout">
              <div className="cartList">
                {items.map(({ item, quantity }) => {
                  const cardLink =
                    item.category === "card" ? getCardLink(item) : null;

                  return (
                    <article key={item.id} className="cartItem">
                      <div className="cartItem__info">
                        <p className="cartItem__category">
                          {getItemCategoryLabel(item)}
                        </p>

                        {cardLink ? (
                          <Link to={cardLink} className="cartItem__titleLink">
                            <h3 className="cartItem__title">{item.title}</h3>
                          </Link>
                        ) : (
                          <h3 className="cartItem__title">{item.title}</h3>
                        )}

                        {item.subtitle && (
                          <p className="cartItem__subtitle">
                            {item.subtitle}
                          </p>
                        )}

                        {item.unit && (
                          <p className="cartItem__unit">{item.unit}</p>
                        )}
                      </div>

                      <div className="cartItem__side">
                        <div className="cartItem__price">
                          {item.price} грн
                        </div>

                        <div className="cartItem__quantity">
                          <button
                            type="button"
                            onClick={() => decreaseQuantity(String(item.id))}
                          >
                            −
                          </button>
                          <span>{quantity}</span>
                          <button
                            type="button"
                            onClick={() => addToCart(String(item.id))}
                          >
                            +
                          </button>
                        </div>

                        <div className="cartItem__sum">
                          {item.price * quantity} грн
                        </div>

                        <button
                          type="button"
                          className="cartItem__remove"
                          onClick={() => removeFromCart(String(item.id))}
                        >
                          ✕
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="cartSummary">
                <h3>Підсумок</h3>

                <div className="cartSummary__row">
                  <span>Кількість</span>
                  <strong>{totalCount}</strong>
                </div>

                <div className="cartSummary__row">
                  <span>Сума</span>
                  <strong>{totalPrice} грн</strong>
                </div>

                <button
                  className="btn btn--primary cartSummary__checkout"
                  onClick={handleCheckoutSuccess}
                >
                  Оформити
                </button>

                <button
                  className="btn btn--ghost"
                  onClick={clearCart}
                >
                  Очистити кошик
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageFrame>
  );
}