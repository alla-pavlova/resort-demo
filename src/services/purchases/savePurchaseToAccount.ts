export type PurchasedCardPayload = {
  id?: string | number;
  title: string;
  type: "health" | "practice" | "recovery" | string;
  typeLabel?: string;
  description: string;
  sessionsTotal?: number;
  sessionsLeft?: number;
  price: number;
  features?: string[];
  specialist?: {
    name: string;
    role: string;
    link: string;
  } | null;
  nextSession?: {
    date: string;
    time: string;
    place: string;
  } | null;
  validUntil?: string | null;
};

export function savePurchaseToAccount(card: PurchasedCardPayload) {
  const activeCardsRaw = localStorage.getItem("activeCards");
  const paymentsRaw = localStorage.getItem("paymentsHistory");

  const activeCards = activeCardsRaw ? JSON.parse(activeCardsRaw) : [];
  const payments = paymentsRaw ? JSON.parse(paymentsRaw) : [];

  const newCard = {
    id: card.id ?? Date.now(),
    title: card.title,
    type: card.type,
    typeLabel: card.typeLabel ?? "Карта",
    description: card.description,
    sessionsTotal: card.sessionsTotal ?? 0,
    sessionsLeft: card.sessionsLeft ?? card.sessionsTotal ?? 0,
    price: card.price,
    status: "pending",
    features: card.features ?? [],
    specialist: card.specialist ?? null,
    nextSession: card.nextSession ?? null,
    validUntil: card.validUntil ?? null,
  };

  const payment = {
    id: `pay_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    title: card.title,
    amount: card.price,
    status: "pending",
    createdAt: new Date().toISOString(),
    method: "card",
  };

  localStorage.setItem("activeCards", JSON.stringify([newCard, ...activeCards]));
  localStorage.setItem("paymentsHistory", JSON.stringify([payment, ...payments]));
}