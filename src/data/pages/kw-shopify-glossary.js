// Shopify glossary pages (kind: 'glossary'): Shop Pay, Shopify Payments, Shopify Collective,
// Shopify Capital and Shopify Flow. Data only; rendered by the shared page template.
// Every Shopify and Stripe fact below was read on shopify.com, help.shopify.com or stripe.com on 1 December 2026.

const SRC = {
  shopPay: { href: 'https://www.shopify.com/shop-pay', text: 'Shopify: Shop Pay (checked 1 December 2026)' },
  shopPayHelp: { href: 'https://help.shopify.com/en/manual/payments/shop-pay', text: 'Shopify Help Center: Shop Pay accelerated checkout (checked 1 December 2026)' },
  installments: { href: 'https://www.shopify.com/installments', text: 'Shopify: Shop Pay Installments (checked 1 December 2026)' },
  installmentsHelp: { href: 'https://help.shopify.com/en/manual/payments/shop-pay-installments', text: 'Shopify Help Center: Shop Pay Installments (checked 1 December 2026)' },
  installmentsPaid: { href: 'https://help.shopify.com/en/manual/payments/shop-pay-installments/getting-paid', text: 'Shopify Help Center: Getting paid for Shop Pay Installments orders (checked 1 December 2026)' },
  payments: { href: 'https://www.shopify.com/payments', text: 'Shopify: Shopify Payments (checked 1 December 2026)' },
  paymentsHelp: { href: 'https://help.shopify.com/en/manual/payments/shopify-payments', text: 'Shopify Help Center: Shopify Payments (checked 1 December 2026)' },
  paymentsSetup: { href: 'https://help.shopify.com/en/manual/payments/shopify-payments/setting-up-shopify-payments', text: 'Shopify Help Center: Setting up Shopify Payments (checked 1 December 2026)' },
  pricing: { href: 'https://www.shopify.com/pricing', text: 'Shopify: Plans and pricing (checked 1 December 2026)' },
  stripe: { href: 'https://stripe.com/pricing', text: 'Stripe: Pricing (checked 1 December 2026)' },
  collective: { href: 'https://www.shopify.com/collective', text: 'Shopify: Shopify Collective (checked 1 December 2026)' },
  collectiveHelp: { href: 'https://help.shopify.com/en/manual/online-sales-channels/shopify-collective', text: 'Shopify Help Center: Shopify Collective (checked 1 December 2026)' },
  collectiveReqs: { href: 'https://help.shopify.com/en/manual/online-sales-channels/shopify-collective/retailers/requirements-and-considerations', text: 'Shopify Help Center: Requirements and considerations for the Shopify Collective app (checked 1 December 2026)' },
  collectiveSuppliers: { href: 'https://help.shopify.com/en/manual/online-sales-channels/shopify-collective/suppliers', text: 'Shopify Help Center: Shopify Collective for suppliers (checked 1 December 2026)' },
  capital: { href: 'https://www.shopify.com/capital', text: 'Shopify: Shopify Capital (checked 1 December 2026)' },
  capitalHelp: { href: 'https://help.shopify.com/en/manual/finance/shopify-capital', text: 'Shopify Help Center: Shopify Capital (checked 1 December 2026)' },
  capitalElig: { href: 'https://help.shopify.com/en/manual/finance/shopify-capital/eligibility', text: 'Shopify Help Center: Shopify Capital eligibility, funding options and application process (checked 1 December 2026)' },
  capitalUS: { href: 'https://help.shopify.com/en/manual/finance/shopify-capital/united-states', text: 'Shopify Help Center: Shopify Capital loans and repayment in the United States (checked 1 December 2026)' },
  flow: { href: 'https://www.shopify.com/flow', text: 'Shopify: Shopify Flow (checked 1 December 2026)' },
  flowHelp: { href: 'https://help.shopify.com/en/manual/shopify-flow', text: 'Shopify Help Center: Shopify Flow (checked 1 December 2026)' },
  flowRef: { href: 'https://help.shopify.com/en/manual/shopify-flow/reference', text: 'Shopify Help Center: Shopify Flow reference (checked 1 December 2026)' },
  flowActions: { href: 'https://help.shopify.com/en/manual/shopify-flow/reference/actions', text: 'Shopify Help Center: Actions in Shopify Flow (checked 1 December 2026)' },
};

export default [
  // 1. SHOP PAY
  {
    path: '/glossary/shop-pay',
    kind: 'glossary',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'shop pay',
    secondaryKeywords: ['what is shop pay', 'shop pay installments', 'is shop pay safe', 'shop pay fees', 'shop pay conversion rate'],
    titleTag: 'Shop Pay: What It Is, Installments and Fees | Brand Scaling',
    metaDescription: 'What is Shop Pay? How it works for shoppers and merchants, Shop Pay Installments, fees as published by Shopify, and why it matters for DTC conversion rate.',
    h1: 'Shop Pay: What It Is and How It Works for DTC Stores',
    eyebrow: 'Glossary: Shop Pay',
    quickAnswer: {
      question: 'What is Shop Pay?',
      answer: 'Shop Pay is Shopify\'s accelerated checkout. Shoppers save their email, payment method and shipping and billing details once, then check out in one tap on any Shopify store that offers it. Merchants get it automatically with Shopify Payments, with no additional fee, and transactions are processed at their Shopify Payments rates.',
    },
    intro: `Shop Pay is the purple checkout button you see on most Shopify stores. For shoppers, it means not typing a card number and address again. For merchants, it is a way to remove friction from the last and most expensive step of the funnel: checkout.

This page explains what Shop Pay is, how it works on both sides, what Shop Pay Installments adds, what it costs as published by Shopify, and why it matters for conversion rate on a DTC store. Every Shopify fact here was checked on 1 December 2026 on shopify.com and help.shopify.com. Features and rates change, so confirm the current details in your own Shopify admin.`,
    sections: [
      {
        id: 'what-is-shop-pay',
        h2: 'What is Shop Pay and how does it work for shoppers?',
        content: `Shopify's Help Center describes Shop Pay as an accelerated checkout option for customers on your Shopify store and on Shop, Shopify's shopping app. A shopper saves their email address, payment method, and shipping and billing information. On their next purchase from any store that offers Shop Pay, those details fill in and they can complete checkout in one tap.

A shopper needs to enter an email address at checkout to save their payment information. Shopify notes that shoppers who only enter a phone number are not prompted to save their details. After checkout, shoppers can track Shop Pay orders in the Shop app from checkout to delivery.

Shopify lists the cards shoppers can use with Shop Pay as Visa and Visa Debit, Mastercard, American Express and other cards the merchant supports online. Merchants using Shopify Payments can also accept local payment methods through Shop Pay.`,
        sources: [SRC.shopPayHelp, SRC.shopPay],
      },
      {
        id: 'shop-pay-for-merchants',
        h2: 'How does Shop Pay work for merchants, and what does it cost?',
        content: `On shopify.com, checked on 1 December 2026, Shopify states that any merchant using Shopify Payments gets Shop Pay automatically, with no additional fees. The Help Center adds that Shop Pay is included as part of Shopify Payments and transactions are processed at your Shopify Payments rates. In practice, the cost of a Shop Pay order is the card rate on your Shopify plan, which you can see on the Shopify pricing page and in your admin.

Shopify also lists these merchant features:`,
        list: [
          'Shop Pay on your store, in the Shop app, and on Facebook, Instagram and Google, according to the Shop Pay page.',
          'Shop Pay checkout links that send buyers straight to checkout from email, chat, social posts or a headless site.',
          'Shop Pay for in-person sales on Shopify POS, where customers scan a QR code and pay on their own device.',
          'Support for pickup in store and local delivery when your store offers them.',
          'Sell with Shop and Sign in with Shop, which Shopify activates automatically on eligible stores using Shop Pay.',
        ],
        sources: [SRC.shopPay, SRC.shopPayHelp, SRC.pricing],
      },
      {
        id: 'shop-pay-installments',
        h2: 'What is Shop Pay Installments?',
        content: `Shop Pay Installments is Shopify's buy now, pay later option, provided through Affirm's lending partners. Shoppers can split a purchase into interest-free payments or pay monthly over a longer term, subject to an eligibility check. Shopify states that Affirm collects the payments and the merchant is paid in full up front, so you are not at risk if a customer stops paying.

The Help Center, checked on 1 December 2026, lists eligible stores as businesses in the United States, Canada and the United Kingdom, with Australia in early access, and stores need both Shopify Payments and Shop Pay active. There is no cost to activate it, but Shopify says you pay a higher transaction fee on installment orders because it includes the standard processing fee. Shopify does not print one universal rate; you view it in your admin under Settings, Payments, View payment rates.`,
        table: {
          headers: ['Package (US, as published)', 'Order size', 'Payment options'],
          rows: [
            ['Standard', '$50 to $1,000', '2 or 4 interest-free payments every 2 weeks; monthly installments up to 12 months'],
            ['Premium (eligible merchants)', '$35 to $30,000', '2 or 4 interest-free payments every 2 weeks; interest-free payments up to 12 months; monthly installments up to 24 months'],
          ],
        },
        sources: [SRC.installments, SRC.installmentsHelp, SRC.installmentsPaid],
      },
      {
        id: 'is-shop-pay-safe',
        h2: 'Is Shop Pay safe?',
        content: `Shopify's Help Center says Shop Pay stores customer shipping and billing information on Shopify's PCI compliant servers, and that this information is only shared with your store when an order is placed. The Shop Pay page says Shop Pay securely stores and encrypts buyers' details. Shopify's pricing page states that Shopify is certified Level 1 PCI DSS compliant.

That covers the data side. As with any checkout, shoppers should still use strong account security, and merchants should keep fraud settings on. No payment method can promise zero risk, so treat these as Shopify's published safeguards rather than a guarantee.`,
        sources: [SRC.shopPayHelp, SRC.shopPay, SRC.pricing],
      },
      {
        id: 'shop-pay-conversion-rate',
        h2: 'Why does Shop Pay matter for conversion rate on a DTC store?',
        content: `Checkout is where paid traffic either turns into revenue or leaks. Every field a mobile shopper has to type is a reason to leave. Shopify claims Shop Pay delivers as much as 50% better conversion compared to guest checkout, based on an external study with a global consulting firm in April 2023. Treat that as Shopify's own published claim, not a promise for your store.

What we see as an ecommerce CRO agency is simpler: when ad creative is doing its job, small checkout gains compound because every point of conversion rate lowers your cost per purchase. One of our clinical skincare clients reached a 5.25% store conversion rate in a $61,000 month. Checkout setup is one of many inputs into a number like that, alongside offers, product pages, page speed and trust.

To get the most from Shop Pay:

1. Turn on Shopify Payments so Shop Pay activates automatically.
2. Show the Shop Pay button on product and cart pages, not only at checkout, so returning Shop Pay users can skip steps.
3. If you sell higher priced products, test Shop Pay Installments and add the product page and cart banners Shopify provides.
4. Watch conversion rate and average order value before and after any change, over full weeks.
5. Use Shop Pay checkout links in email and SMS campaigns to cut clicks between message and payment.`,
        sources: [SRC.shopPay],
      },
      {
        id: 'shop-pay-vs-alternatives',
        h2: 'Shop Pay vs other accelerated checkouts: who is it for?',
        content: `The main alternatives are wallet buttons such as Apple Pay, Google Pay and PayPal. Shop Pay differs in two ways: it is built by Shopify and runs through Shopify Payments, and it connects to the Shop app for order tracking and discovery. Shopify says Shop Pay outpaces other accelerated checkouts by at least 10%, again from its April 2023 study. Most stores offer several options side by side rather than picking one.

Shop Pay suits any Shopify brand that can use Shopify Payments, especially mobile-heavy DTC brands buying traffic on Meta and TikTok. If your store runs on a third-party payment provider only, you need Shopify Payments active to offer it. A Shopify agency can help you audit which wallet buttons show, where, and whether they help or crowd your product page.`,
        table: {
          headers: ['Question', 'Shop Pay (as published by Shopify)'],
          rows: [
            ['Extra fee for merchants', 'None; processed at your Shopify Payments rates'],
            ['Requirement', 'Shopify Payments active'],
            ['Where shoppers can use it', 'Your store, the Shop app, Facebook, Instagram, Google, Shopify POS'],
            ['Buy now, pay later', 'Shop Pay Installments in eligible countries'],
            ['Data storage', 'Shopify PCI compliant servers'],
          ],
        },
        sources: [SRC.shopPay, SRC.shopPayHelp],
      },
    ],
    faqs: [
      { question: 'What is Shop Pay and is it free for merchants?', answer: 'Shop Pay is Shopify\'s accelerated checkout that saves a shopper\'s email, payment and address details for one tap checkout. Shopify states on its Shop Pay page, checked on 1 December 2026, that merchants using Shopify Payments get Shop Pay automatically with no additional fees. Orders are processed at your normal Shopify Payments card rates, which depend on your Shopify plan.' },
      { question: 'Is Shop Pay safe to use?', answer: 'According to Shopify\'s Help Center, Shop Pay stores shipping and billing details on Shopify\'s PCI compliant servers and shares them with a store only when an order is placed. Shopify also says it encrypts this data, and its pricing page states Shopify is Level 1 PCI DSS compliant. No payment method is risk free, so shoppers should still protect their accounts.' },
      { question: 'Who provides Shop Pay Installments?', answer: 'Shopify states that payment options through Shop Pay Installments are provided by Affirm\'s lending partners and are subject to an eligibility check. Affirm collects payments from customers, and Shopify says merchants are paid in full up front and are not at risk if a customer stops paying. Rates for shoppers range from 0% to 36% APR, according to Shopify\'s page.' },
      { question: 'What does Shop Pay Installments cost merchants?', answer: 'Shopify says there is no cost to activate Shop Pay Installments, but each installment order carries a higher transaction fee that includes the standard Shopify Payments processing fee. Shopify does not publish one universal rate on its help page. You can view your rate in the admin under Settings, Payments, Manage payment methods, then View payment rates.' },
      { question: 'Can I use Shop Pay without Shopify Payments?', answer: 'Shopify\'s Shop Pay page says merchants using Shopify Payments get Shop Pay automatically, and the Help Center describes Shop Pay as part of Shopify Payments. If your store only uses a third-party payment provider, plan to activate Shopify Payments to offer Shop Pay. Shopify allows Shopify Payments to run alongside an existing provider, which may change your transaction fees.' },
      { question: 'Does Shop Pay increase conversion rate?', answer: 'Shopify claims up to 50% better conversion than guest checkout, from a study it ran with a consulting firm in April 2023. That is Shopify\'s published figure, not a guarantee. Results depend on your traffic, mobile share, product price and how visible the button is. Measure conversion rate and average order value over full weeks before and after you change checkout settings.' },
    ],
    related: ['/cro-agency', '/shopify-agency', '/glossary/shopify-payments', '/glossary/conversion-rate', '/blog/shopify-conversion-rate-optimization', '/tools/conversion-rate-calculator'],
    cta: { heading: 'Is your checkout costing you sales?', text: 'Book a free Brand Growth Audit. We review your ads, product pages and checkout setup, including Shop Pay and installments, and show you where conversion is leaking.' },
    term: { name: 'Shop Pay', alternateName: 'Shopify Shop Pay accelerated checkout', shortDefinition: 'Shop Pay is Shopify\'s accelerated checkout that saves a shopper\'s email, payment method and addresses for one tap checkout on Shopify stores, included with Shopify Payments at no additional fee.' },
  },

  // 2. SHOPIFY PAYMENTS
  {
    path: '/glossary/shopify-payments',
    kind: 'glossary',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'shopify payments',
    secondaryKeywords: ['shopify payments fees', 'shopify payments vs stripe', 'how to set up shopify payments', 'shopify third-party transaction fees'],
    titleTag: 'Shopify Payments: Fees, Setup and vs Stripe | Brand Scaling',
    metaDescription: 'Shopify Payments explained: card rates by plan as published, third-party transaction fees, how to set it up, and how it compares with using Stripe directly.',
    h1: 'Shopify Payments: Fees, Setup and How It Compares With Stripe',
    eyebrow: 'Glossary: Shopify Payments',
    quickAnswer: {
      question: 'What is Shopify Payments?',
      answer: 'Shopify Payments is Shopify\'s built-in payment processor. It lets a store accept cards, wallets and local payment methods without a separate merchant account. Card rates depend on your plan, and stores that use it avoid Shopify\'s third-party transaction fee. It also unlocks Shop Pay and Shop Pay Installments. Availability depends on your country.',
    },
    intro: `Shopify Payments is the default way to get paid on Shopify. It is also the setting that decides whether you pay an extra transaction fee on every order, whether you can offer Shop Pay, and which Shopify finance and selling tools you can use.

This guide covers what Shopify Payments is, the fees Shopify publishes, how to set it up, and how it compares with running a provider like Stripe directly. All figures were checked on 1 December 2026 on shopify.com, help.shopify.com and stripe.com. Rates change and vary by country, so confirm yours on the Shopify pricing page and in your admin.`,
    sections: [
      {
        id: 'what-is-shopify-payments',
        h2: 'What is Shopify Payments?',
        content: `Shopify's Help Center calls Shopify Payments the simplest way to accept payments online. It removes the need to set up a third-party payment provider or merchant account and enter its credentials into Shopify. Once active, you can accept major payment methods and manage payouts, disputes and fees from the Shopify admin.

Shopify's Payments page says it supports cards, wallets, installments and crypto, and lists 130+ currencies accepted. You can also run Shopify Payments alongside an existing third-party provider to add Shop Pay, local payment methods and failed transaction recovery. Shopify Payments is only available to online stores in certain countries and regions, and you must secure your account with two-step authentication to use it.`,
        sources: [SRC.paymentsHelp, SRC.payments],
      },
      {
        id: 'shopify-payments-fees',
        h2: 'What are the Shopify Payments fees?',
        content: `Shopify charges a per-transaction card rate that drops as your plan goes up. These are the US rates printed on the Shopify pricing page, checked on 1 December 2026. Rates differ outside the US, and Shopify lists extra rates for other methods such as PayPal wallet, in-person manual entry and USDC.`,
        table: {
          headers: ['Plan', 'Online standard card rate', 'Online premium card rate', 'In-person card rate', 'Third-party transaction fee'],
          rows: [
            ['Basic', '2.9% + 30¢', '3.5% + 30¢', '2.6% + 10¢', '2%'],
            ['Grow', '2.7% + 30¢', '3.3% + 30¢', '2.5% + 10¢', '1%'],
            ['Advanced', '2.5% + 30¢', '3.1% + 30¢', '2.4% + 10¢', '0.6%'],
            ['Plus', '2.25% + 30¢', '2.95% + 30¢', '2.3% + 10¢', '0.2%'],
          ],
        },
        subsections: [
          {
            h3: 'How the third-party transaction fee works',
            content: `The pricing page states that third-party transaction fees may apply when you use a third-party payment provider instead of Shopify Payments, and that the rate depends on your plan. The Help Center adds that with Shopify Payments you are not charged third-party transaction fees on orders processed through Shopify Payments, Shop Pay and Shop Pay Installments, or on manual methods such as cash on delivery and bank transfers. If you use Shopify Payments alongside a third-party provider, transaction fees apply to orders processed by that provider. Online international cards carry an extra 1%, according to the pricing table.`,
          },
        ],
        sources: [SRC.pricing, SRC.paymentsHelp],
      },
      {
        id: 'how-to-set-up-shopify-payments',
        h2: 'How do you set up Shopify Payments?',
        content: `Shopify's setup guide says you activate Shopify Payments from the Payments page in your Shopify admin. The information you need depends on the country your store is based in, and Shopify lists requirements by country. Plan the following steps:

1. Confirm your country is supported for online sales on Shopify's supported countries list.
2. Turn on two-step authentication for your Shopify account, which Shopify requires.
3. Gather your business details, identity documents and a bank account that meets Shopify's bank account requirements.
4. In the admin, go to Settings, then Payments, and complete the Shopify Payments account setup.
5. Use test mode and Shopify's test cards to place a test order before going live.
6. Set your payout schedule and review fraud settings.

Shopify also notes that some new stores can receive orders before setup is complete, but you must finish setup by the deadline shown in your admin or those orders are canceled.`,
        sources: [SRC.paymentsSetup, SRC.paymentsHelp],
      },
      {
        id: 'shopify-payments-vs-stripe',
        h2: 'Shopify Payments vs Stripe: which should a Shopify store use?',
        content: `Stripe's pricing page, checked on 1 December 2026, lists standard US pricing of 2.9% + 30¢ per successful transaction for domestic cards, with no setup or monthly fees, and extra charges for international cards and currency conversion. That headline card rate matches Shopify's Basic plan online rate.

The bigger difference on Shopify is the third-party transaction fee. If you process orders through a provider other than Shopify Payments, Shopify adds its own fee of 2% on Basic down to 0.2% on Plus, on top of what the provider charges. You also need Shopify Payments to offer Shop Pay and Shop Pay Installments. To compare like for like, run your average order value through our Stripe fee calculator, then add the Shopify fee for your plan.`,
        table: {
          headers: ['Factor', 'Shopify Payments', 'Separate provider such as Stripe'],
          rows: [
            ['Card rate (US, published)', 'From 2.9% + 30¢ on Basic, lower on higher plans', 'Stripe standard: 2.9% + 30¢ for domestic cards'],
            ['Shopify third-party transaction fee', 'None on Shopify Payments orders', '2%, 1%, 0.6% or 0.2% by plan'],
            ['Shop Pay and Shop Pay Installments', 'Available', 'Requires Shopify Payments to be active'],
            ['Where you manage it', 'Shopify admin', 'Provider dashboard plus Shopify'],
          ],
        },
        sources: [SRC.stripe, SRC.pricing, SRC.shopPay],
      },
      {
        id: 'who-shopify-payments-is-for',
        h2: 'Who is Shopify Payments for?',
        content: `For most DTC brands in a supported country, Shopify Payments is the default choice because it avoids the extra transaction fee and unlocks Shop Pay. A separate provider can still make sense if you sell in a country Shopify Payments does not support, sell products a provider handles that Shopify Payments does not, or have negotiated custom rates that beat Shopify's after the third-party fee.

Brands at higher volume often look at plan upgrades because card rates fall on Grow, Advanced and Plus. A Shopify Plus agency can model whether a plan change pays for itself at your order volume. Payment fees are one line in contribution margin, so look at them next to shipping, product cost and ad spend rather than alone.`,
        sources: [SRC.pricing, SRC.paymentsHelp],
      },
    ],
    faqs: [
      { question: 'What are Shopify Payments fees on the Basic plan?', answer: 'Shopify\'s pricing page, checked on 1 December 2026, lists US online standard card rates of 2.9% + 30¢ on Basic, online premium card rates of 3.5% + 30¢, and in-person card rates of 2.6% + 10¢. Online international cards add 1%. Rates vary by country and change over time, so confirm yours on the pricing page and in your admin.' },
      { question: 'Do I pay a transaction fee if I use Shopify Payments?', answer: 'Shopify\'s Help Center says you are not charged third-party transaction fees on orders processed through Shopify Payments, Shop Pay and Shop Pay Installments, or on manual methods like cash on delivery and bank transfers. You still pay the card processing rate for your plan. If you also run a third-party provider, transaction fees apply to orders it processes.' },
      { question: 'Is Shopify Payments cheaper than Stripe?', answer: 'On the US card rate alone they can match: Stripe lists 2.9% + 30¢ for domestic cards and Shopify Basic lists 2.9% + 30¢ online. The difference on Shopify is the third-party transaction fee, which Shopify adds when you use an outside provider: 2% on Basic down to 0.2% on Plus. Higher Shopify plans also have lower card rates.' },
      { question: 'How long does it take to set up Shopify Payments?', answer: 'Shopify does not publish one setup time. You activate it from Settings, Payments in your admin, and the information required depends on your country. You need two-step authentication, business and identity details, and an eligible bank account. Some new stores can take orders before setup is complete, but must finish setup by the deadline shown in the admin.' },
      { question: 'Is Shopify Payments available in every country?', answer: 'No. Shopify\'s Help Center says Shopify Payments is only available to online stores in certain countries and regions, with a separate list for in-person selling. The pricing page also notes that payment options and pricing can differ by business location. Check Shopify\'s supported countries page before you plan your checkout, especially if you are launching outside the US.' },
      { question: 'Can I use Shopify Payments and PayPal together?', answer: 'Yes. Shopify\'s Help Center says you can use Shopify Payments alongside a third-party provider to offer more ways to pay. It also says PayPal transactions are exempt from third-party transaction fees when you use Shopify Payments, with some exceptions that Shopify lists in its help pages. The pricing page shows PayPal wallet rates starting at 3.49% + 49¢.' },
    ],
    related: ['/shopify-agency', '/shopify-plus-agency', '/tools/stripe-fee-calculator', '/glossary/shop-pay', '/compare/shopify-alternatives', '/glossary/contribution-margin'],
    cta: { heading: 'Want a clearer view of your margins?', text: 'Book a free Brand Growth Audit. We look at payment fees, checkout setup, ad spend and store conversion together, so you know which changes will move profit.' },
    term: { name: 'Shopify Payments', alternateName: 'Shopify built-in payment processor', shortDefinition: 'Shopify Payments is Shopify\'s built-in payment processor that lets a store accept cards, wallets and local methods without a separate merchant account, with plan-based card rates and no Shopify third-party transaction fee.' },
  },

  // 3. SHOPIFY COLLECTIVE
  {
    path: '/glossary/shopify-collective',
    kind: 'glossary',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'shopify collective',
    secondaryKeywords: ['what is shopify collective', 'shopify collective supplier', 'shopify collective retailer', 'shopify collective eligibility'],
    titleTag: 'Shopify Collective Explained: How It Works | Brand Scaling',
    metaDescription: 'What Shopify Collective is, how the supplier and retailer sides work, eligibility as published by Shopify, and when it beats dropshipping apps for DTC brands.',
    h1: 'Shopify Collective: How It Works for Suppliers and Retailers',
    eyebrow: 'Glossary: Shopify Collective',
    quickAnswer: {
      question: 'What is Shopify Collective?',
      answer: 'Shopify Collective is a free Shopify app that lets stores sell each other\'s products. Retailers import products from supplier brands on Shopify and sell them without holding inventory. Suppliers share price lists and ship orders directly to customers. A store can be a retailer, a supplier or both, subject to Shopify\'s eligibility rules.',
    },
    intro: `Shopify Collective connects Shopify stores so they can sell each other's products. A retailer adds products from other brands to its own store. A supplier gets its products in front of new customers through those retailers, and ships the orders.

For DTC brands, that opens two plays: widen your catalog without buying stock, or reach new buyers through partner stores. This page covers how both sides work and who is eligible, using Shopify's own pages checked on 1 December 2026. Requirements change, so confirm current rules in Shopify's Help Center before you plan around them.`,
    sections: [
      {
        id: 'what-is-shopify-collective',
        h2: 'What is Shopify Collective?',
        content: `Shopify's Help Center says Shopify Collective lets you connect with other Shopify stores and sell each other's products in Shopify. Retailers import complementary products from suppliers that use Shopify and start selling without inventory costs or commitments. Suppliers get discovered by retailers, create price lists and share products for retailers to sell.

Shopify says Collective is free to use with all Shopify plans, subject to store eligibility, and that there is no minimum store sales requirement. The pricing page lists "Sell and source products with Shopify Collective" as a plan feature. Shopify's product page describes uses such as product collaborations, co-branded drops and curated marketplaces.`,
        sources: [SRC.collectiveHelp, SRC.collective, SRC.pricing],
      },
      {
        id: 'retailer-side',
        h2: 'How does Shopify Collective work for retailers?',
        content: `On the retailer side, you install the Collective retailer app, find suppliers and import their products. Shopify's product page describes the flow this way: at checkout, Collective routes orders directly to your suppliers to fulfill and ship to the customer, and you pay suppliers for the products you sold once they have shipped them. Inventory and pricing sync continuously after import.

A typical retailer setup looks like this:

1. Check your store meets the eligibility requirements in the Collective app.
2. Discover suppliers in the app or invite brands you already know.
3. Accept a supplier's price list and import the products you want.
4. Set retailer policies for how product details sync, so imported listings fit your store.
5. Sell as normal; orders route to the supplier for fulfillment.
6. Track Collective orders and payouts in your Shopify admin.`,
        sources: [SRC.collective, SRC.collectiveHelp],
      },
      {
        id: 'supplier-side',
        h2: 'How does Shopify Collective work for suppliers?',
        content: `Shopify's supplier guide says you can search for retailers, invite them to connect, and share private price lists, or create public price lists that let all eligible retailers import the products you include. Price lists can offer discounted cost prices, so you control the margin a retailer earns.

When a retailer sells your product, you receive an order in your Shopify admin and ship it directly to the customer. Shopify's product page says revenue-sharing is built in, so both parties receive funds when the order is fulfilled. Suppliers get analytics on Collective sales, units sold, return rate and revenue by product, filterable by retailer. Shopify adds that suppliers must be active on the Shop app and meet Shop Merchant Guidelines.`,
        sources: [SRC.collectiveSuppliers, SRC.collective],
      },
      {
        id: 'shopify-collective-eligibility',
        h2: 'Who is eligible for Shopify Collective?',
        content: `Shopify's requirements page, checked on 1 December 2026, lists the following. A store must meet all of them to use every feature; stores that do not see a banner asking them to verify requirements.`,
        table: {
          headers: ['Requirement', 'What Shopify says'],
          rows: [
            ['Plan', 'Store must be on an active Shopify plan; the Pause and Build plan cannot be used'],
            ['Country and currency', 'Based in a supported country with a supported store currency; retailer and supplier must share the same country and currency'],
            ['Shopify Payments', 'Setup complete with active payouts; payout currency must match store currency'],
            ['Tax (UK and EU)', 'Must use Shopify Tax, Basic Tax or a third-party tax app, and verify VAT registration where required'],
            ['Policies', 'Accept Collective Terms of Service and meet trust, safety and fraud requirements, which may include ID verification'],
            ['Network Intelligence', 'Shopify Network Intelligence must be activated'],
          ],
        },
        subsections: [
          {
            h3: 'Supported countries and limits',
            content: `The supported country list includes the United States, Canada, the United Kingdom, Australia, New Zealand, Japan, Singapore, Hong Kong, Mexico and most of Europe. Shopify also lists limits: the app does not support digital products or gift cards, and cannot be used with Managed Markets, pickup in store or metafields. It is compatible with product bundles, retailer subscriptions and Shopify Flow.`,
          },
        ],
        sources: [SRC.collectiveReqs, SRC.collective],
      },
      {
        id: 'collective-vs-dropshipping-apps',
        h2: 'Shopify Collective vs dropshipping apps: who is it for?',
        content: `The main alternative is a dropshipping app from the Shopify App Store. Shopify's own Help Center frames the difference: with Collective you choose suppliers and import specific brands, earning a margin with no upfront inventory cost, while dropshipping apps connect you with third-party suppliers that fulfill orders directly.

In practice, Collective suits brands that want to sell other Shopify brands' products, under those brands' names, with synced inventory. It fits curated multi-brand stores, complementary cross-sells and collaboration drops. Generic dropshipping apps suit stores sourcing unbranded products from wider supplier networks. For a DTC brand running paid ads, Collective products can raise average order value through bundles and cross-sells, as long as the supplier's shipping times match what your ads promise. A Shopify agency can help you test whether added products lift order value or just dilute your best sellers.`,
        sources: [SRC.collectiveHelp, SRC.collectiveReqs],
      },
    ],
    faqs: [
      { question: 'Is Shopify Collective free?', answer: 'Shopify says Collective is free to use with all Shopify plans, subject to store eligibility, and its product page says there are no setup fees. Retailers pay suppliers the cost price set in the supplier\'s price list for products they sell. Normal Shopify Payments processing fees still apply to the retailer\'s orders, based on the store\'s plan, as of 1 December 2026.' },
      { question: 'Can I be both a retailer and a supplier on Shopify Collective?', answer: 'Yes. Shopify\'s Help Center says your business can be both a supplier and a retailer, and the product page describes separate retailer and supplier apps that you can mix and match. A brand might import complementary products from partners while also letting other stores sell its own products, as long as it meets the eligibility rules for each side.' },
      { question: 'Do I need Shopify Payments to use Shopify Collective?', answer: 'Yes. Shopify\'s requirements page says you need to complete Shopify Payments setup with active payouts, and the payout currency must match your store currency. If you are ineligible only because Shopify Payments is not set up, Shopify says you can still import products from individual product pages, but they stay in draft with zero inventory until setup is done.' },
      { question: 'Can a US retailer sell products from a UK supplier on Collective?', answer: 'Not under the rules Shopify published on 1 December 2026. The requirements page says a retailer\'s store must be in the same country as the supplier\'s store and use the same currency to connect. Shopify also notes that a store\'s currency does not have to match its home country, so check the exact rules in the Help Center for your setup.' },
      { question: 'Who ships Shopify Collective orders?', answer: 'The supplier does. Shopify says that when a retailer makes a sale containing a supplier\'s products, the supplier receives an order in its Shopify admin and ships directly to the customer. Shipping costs can be calculated at checkout from supplier rates based on weight and location. Retailers set rules for returns and refunds, according to the product page.' },
    ],
    related: ['/shopify-agency', '/for/dropshipping', '/blog/shopify-dropshipping-apps', '/glossary/shopify-payments', '/glossary/aov', '/compare/shopify-alternatives'],
    cta: { heading: 'Thinking about adding partner products?', text: 'Book a free Brand Growth Audit. We look at your catalog, order value and ad economics and tell you whether Collective products are likely to help or distract.' },
    term: { name: 'Shopify Collective', alternateName: 'Shopify Collective app', shortDefinition: 'Shopify Collective is a free Shopify app that lets eligible stores sell each other\'s products: retailers import supplier products without holding inventory, and suppliers ship the orders directly to customers.' },
  },

  // 4. SHOPIFY CAPITAL
  {
    path: '/glossary/shopify-capital',
    kind: 'glossary',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'shopify capital',
    secondaryKeywords: ['shopify capital eligibility', 'shopify capital repayment', 'how does shopify capital work', 'shopify capital loan'],
    titleTag: 'Shopify Capital: How It Works and Repayment | Brand Scaling',
    metaDescription: 'How Shopify Capital works: eligibility, application, fee structures and repayment from daily sales as published by Shopify. General information, not advice.',
    h1: 'Shopify Capital: How It Works, Eligibility and Repayment',
    eyebrow: 'Glossary: Shopify Capital',
    quickAnswer: {
      question: 'What is Shopify Capital?',
      answer: 'Shopify Capital is Shopify\'s financing program for eligible stores. It offers loans or merchant cash advances, depending on country, based on your store\'s sales history on Shopify. In the United States, loans are repaid automatically as a fixed percentage of daily sales, within a maximum term of 18 months, with two minimum payment checkpoints along the way.',
    },
    intro: `Shopify Capital is funding offered inside the Shopify admin to stores that Shopify's model selects. You do not apply cold. Shopify invites eligible stores, and repayment comes out of your daily sales.

This page explains how Shopify Capital works, who is eligible, and how repayment works, using Shopify's own pages checked on 1 December 2026. It is general information only and is not legal or financial advice. Funding terms vary by business and country, offers are never guaranteed, and you should read your agreement carefully and speak to a qualified advisor before you borrow.`,
    sections: [
      {
        id: 'what-is-shopify-capital',
        h2: 'What is Shopify Capital?',
        content: `Shopify's Help Center describes Shopify Capital as a financing program that offers merchant cash advances and loans to eligible businesses, based on the store's location, history, and use of the Shopify platform. Shopify suggests uses such as inventory, marketing campaigns, retail space or hiring.

The type of funding depends on where your business is based. Shopify's marketing page says all loans through Shopify Capital in the United States are issued by WebBank. It also states funding can arrive in as little as two business days if approved, and that there are no credit checks and no impact on your personal credit score.`,
        table: {
          headers: ['Business location', 'Funding type (as published)'],
          rows: [
            ['United States, Canada, Australia, France, Germany', 'Loans'],
            ['United Kingdom, Ireland, Netherlands, Spain', 'Merchant cash advance'],
          ],
        },
        sources: [SRC.capitalHelp, SRC.capitalElig, SRC.capital],
      },
      {
        id: 'shopify-capital-eligibility',
        h2: 'Who is eligible for Shopify Capital?',
        content: `Shopify says eligibility is evaluated automatically and continually. If you are eligible, you get an email and a message on the Finance page of your admin. If you have no offer, your store is currently ineligible. Shopify's eligibility page, checked on 1 December 2026, lists factors including:`,
        list: [
          'Activity: an active Shopify plan and at least three months of operation, or a first sale more than three months ago.',
          'Sales performance: sales volume, sales days, order count and orders shipped are the main drivers of offer size.',
          'Customer engagement, platform engagement and how long the store has been on Shopify.',
          'Chargebacks, disputes, return frequency, reserves and failed debits.',
          'Payment provider and payout cadence; in some locations Shopify Payments is mandatory.',
          'Country and currency, a local bank account, and a business representative living in the same country.',
          'Compliance with Shopify\'s Terms of Service, and no prohibited products.',
        ],
        subsections: [
          {
            h3: 'Businesses that are excluded',
            content: `Shopify says business entities operating as trusts and partnerships are not supported, stores listed on or recently sold through Shopify Exchange are ineligible, and stores in certain industries such as cannabis and drug paraphernalia are ineligible regardless of local law.`,
          },
        ],
        sources: [SRC.capitalElig, SRC.capital],
      },
      {
        id: 'how-shopify-capital-works',
        h2: 'How does Shopify Capital work, step by step?',
        content: `Shopify's US loan guide outlines the process:

1. Open Finance, then Capital in your Shopify admin to see any offers.
2. Choose a fee structure (monthly fee or fixed fee) and an offer, or enter a custom amount within what is offered.
3. Verify your identity and business details, and read the Merchant Loan Agreement and financial disclosures.
4. Submit the application. Shopify says reviews usually take 1 to 3 business days but can take longer, and the amount may be revised down.
5. If approved, funds go to your business bank account, and daily repayments start within two business days.

Shopify notes that you cannot change the offer amount after applying, and that an offer to apply can expire or change without notice.`,
        sources: [SRC.capitalUS, SRC.capitalElig],
      },
      {
        id: 'shopify-capital-repayment',
        h2: 'How is Shopify Capital repaid?',
        content: `In the United States, Shopify says you repay the total payment amount, which is the loan amount plus a borrowing cost, through a fixed percentage of daily sales. No payment is taken on days with no sales. Daily sales include your online store, retail, sales channels and apps such as Shopify Collective, and use the full transaction amount including shipping and taxes, even if an order is later refunded.

The maximum term is 18 months. New loans also have two minimum payment checkpoints: 30% of the total loan by the 6-month mark and 60% of the total payment amount by the 12-month mark. Missing them may be an event of default. Shopify also says the US loan agreement includes a security interest in business assets, so it is a secured loan. You can make manual payments, but paying early does not reduce the cost of funds.`,
        table: {
          headers: ['Fee structure (US)', 'How the cost works', 'Shopify\'s published example'],
          rows: [
            ['Monthly fee', 'A fixed dollar fee each month you have a balance, so faster repayment costs less', '$100,000 at $1,400 a month: $4,200 if repaid in 3 months, $15,400 over 11 months'],
            ['Fixed fee', 'One fee set as a percentage of the loan, the same however long repayment takes', '$100,000 at a 13% fee: $13,000 whether repaid in 3 or 11 months'],
          ],
        },
        sources: [SRC.capitalUS, SRC.capital],
      },
      {
        id: 'capital-vs-alternatives',
        h2: 'Shopify Capital vs a traditional business loan: who is it for?',
        content: `The usual comparison is a bank loan or line of credit. Shopify's pitch is speed and convenience: no credit check, an application inside the admin, and repayment that rises and falls with sales. The trade-offs are that you need an invitation, the offer size is set by Shopify's model, the cost is a fee rather than an interest rate you can easily compare, and repayment takes a share of revenue every sales day.

There are also platform ties. Shopify says that while you have Capital funding through Shopify Payments, you cannot deactivate Shopify Payments or switch your primary gateway until it is repaid.

Capital is most often considered by established stores with steady sales that need cash for inventory or a planned ad push. Before using borrowed money for ads, know your break-even ROAS and contribution margin so the repayment percentage does not eat the profit the spend creates. This is general information, not financial advice.`,
        sources: [SRC.capitalElig, SRC.capital],
      },
    ],
    faqs: [
      { question: 'How do I know if I qualify for Shopify Capital?', answer: 'Shopify says you will receive an email and see a message on the Finance page of your admin if your store is eligible. If there is no offer, your store is currently ineligible. Eligibility is reviewed automatically and depends on factors such as sales, time on Shopify, disputes and your country. You cannot request an offer outside that process.' },
      { question: 'Does Shopify Capital check my credit?', answer: 'Shopify\'s Capital page, checked on 1 December 2026, says there are no credit checks and no impact on your personal credit score, and that the information you provide to apply will not be used for a credit check. You still verify identity and business details. This is general information, not financial advice, so read your own agreement before applying.' },
      { question: 'What happens if my sales slow down during repayment?', answer: 'Repayments are a percentage of daily sales, so they fall when sales fall. However, Shopify\'s US guide says new loans have minimum payments of 30% by month 6 and 60% by month 12, and must be repaid within 18 months. If you fall behind, Shopify suggests manual payments, as missing thresholds may be an event of default.' },
      { question: 'Can I pay off Shopify Capital early?', answer: 'Yes. Shopify\'s US guide says you can make a manual payment of any amount over $1 or pay the full remaining balance from the Capital page. It also notes that paying off your balance does not change the cost of funds. With a monthly fee structure, ending the balance sooner stops further monthly fees; with a fixed fee, the fee stays the same.' },
      { question: 'Which countries offer Shopify Capital?', answer: 'Shopify\'s Help Center, checked on 1 December 2026, lists Australia, Canada, France, Germany, Ireland, the Netherlands, Spain, the United Kingdom and the United States. Loans are offered in some countries and merchant cash advances in others. Your principal place of business and bank account must be in that country. Shopify\'s marketing page may list fewer countries.' },
      { question: 'Can I switch payment providers while I have Shopify Capital?', answer: 'Shopify says that if you use Shopify Payments when you receive funding, you cannot deactivate Shopify Payments, and switching your primary gateway is restricted, until the total amount owed is repaid. If you use a third-party provider, Shopify says you can change gateway at any time. Check your own agreement, as this is general information only.' },
    ],
    related: ['/shopify-agency', '/growth', '/tools/break-even-roas-calculator', '/glossary/contribution-margin', '/blog/ecommerce-profit-margin', '/glossary/shopify-payments'],
    cta: { heading: 'Planning to fund growth with ad spend?', text: 'Book a free Brand Growth Audit. We map your margins, break-even ROAS and creative pipeline so you can see what spend your business can support before you borrow.' },
    term: { name: 'Shopify Capital', alternateName: 'Shopify Capital funding', shortDefinition: 'Shopify Capital is Shopify\'s financing program that offers eligible stores loans or merchant cash advances, repaid as a percentage of daily sales; in the US the maximum term is 18 months.' },
  },

  // 5. SHOPIFY FLOW
  {
    path: '/glossary/shopify-flow',
    kind: 'glossary',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'shopify flow',
    secondaryKeywords: ['what is shopify flow', 'shopify flow triggers', 'shopify flow examples', 'shopify flow plans'],
    titleTag: 'Shopify Flow: Triggers, Actions and Examples | Brand Scaling',
    metaDescription: 'What Shopify Flow is, how triggers, conditions and actions work, plan availability as published, and example workflows that save DTC teams time.',
    h1: 'Shopify Flow: Triggers, Conditions, Actions and DTC Examples',
    eyebrow: 'Glossary: Shopify Flow',
    quickAnswer: {
      question: 'What is Shopify Flow?',
      answer: 'Shopify Flow is a free Shopify automation app. You build workflows from a trigger (an event such as a new order), conditions (rules such as order total over a set amount) and actions (such as tagging a customer or holding fulfillment). Shopify says it is available on the Basic, Grow, Advanced and Plus plans.',
    },
    intro: `Shopify Flow is Shopify's no-code automation tool. It watches your store for events and runs a set of steps when they happen, so tagging, hiding sold out products, flagging risky orders and alerting your team stop being manual jobs.

This page covers what Shopify Flow is, how triggers, conditions and actions fit together, which plans include it, and example workflows that fit a DTC brand. Shopify facts were checked on 1 December 2026 on shopify.com and help.shopify.com. Features and plan limits change, so confirm in Shopify's Help Center before you build around them.`,
    sections: [
      {
        id: 'what-is-shopify-flow',
        h2: 'What is Shopify Flow?',
        content: `Shopify's Help Center calls Shopify Flow an ecommerce automation platform that automates tasks and processes within your store and across your apps. Flow monitors your store for events and lets you create a sequence of actions taken in response. You install the free Shopify Flow app from the Shopify App Store, then open it in your admin. Staff need Flow permissions to access it and turn on workflows.

Shopify also offers pre-built templates for common tasks, and scheduled workflows that run at a time you choose rather than waiting for an event. Shopify says Flow is only available in English.`,
        sources: [SRC.flowHelp, SRC.flow],
      },
      {
        id: 'triggers-conditions-actions',
        h2: 'How do Shopify Flow triggers, conditions and actions work?',
        content: `Every workflow is built from the same blocks. Shopify's Flow reference, checked on 1 December 2026, defines them like this:`,
        table: {
          headers: ['Component', 'What it does', 'Shopify\'s example'],
          rows: [
            ['Trigger', 'The event that starts a workflow: something in your store, a specific date and time, or an event in a third-party app', 'A new order is created'],
            ['Condition', 'Decides whether an action runs, by checking the trigger and related orders, products or customers', 'Total paid is over $200 USD'],
            ['Action', 'Makes a change in your store, affects workflow data, or works with an external app or service', 'Add order tags, remove customer tags, hold fulfillment orders, send emails or HTTP requests'],
            ['Connector', 'Actions Flow provides for third-party services', 'Send a Slack message or add a row to Google Sheets'],
          ],
        },
        subsections: [
          {
            h3: 'A note on data',
            content: `Shopify says actions need data from the trigger or a Get data action. If you pair a Customer created trigger with an Add order tags action, the workflow fails with a missing data error because there is no order in it. Actions use the GraphQL Admin API, and a Send Admin API request action can use most mutations, including ones not yet available as standard actions.`,
          },
        ],
        sources: [SRC.flowRef, SRC.flowActions],
      },
      {
        id: 'shopify-flow-examples',
        h2: 'What are good Shopify Flow examples for DTC brands?',
        content: `Shopify's Flow page lists inventory management, fraud prevention, loyalty and fulfillment management as core uses. These workflows fit a brand running paid ads, because they protect ad spend and free the team from routine checks:`,
        list: [
          'Pause the waste: when a product goes out of stock, unpublish it and send a Slack message or email so the team can pause ads pointing to it. Shopify lists this exact example.',
          'VIP tagging: when an order is placed and the total is $500 or more, tag the customer as VIP, then use that tag for email segments. This mirrors Shopify\'s own loyalty example.',
          'Fraud review: send an email to review any unusually large order before fulfillment, as in Shopify\'s example of orders over $5,000.',
          'Second purchase thank you: award loyalty points and send a thank you message after a customer\'s second order, another Shopify example.',
          'Negative review alert: open a support ticket and post to Slack when a negative review comes in, if your review app connects to Flow.',
          'Low stock reorder: alert purchasing when inventory falls below a threshold so best sellers stay in stock during a scaling push.',
        ],
        sources: [SRC.flow],
      },
      {
        id: 'build-first-workflow',
        h2: 'How do you build your first Shopify Flow workflow?',
        content: `Start with one painful manual task, not a big system. A simple path:

1. Install Shopify Flow from the Shopify App Store and confirm staff permissions.
2. Browse Flow's templates and pick the one closest to your task.
3. Set the trigger, for example Order created.
4. Add a condition that narrows it, for example order total or a product tag.
5. Add the action, such as tag the customer, hold fulfillment or send an internal email.
6. Turn the workflow on, then watch the next few matching orders or events to confirm it fires when expected.

Name workflows clearly and keep a short list of what each one does. Stores often end up with dozens, and unnamed workflows that tag customers can quietly change email segments months later.`,
        sources: [SRC.flowHelp, SRC.flow],
      },
      {
        id: 'shopify-flow-plans',
        h2: 'Which Shopify plans include Flow, and who is it for?',
        content: `Shopify's Help Center says Shopify Flow is a free app on the Basic, Grow, Advanced and Plus plans, with most features on every plan. Shopify's Flow page adds that it is available to businesses in all countries on those plans. Some features differ by plan, and usage limits follow each plan's API limits.`,
        table: {
          headers: ['Plan', 'Flow access (as published)'],
          rows: [
            ['Basic', 'Flow app, core triggers, conditions and actions'],
            ['Grow and Advanced', 'Everything on Basic plus the Send HTTP Request action'],
            ['Plus', 'Everything above plus tasks created by custom partner apps'],
          ],
        },
        subsections: [
          {
            h3: 'Flow vs third-party automation tools',
            content: `The main alternative is a general automation tool or an app with its own built-in rules. Flow's advantage is that it runs inside Shopify, reads Shopify data directly and costs nothing extra. External tools can reach more outside services. Many brands use Flow for store operations and their email platform for customer messaging. Flow suits any Shopify brand with repeat manual tasks; larger teams on Plus get the most from it, which is where a Shopify Plus agency often helps map workflows across apps.`,
          },
        ],
        sources: [SRC.flowHelp, SRC.flow],
      },
    ],
    faqs: [
      { question: 'Is Shopify Flow free?', answer: 'Yes. Shopify\'s Help Center, checked on 1 December 2026, describes Shopify Flow as a free app available on the Basic, Grow, Advanced and Plus plans. You install it from the Shopify App Store. Some features depend on your plan, such as the Send HTTP Request action on Grow and above, and usage limits follow the API limits of your plan.' },
      { question: 'What is a trigger in Shopify Flow?', answer: 'A trigger is the event that starts a workflow. Shopify\'s Flow reference says it can be an internal Shopify event such as a new order, a specific date and time for scheduled workflows, or an event in a third-party app. Each trigger comes with a list of related actions you can use, based on the data the trigger brings into the workflow.' },
      { question: 'Can Shopify Flow send Slack messages or emails?', answer: 'Yes. Shopify\'s Flow reference lists connectors that send Slack messages or add rows to Google Sheets, and actions that send emails or HTTP requests to external services. Shopify\'s own example unpublishes an out of stock product and sends a Slack message or email so the marketing team can pause advertising. Third-party apps can add their own triggers and actions.' },
      { question: 'Do I need Shopify Plus to use Shopify Flow?', answer: 'No. Shopify says Flow is available on Basic, Grow, Advanced and Plus as of 1 December 2026. Plus stores get extra options, including tasks created by custom partner apps, and higher usage limits that follow Plus API limits. Grow and Advanced stores can use the Send HTTP Request action, which Basic stores cannot, according to the Help Center.' },
      { question: 'Why did my Shopify Flow workflow not run?', answer: 'A common cause, according to Shopify\'s actions guide, is missing data: an action needs data the trigger does not provide, such as an order action after a customer trigger. Confirm the workflow is turned on, check that the trigger and actions use the same type of data, and make sure the staff member has Flow permissions. Conditions that are too narrow can also stop actions from firing.' },
    ],
    related: ['/shopify-plus-agency', '/shopify-agency', '/klaviyo-email-sms-agency', '/glossary/shopify-collective', '/glossary/ltv', '/blog/ecommerce-email-flows'],
    cta: { heading: 'Want your store to run with less manual work?', text: 'Book a free Brand Growth Audit. We review your Shopify setup, ad spend and retention and point out the workflows that would save time or protect revenue first.' },
    term: { name: 'Shopify Flow', alternateName: 'Shopify Flow automation app', shortDefinition: 'Shopify Flow is a free Shopify app for no-code automation, where workflows run actions in your store or other apps when a trigger fires and set conditions are met.' },
  },
];
