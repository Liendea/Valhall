import Stripe from "stripe";

// Endast server. Hemlig nyckel utan NEXT_PUBLIC_-prefix.
let stripe: Stripe | null = null;

export const getStripe = () => {
  if (stripe) return stripe;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Missing environment variable: STRIPE_SECRET_KEY");
  stripe = new Stripe(key);
  return stripe;
};
