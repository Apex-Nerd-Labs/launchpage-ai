// Payment infrastructure for LaunchPage AI Pro tier
// Setup guide below — fill in your keys and deploy

const STRIPE_PRICE_PRO_MONTHLY = process.env.STRIPE_PRICE_PRO_MONTHLY || 'price_XXXXXXXXXXXXXXXX';
const STRIPE_PRICE_PRO_HTML_PACK = process.env.STRIPE_PRICE_PRO_HTML_PACK || 'price_YYYYYYYYYYYYYYYY';

// SETUP INSTRUCTIONS:
//
// 1. Create a Stripe account at stripe.com
// 2. Go to Products → Add Product → "Pro Monthly — $29/mo"
//    - Set price to $29/month recurring
//    - Copy the Price ID into STRIPE_PRICE_PRO_MONTHLY in your .env
// 3. Go to Products → Add Product → "HTML Template Pack — $49"
//    - Set price to $49 one-time
//    - Copy the Price ID into STRIPE_PRICE_PRO_HTML_PACK in your .env
// 4. Get your Stripe API key from Developers → API keys
//    - Secret key → STRIPE_SECRET_KEY in .env
// 5. Create payment links at stripe.com → Payment Links → Create
//    - Pro monthly link
//    - HTML pack one-time link

module.exports = { STRIPE_PRICE_PRO_MONTHLY, STRIPE_PRICE_PRO_HTML_PACK };