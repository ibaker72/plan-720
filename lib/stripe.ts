import Stripe from "stripe";

let stripeClient: Stripe | null = null;

export function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("Missing STRIPE_SECRET_KEY");
  }

  if (!stripeClient) {
    stripeClient = new Stripe(secretKey, {
      apiVersion: "2026-04-22.dahlia",
    });
  }

  return stripeClient;
}

export const PLANS = {
  starter: {
    name: "Starter",
    price: 19,
    priceId: process.env.STRIPE_STARTER_PRICE_ID,
    proposals: 30,
    features: ["30 proposals/month", "AI generation", "PDF export", "Email sharing"],
  },
  pro: {
    name: "Pro",
    price: 49,
    priceId: process.env.STRIPE_PRO_PRICE_ID,
    proposals: -1,
    features: ["Unlimited proposals", "Custom branding", "E-signatures", "Analytics", "Priority support"],
  },
} as const;
