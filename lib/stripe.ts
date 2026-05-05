import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-04-22.dahlia",
});

export const PLANS = {
  starter: {
    name: "Starter",
    price: 19,
    priceId: process.env.STRIPE_STARTER_PRICE_ID!,
    proposals: 30,
    features: ["30 proposals/month", "AI generation", "PDF export", "Email sharing"],
  },
  pro: {
    name: "Pro",
    price: 49,
    priceId: process.env.STRIPE_PRO_PRICE_ID!,
    proposals: -1,
    features: ["Unlimited proposals", "Custom branding", "E-signatures", "Analytics", "Priority support"],
  },
} as const;
