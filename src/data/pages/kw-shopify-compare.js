// Shopify and Etsy comparison pages, plus the PageFly review (keyword plan 1 December 2026).
// Third-party prices and terms were read on each company's own website on 1 December 2026.
// Wix, BigCommerce, WooCommerce, Big Cartel and Faire sites could not be reached, so no prices are quoted for them.

const SHOPIFY_PRICING = { href: 'https://www.shopify.com/pricing', text: 'Shopify pricing page (checked 1 December 2026)' };
const SHOPIFY_TRIAL = { href: 'https://www.shopify.com/free-trial', text: 'Shopify free trial page (checked 1 December 2026)' };
const SHOPIFY_TRIAL_HELP = { href: 'https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/free-trial', text: 'Shopify Help Center: Trying Shopify with a free trial (checked 1 December 2026)' };
const SQUARESPACE_PRICING = { href: 'https://www.squarespace.com/pricing', text: 'Squarespace pricing page (checked 1 December 2026)' };
const ETSY_FEES = { href: 'https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy', text: 'Etsy Help: What are the Fees and Taxes for Selling on Etsy? (checked 1 December 2026)' };
const ETSY_PROCESSING = { href: 'https://help.etsy.com/hc/en-us/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy', text: 'Etsy Help: What are Payment Processing Fees for Selling on Etsy? (checked 1 December 2026)' };
const AMAZON_PRICING = { href: 'https://sell.amazon.com/pricing', text: 'Amazon Sell: selling plans and referral fees (checked 1 December 2026)' };
const AMAZON_HANDMADE = { href: 'https://sell.amazon.com/programs/handmade', text: 'Amazon Sell: Amazon Handmade (checked 1 December 2026)' };
const EBAY_FEES = { href: 'https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4364', text: 'eBay Help: Selling fees (checked 1 December 2026)' };
const PAGEFLY_PRICING = { href: 'https://pagefly.io/pages/pricing', text: 'PageFly pricing page (checked 1 December 2026)' };
const PAGEFLY_HOME = { href: 'https://pagefly.io/', text: 'PageFly website (checked 1 December 2026)' };
const PAGEFLY_APP = { href: 'https://apps.shopify.com/pagefly', text: 'PageFly listing on the Shopify App Store (checked 1 December 2026)' };

export default [
  // 1. Shopify free trial
  {
    path: '/shopify-free-trial',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'shopify free trial',
    secondaryKeywords: ['shopify pricing', 'shopify trial length', 'what happens after the shopify free trial'],
    titleTag: 'Shopify Free Trial: Length, Pricing, Setup | Brand Scaling',
    metaDescription: 'Shopify free trial terms as published today: trial length, the $1 offer, plan prices, what happens when it ends and what to set up before it runs out.',
    h1: 'Shopify Free Trial: How Long It Lasts and What to Do With It',
    eyebrow: 'Shopify free trial',
    quickAnswer: {
      question: 'How long is the Shopify free trial?',
      answer: `On 1 December 2026, Shopify's pricing page offered a 3-day free trial with no credit card required, followed by $1 a month for the first 3 months on most plans. After that you pay the standard plan price. Shopify says trial length and offers can vary, so check shopify.com before you sign up.`
    },
    intro: `The Shopify free trial is short, so the brands that get the most from it plan the days before they sign up. This page sets out the trial terms exactly as Shopify published them when we checked on 1 December 2026, what the plans cost after the trial, what happens to your store when the trial ends, and a setup order that gets a store close to launch inside the window.

Brand Scaling is a Shopify agency and DTC marketing agency in New York. We are not a Shopify affiliate and there are no affiliate links on this page. Shopify changes its trial offers and prices from time to time, and its help center says they can vary by store location, so treat the figures below as a snapshot and confirm them on shopify.com on the day you sign up.`,
    sections: [
      {
        id: 'trial-terms',
        h2: 'How long is the Shopify free trial, and what does it include?',
        content: `When we checked on 1 December 2026, the Shopify pricing page said: "Try 3 days free, then $1/month for 3 months." The pricing FAQ adds that the trial needs no credit card, and that after the trial "most plans start at just $1 per month for the first 3 months, then switch to standard monthly pricing." The Shopify Plus card on the same page offered a separate "Try for $399" option.

Shopify's help center says the free trial lets you test the Basic, Grow and Advanced plans, and that some stores may also be eligible for a Shopify Plus trial. It also says the trial begins when you first sign up, not when you start working on the store, and that the length of the trial can vary. To see the exact length and any promotion available to you, Shopify tells you to enter your email on its free trial page.

One exception is worth knowing. The help center says stores created with an AI tool, such as the Stripe Projects CLI, or with a "vibe code partner" start with a free trial that is currently 4 months. That applies only to stores created that way.`,
        table: {
          headers: ['Trial term', 'What Shopify published (checked 1 December 2026)'],
          rows: [
            ['Free trial length', '3 days on the pricing page; Shopify says length can vary'],
            ['Credit card to start', 'Not required'],
            ['Offer after the trial', '$1 a month for the first 3 months on most plans'],
            ['Plans you can test', 'Basic, Grow and Advanced; some stores can trial Shopify Plus'],
            ['Can the trial be extended?', 'No. Shopify says it does not extend or reset free trials or promotional pricing'],
            ['Stores made with an AI tool or vibe code partner', 'Free trial currently 4 months']
          ]
        },
        sources: [SHOPIFY_PRICING, SHOPIFY_TRIAL, SHOPIFY_TRIAL_HELP]
      },
      {
        id: 'shopify-pricing',
        h2: 'What does Shopify cost after the free trial?',
        content: `After the trial and any promotional period, you pay the standard price of the plan you chose. These are the prices shown in US dollars on the Shopify pricing page on 1 December 2026. Yearly billing is charged upfront and works out cheaper per month than paying monthly.

Shopify also lists card rates for Shopify Payments by plan, and a third-party transaction fee if you use a payment provider other than Shopify Payments. The pricing FAQ says there are no setup fees on any plan. Apps, themes, domains and shipping labels are separate costs, so budget for them on top of the plan.`,
        table: {
          headers: ['Plan', 'Paid monthly', 'Paid yearly (per month)', 'Online card rate from', 'Third-party transaction fee'],
          rows: [
            ['Basic', '$39', '$29', '2.9% + 30¢', '2%'],
            ['Grow', '$105', '$79', '2.7% + 30¢', '1%'],
            ['Advanced', '$399', '$299', '2.5% + 30¢', '0.6%'],
            ['Plus', 'Starts at $2,300', 'Not listed', '2.25% + 30¢', '0.2%']
          ]
        },
        subsections: [
          {
            h3: 'Other items on the pricing page',
            content: `Shopify listed a POS Pro add-on at $89 a month per location for physical stores, and an "Agentic" option at $0 a month for selling in AI channels, where you pay only when you make a sale. Every plan also showed a "1% back on all sales" subscription credit, capped at different amounts per plan. Read the terms on Shopify's page before counting on any credit.`
          }
        ],
        sources: [SHOPIFY_PRICING]
      },
      {
        id: 'after-the-trial',
        h2: 'What happens after the Shopify free trial ends?',
        content: `Shopify's help center is clear on this. If you do not pick a paid plan by the end of the trial, your store is frozen until you choose one. Nothing you built is lost when you do pick a plan: products, designs and settings carry over.

If you choose a plan during the trial, billing starts only when the trial ends. You can switch plans during the trial and the new plan takes effect immediately. Charges from apps you install during the trial appear on your next Shopify bill, so a trial is not a free way to test paid apps.

To cancel during the trial without choosing a plan, you do not need to do anything; the account is frozen. If you already chose a plan, you must deactivate the store yourself to avoid being charged. Shopify also says charges made during a promotional pricing period are not refunded if you deactivate during it.`,
        list: [
          'Trial ends, no plan chosen: store is frozen until you pick a plan.',
          'Plan chosen during the trial: billing starts when the trial ends.',
          'Promotional period ends: you move to the standard price of your plan.',
          'Apps added during the trial: charges appear on your next bill.',
          'Want to stop: deactivate the store; promo charges are not refunded.'
        ],
        sources: [SHOPIFY_TRIAL_HELP]
      },
      {
        id: 'setup-plan',
        h2: 'What should you set up during the Shopify free trial?',
        content: `A short trial rewards preparation. Gather product photos, descriptions, prices, shipping rates and your logo before you sign up, then use the trial days for the work only the platform can do. Shopify's help center notes that a trial store starts in private mode or with checkout inactive, and that you need a payment provider set up before you can take orders.`,
        list: [
          '1. Before signing up, write product titles, descriptions and prices in a spreadsheet and collect photos.',
          '2. Day one: choose a free theme, set brand colors and fonts, and add your logo.',
          '3. Add products and group them into collections.',
          '4. Set up Shopify Payments or check that your preferred payment provider is supported.',
          '5. Configure shipping zones, rates and tax settings.',
          '6. Write the policy pages: refunds, shipping, privacy and terms.',
          '7. Connect your domain and install only the apps you will use at launch, such as reviews and email.',
          '8. Install the Meta and Google channel apps so your pixel and product catalog are ready before the first ad.',
          '9. Place a test order, then choose a plan when you are ready to open checkout.'
        ]
      },
      {
        id: 'which-plan',
        h2: 'Which Shopify plan should you choose after the trial?',
        content: `Most new DTC brands start on Basic. It includes the online store, checkout and the core selling tools, and the gap to Grow is mainly lower card rates and staff accounts. Move up when the saving on card rates or the need for staff accounts pays for the higher fee.

A simple test: multiply your expected monthly online sales by the difference in card rates between two plans. If that saving is larger than the difference in plan price, the higher plan pays for itself. Shopify Plus is for brands with complex needs such as custom checkout, many staff, B2B catalogs or multiple stores; our Shopify Plus agency page covers when that step makes sense.`,
        table: {
          headers: ['If you are', 'Start with', 'Why'],
          rows: [
            ['Launching your first product', 'Basic', 'Lowest fixed cost while you test demand'],
            ['A small team with steady sales', 'Grow', 'Staff accounts and lower card rates'],
            ['Selling across several countries', 'Advanced', 'Regional store settings and more staff accounts'],
            ['A large or complex brand', 'Plus', 'Custom checkout, B2B and priority support']
          ]
        }
      },
      {
        id: 'shopify-vs-others-trial',
        h2: 'How does the Shopify trial compare with other platforms?',
        content: `Squarespace's pricing page offered 14 days free when we checked on 1 December 2026, which is longer than Shopify's 3 days but without Shopify's $1 a month follow-on offer. Squarespace's plans ran from $25 a month paid monthly for Basic to $139 for Advanced. Its Basic plan charged a 2% online store transaction fee; higher plans showed none.

WooCommerce is a free WordPress plugin, so there is no trial in the same sense; you pay for hosting, plugins and development instead. For the full picture, read our pages on Shopify vs Squarespace, Shopify vs WooCommerce and Shopify alternatives.`,
        sources: [SQUARESPACE_PRICING]
      },
      {
        id: 'who-for',
        h2: 'Who is the Shopify free trial for?',
        content: `The trial suits anyone who wants to test the Shopify admin, themes and checkout before paying. It is most useful for founders who already have products, photos and copy ready, because three days is enough to build a store but not to plan one.

If you are moving an existing store with traffic and ad history, a trial is a fine place to build, but plan redirects and tracking before launch. A Shopify agency or Shopify migration agency can map URLs and rebuild Meta and Google tracking so you do not lose sales or rankings on switch day.`
      }
    ],
    faqs: [
      { question: 'Is the Shopify free trial really free?', answer: `Yes. When we checked on 1 December 2026, Shopify said the trial needs no credit card. You only pay once you choose a plan, and billing starts after the trial ends. App charges you add during the trial appear on your next bill, so avoid paid apps you do not need yet.` },
      { question: 'Can I extend the Shopify free trial?', answer: `No. Shopify's help center says it is not possible to extend the free trial and that Shopify does not extend or reset free trials or promotional pricing. If you need more time, prepare your products, photos and copy before you sign up so the trial days go on building the store.` },
      { question: 'What happens to my store if I do not pick a plan?', answer: `Shopify says the store is frozen until you choose a paid plan. Your work is kept: products, designs and settings carry over when you pick a plan. If you decide not to continue and never chose a plan during the trial, Shopify says no further action is needed.` },
      { question: 'Can I sell during the Shopify free trial?', answer: `A trial store starts in private mode or with checkout inactive, according to Shopify's help center. To take orders you need a payment provider set up and, for online checkout, a paid plan. Choosing a plan during the trial does not shorten it; billing still starts when the trial ends.` },
      { question: 'How much is Shopify per month after the $1 offer?', answer: `On 1 December 2026 Shopify listed Basic at $39 a month paid monthly or $29 a month paid yearly, Grow at $105 or $79, Advanced at $399 or $299, and Plus from $2,300 a month. Prices can vary by location, so check Shopify's pricing page before choosing.` },
      { question: 'Does Brand Scaling earn a commission if I sign up for Shopify?', answer: `No. This page has no affiliate links and we do not earn anything if you start a Shopify trial. We are a Shopify agency and DTC marketing agency; we earn money from client work, which is quoted as a monthly fee after a free Brand Growth Audit, plus ad spend.` }
    ],
    related: ['/shopify-agency', '/compare/shopify-alternatives', '/compare/shopify-vs-squarespace', '/glossary/shopify-terms', '/blog/free-shopify-themes', '/blog/how-to-start-an-ecommerce-business'],
    cta: {
      heading: 'Building a Shopify store to run ads to?',
      text: 'Book a free Brand Growth Audit. We check your store, tracking and offer before you spend on ads and tell you what to fix first.'
    }
  },

  // 2. Shopify alternatives
  {
    path: '/compare/shopify-alternatives',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'shopify alternatives',
    secondaryKeywords: ['best shopify alternatives', 'shopify alternatives for small business', 'cheaper alternative to shopify', 'woocommerce vs bigcommerce vs shopify'],
    titleTag: 'Shopify Alternatives for DTC Brands | Brand Scaling',
    metaDescription: 'Shopify alternatives compared for DTC brands: WooCommerce, BigCommerce, Squarespace, Wix, Etsy and Amazon, who each suits and where Shopify still wins.',
    h1: 'Shopify Alternatives: Which Platform Fits Your Brand?',
    eyebrow: 'Shopify alternatives',
    quickAnswer: {
      question: 'What are the best Shopify alternatives?',
      answer: `The main Shopify alternatives are WooCommerce for full code control on WordPress, BigCommerce for built-in features and B2B, Squarespace and Wix for design-led sites with a smaller catalog, and marketplaces like Etsy and Amazon for built-in buyers. For a brand that grows through paid ads, Shopify usually stays the simplest choice.`
    },
    intro: `People look for Shopify alternatives for three reasons: cost, control, or a different way of finding customers. Each alternative solves one of those and gives something else up. This page compares the platforms we are asked about most, from the point of view of a direct to consumer brand that plans to run Meta, TikTok or Google ads.

We checked each vendor's own website on 1 December 2026. Where the site was reachable we quote its published prices or fees. WooCommerce, BigCommerce and Wix could not be reached from our checks that day, so we describe them without prices; check their own pricing pages before deciding. Brand Scaling is a Shopify agency and does not earn commissions from any platform named here.`,
    sections: [
      {
        id: 'overview',
        h2: 'What are the main Shopify alternatives, and who is each for?',
        content: `The table sums up each option. Hosted builders like Squarespace and Wix are closest to Shopify in how they work. WooCommerce trades convenience for control. Marketplaces are a different model: you rent space in someone else's store and their customers.`,
        table: {
          headers: ['Platform', 'Type', 'Best for', 'Main trade-off'],
          rows: [
            ['WooCommerce', 'Free open-source plugin for WordPress', 'Teams with a developer and a WordPress content site', 'You run hosting, security and updates'],
            ['BigCommerce', 'Hosted ecommerce platform', 'Larger catalogs and B2B selling', 'Smaller app ecosystem than Shopify'],
            ['Squarespace', 'Hosted website builder with commerce', 'Design-led brands with a small catalog', 'Fewer ecommerce apps and integrations'],
            ['Wix', 'Hosted website builder with commerce', 'Small businesses that want a simple all-in-one site', 'Less depth for scaling DTC operations'],
            ['Etsy', 'Marketplace', 'Handmade, vintage and craft sellers', 'Etsy owns the customer relationship'],
            ['Amazon', 'Marketplace', 'Products people already search for on Amazon', 'Referral fees and strong price competition']
          ]
        }
      },
      {
        id: 'woocommerce-bigcommerce',
        h2: 'Is WooCommerce or BigCommerce a better Shopify alternative?',
        content: `WooCommerce is a free plugin that turns a WordPress site into a store. You choose your own hosting and can change any part of the code, which is its real strength. The cost is upkeep: hosting, security, plugin updates and speed are your job or your developer's. We cover the trade-offs in detail in our Shopify vs WooCommerce comparison.

BigCommerce is a hosted platform like Shopify, so hosting and security are handled for you. It is known for building more features into the core platform and for B2B selling. Its app and theme ecosystem is smaller than Shopify's, and fewer marketing tools are built with it in mind first. We could not reach the WooCommerce or BigCommerce websites when we checked on 1 December 2026, so we do not quote prices here. See each company's own pricing page.`
      },
      {
        id: 'squarespace-wix',
        h2: 'Are Squarespace and Wix good alternatives to Shopify?',
        content: `Squarespace and Wix are website builders first, with commerce added. They suit brands whose site is mainly content, a portfolio or services, with a handful of products. They are easy to design with and include hosting.

Squarespace's pricing page on 1 December 2026 listed four plans: Basic at $25 a month paid monthly ($19 paid annually), Core at $39 ($29), Plus at $65 ($49) and Advanced at $139 ($99), with a 14-day free trial. Basic carried a 2% online store transaction fee; Core and above showed 0%. Our Shopify vs Squarespace page compares the two in more depth.

Wix offers a similar hosted builder with ecommerce plans. We could not reach wix.com on 1 December 2026, so check Wix's own plans page for current prices. For a brand planning to spend heavily on ads, the usual limit with both is depth: fewer specialist apps for subscriptions, bundles, post-purchase offers and server-side tracking than Shopify has.`,
        sources: [SQUARESPACE_PRICING]
      },
      {
        id: 'marketplaces',
        h2: 'Should you sell on Etsy or Amazon instead of Shopify?',
        content: `Marketplaces bring buyers to you, which a new Shopify store does not. You pay for that with fees and with less control over branding, customer data and pricing.

On Etsy, the fees page we read on 1 December 2026 listed a $0.20 listing fee (listings expire after 4 months), a 6.5% transaction fee on the order total including shipping, and, for US sellers, payment processing of 3% + $0.25. On Amazon, the selling plans page listed an Individual plan at $0.99 per item sold and a Professional plan at $39.99 a month, plus referral fees that vary by category.

Many brands use both: a marketplace for discovery and a Shopify store for repeat customers, email and full margin. Our Shopify vs Etsy page goes through that choice.`,
        sources: [ETSY_FEES, ETSY_PROCESSING, AMAZON_PRICING]
      },
      {
        id: 'how-to-choose',
        h2: 'How do you choose a Shopify alternative?',
        content: `Start from how you will get customers, not from the monthly fee. Platform fees are small next to ad spend and the cost of a store that converts poorly.`,
        list: [
          '1. Write down where your first 1,000 customers will come from: ads, search, social or a marketplace.',
          '2. If the answer is a marketplace, start there and add your own store later.',
          '3. If it is paid ads, list the apps and tracking you need: pixel and server-side events, reviews, email, subscriptions.',
          '4. Check that each platform supports those tools natively or through a maintained app.',
          '5. Add up the full monthly cost: plan, payment fees, apps, hosting and developer time.',
          '6. Build a test product page on your top two choices and check mobile speed and checkout.',
          '7. Pick the platform your team can run without a developer on call every week.'
        ]
      },
      {
        id: 'where-shopify-wins',
        h2: 'Where does Shopify still beat its alternatives?',
        content: `For DTC brands that grow through paid ads, Shopify's advantages are practical. Its checkout includes Shop Pay, the Meta, Google and TikTok channel apps connect tracking and catalogs in one place, and the app store covers almost every job a growing brand needs. That means a small team can scale traffic without adding developers.

Shopify is not the cheapest option on paper. On 1 December 2026 its pricing page listed Basic at $39 a month paid monthly, and a third-party transaction fee of 2% on Basic if you use a payment provider other than Shopify Payments. Our Shopify free trial page sets out the current plans and trial terms.`,
        sources: [SHOPIFY_PRICING]
      },
      {
        id: 'who-for',
        h2: 'Who should stay on Shopify, and who should switch?',
        content: `Stay on Shopify if your growth depends on ads, email and conversion rate, and your team is built around marketing rather than code. Consider WooCommerce if you need deep custom features and have a developer. Consider Squarespace or Wix if the site is mostly content with a few products. Consider Etsy or Amazon if your buyers already shop there and you do not yet have an audience.

If you are moving between platforms, plan redirects, product data and tracking first. Our Shopify migration agency team handles moves to Shopify from WooCommerce, BigCommerce, Squarespace and Wix.`
      }
    ],
    faqs: [
      { question: 'What is the cheapest alternative to Shopify?', answer: `WooCommerce has no license fee because it is a free WordPress plugin, but you pay for hosting, premium plugins and developer time. Squarespace's Basic plan was $25 a month paid monthly on 1 December 2026. Compare the full monthly cost, including payment fees, apps and your team's time, not only the plan price.` },
      { question: 'Is BigCommerce better than Shopify?', answer: `It depends on what you need. BigCommerce builds more features into the core platform and is often chosen for B2B. Shopify has a larger app and theme ecosystem and more marketing tools built for it. For most DTC brands running paid ads, Shopify is simpler. Check BigCommerce's own site for current prices.` },
      { question: 'Is Wix or Squarespace better than Shopify for selling online?', answer: `For a site that is mostly content with a few products, Wix or Squarespace can be easier and cheaper. For a brand whose main goal is selling products through ads and email, Shopify usually wins on checkout, apps and tracking. Test a product page and checkout on each before you commit.` },
      { question: 'Can I use Etsy instead of a Shopify store?', answer: `Yes, especially for handmade or vintage products, because Etsy brings buyers to you. The trade-off is fees and less control over customer data and branding. Many sellers start on Etsy to prove demand and then open a Shopify store to build repeat sales and email lists.` },
      { question: 'How hard is it to move from another platform to Shopify?', answer: `Products, customers and orders can usually be imported with apps or scripts. The careful parts are 301 redirects for every old URL, rebuilding ad and email tracking, and checking that theme and checkout work on mobile before launch. A planned migration avoids lost rankings and broken ad data.` },
      { question: 'Does Brand Scaling only work with Shopify?', answer: `Our store and conversion work is focused on Shopify, because that is where most of the DTC brands we work with sell. Our ad work on Meta, TikTok and Google applies whatever platform you use. We work with brands doing about $20K to $2M+ a month.` }
    ],
    related: ['/compare/shopify-vs-woocommerce', '/compare/shopify-vs-squarespace', '/compare/shopify-vs-etsy', '/shopify-free-trial', '/shopify-migration-agency', '/shopify-agency', '/blog/tiktok-shop-vs-shopify'],
    cta: {
      heading: 'Not sure which platform fits your brand?',
      text: 'Book a free Brand Growth Audit. We look at how you plan to win customers and tell you which platform setup supports it, even if that means staying where you are.'
    }
  },

  // 3. Shopify vs Etsy
  {
    path: '/compare/shopify-vs-etsy',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-25',
    primaryKeyword: 'shopify vs etsy',
    secondaryKeywords: ['etsy vs shopify fees', 'should i sell on etsy or shopify', 'etsy or shopify for small business', 'selling on both etsy and shopify'],
    titleTag: 'Shopify vs Etsy: Fees, Control and Growth | Brand Scaling',
    metaDescription: 'Shopify vs Etsy compared with fees from each company\'s own site: what you pay, who owns the customer, and when to sell on one, the other or both.',
    h1: 'Shopify vs Etsy: Which Is Better for Your Shop?',
    eyebrow: 'Shopify vs Etsy',
    quickAnswer: {
      question: 'Is Shopify or Etsy better for selling online?',
      answer: `Etsy is better for getting your first sales, because buyers already search there, but you pay per listing and per sale and Etsy owns the customer relationship. Shopify is better for building a brand: you pay a monthly plan, keep your customer data and set your own rules, but you must bring your own traffic.`
    },
    intro: `Shopify and Etsy are not the same kind of product. Etsy is a marketplace: millions of shoppers visit Etsy, and your shop is one of many listings they see. Shopify is software for running your own store: no shoppers come with it, but everything about the store, the customer list and the brand is yours.

This page compares the two on the things that decide most sellers' choice: fees, traffic, control and how each fits with paid ads. All Shopify and Etsy figures come from each company's own website, checked on 1 December 2026. Etsy's main fees page blocked automated access, so we used the fee articles in Etsy's own help center.`,
    sections: [
      {
        id: 'side-by-side',
        h2: 'Shopify vs Etsy: what is the difference?',
        content: `The short version: Etsy rents you a spot in a busy market; Shopify gives you your own shop on your own street. Here is how that plays out.`,
        table: {
          headers: ['', 'Shopify', 'Etsy'],
          rows: [
            ['What it is', 'Platform for your own online store', 'Marketplace for handmade, vintage and craft items'],
            ['Where buyers come from', 'You bring them: ads, search, social, email', 'Etsy search and Etsy marketing'],
            ['Main costs', 'Monthly plan plus payment fees', 'Listing, transaction and payment processing fees'],
            ['Customer data and email', 'Yours to market to', 'Limited; Etsy controls buyer contact'],
            ['Branding and design', 'Full control with themes and apps', 'Etsy shop layout with your banner and photos'],
            ['Product rules', 'Shopify terms', 'Etsy rules on what can be sold']
          ]
        }
      },
      {
        id: 'fees',
        h2: 'Etsy vs Shopify fees: what do you actually pay?',
        content: `Etsy charges mostly per listing and per sale. Shopify charges mostly per month. The figures below are what each company published when we checked on 1 December 2026.

On Etsy, the fee articles listed a $0.20 listing fee per item (each listing expires after 4 months and the fee applies again on renewal), a 6.5% transaction fee on the total order amount including shipping and gift wrap, and payment processing fees that vary by country. For US sellers, processing was 3% + $0.25 USD. Etsy also listed a one-time set-up fee when opening a shop that varies by location, and Offsite Ads fees of 15% of the order total for sellers who made less than $10,000 on Etsy in the past 365 days, or 12% for those who made at least $10,000, capped at $100 per order.

On Shopify, the Basic plan was $39 a month paid monthly or $29 a month paid yearly, with online card rates from 2.9% + 30¢ through Shopify Payments. A 2% third-party transaction fee applies on Basic if you use another payment provider. Apps and a domain are extra.`,
        table: {
          headers: ['Fee', 'Etsy (US seller)', 'Shopify Basic'],
          rows: [
            ['Monthly plan', 'None required', '$39 monthly or $29 a month paid yearly'],
            ['Listing fee', '$0.20 per listing, renews every 4 months', 'None'],
            ['Transaction fee', '6.5% of order total incl. shipping', 'None with Shopify Payments; 2% with other providers'],
            ['Payment processing', '3% + $0.25', 'From 2.9% + 30¢'],
            ['Advertising fee', 'Offsite Ads: 15% or 12%, max $100 per order', 'You pay ad platforms directly'],
            ['Set-up fee', 'One-time, varies by location', 'No setup fees']
          ]
        },
        sources: [ETSY_FEES, ETSY_PROCESSING, SHOPIFY_PRICING]
      },
      {
        id: 'cost-example',
        h2: 'When does Shopify become cheaper than Etsy?',
        content: `Because Etsy's fees grow with sales and Shopify's are mostly fixed, there is a point where Shopify costs less per order. You can find yours in a few minutes. Use our Etsy fee calculator for the Etsy side.`,
        list: [
          '1. Take your average order value, including shipping.',
          '2. Add Etsy\'s 6.5% transaction fee and 3% + $0.25 processing (US) to get the Etsy fee per order.',
          '3. Add listing and renewal fees spread across your monthly orders, and Offsite Ads fees on orders they drive.',
          '4. For Shopify, divide the monthly plan and app costs by your monthly orders, then add card processing per order.',
          '5. Compare the two per-order totals at your current and target order volume.',
          '6. Then add what it costs to bring a buyer to Shopify: ad spend per order is usually the biggest number on that side.'
        ]
      },
      {
        id: 'traffic',
        h2: 'Which gets you more sales: Shopify or Etsy?',
        content: `At the start, Etsy usually does, because shoppers already search there. A new Shopify store gets no traffic until you create it through ads, search, social media or email.

Over time the picture changes. On Etsy you compete with similar listings on the same results page, and buyers often remember Etsy rather than your shop. On Shopify, every customer you win joins your email list and can be marketed to again, which is how repeat purchase and lifetime value grow. Brands that scale with paid social usually do it on their own store, because a Meta ads agency or TikTok campaign needs a landing page, pixel and checkout you control.`
      },
      {
        id: 'both',
        h2: 'Can you sell on both Etsy and Shopify?',
        content: `Yes, and many sellers do. A common path is to prove demand on Etsy, then open a Shopify store for repeat buyers, bundles and larger orders. Shopify's app store has apps that sync products and inventory with Etsy so you do not oversell.

Keep the two honest with each other. Check Etsy's rules on directing buyers off the platform before adding inserts or messages that mention your own site, and price each channel to cover its own fees.`
      },
      {
        id: 'who-for',
        h2: 'Who should choose Etsy, and who should choose Shopify?',
        content: `Choose Etsy if you make handmade, vintage or craft items, have no audience yet and want sales without running ads. It is the lower-risk way to test products.

Choose Shopify if you want to build a brand, plan to run ads or influencer campaigns, need full control over pricing and customer data, or sell products outside Etsy's categories. A Shopify agency or DTC marketing agency can help with the store and the traffic once you get there.`
      }
    ],
    faqs: [
      { question: 'Is Etsy cheaper than Shopify?', answer: `At low sales volume, usually yes, because Etsy has no required monthly plan. As sales grow, Etsy's 6.5% transaction fee and processing fees add up, while Shopify's plan is mostly fixed. On 1 December 2026, Shopify Basic was $39 a month paid monthly. Run your own numbers at your expected order volume.` },
      { question: 'What are Etsy\'s fees in 2026?', answer: `When we checked Etsy's help center on 1 December 2026, it listed a $0.20 listing fee, a 6.5% transaction fee on the order total, payment processing of 3% + $0.25 for US sellers, and Offsite Ads fees of 15% or 12% capped at $100 per order. Fees vary by country; check Etsy's site.` },
      { question: 'What are the fees on a $50 order on Etsy vs Shopify?', answer: `Using the US fees listed on this page: on Etsy a $50 order costs a $0.20 listing fee, $3.25 transaction fee (6.5%) and $1.75 payment processing (3% + $0.25), so $5.20 in total, before any Offsite Ads fee. On Shopify Basic the card fee on the same order is $1.75 (2.9% + 30 cents), plus the $39 monthly plan shared across all your orders.` },
      { question: 'How many orders a month before Shopify costs less than Etsy?', answer: `In the $50 order example, Etsy takes $5.20 an order and Shopify Basic takes $1.75, a gap of $3.45. The $39 monthly plan is covered at 12 orders a month, so from there Shopify's platform fees are lower. This leaves out apps and, above all, the cost of bringing buyers to your own store, which Etsy's marketplace traffic partly covers.` },
      { question: 'Do I own my customers on Etsy?', answer: `Not in the way you do on your own store. Etsy controls the buyer relationship and has rules on how you can contact buyers. On Shopify, customers who opt in join your email and SMS lists, and you can market to them directly. That difference is the main reason brands move to their own store.` },
      { question: 'Can I move my Etsy shop to Shopify?', answer: `Yes. You can export your Etsy listings and import them into Shopify, or use apps that copy products across. Reviews and order history do not move in the same way, so plan how you will build social proof on the new store. Many sellers keep the Etsy shop running during the move.` },
      { question: 'Is Shopify or Etsy better for beginners?', answer: `Etsy is easier for most beginners selling handmade or vintage items, because setup is quick and buyers already visit. Shopify is better if you plan to build a brand and drive your own traffic. Shopify listed a free trial on 1 December 2026, so you can try its admin before paying.` }
    ],
    related: ['/tools/etsy-fee-calculator', '/compare/etsy-alternatives', '/shopify-free-trial', '/shopify-agency', '/meta-ads-agency', '/blog/how-to-start-a-jewelry-business'],
    cta: {
      heading: 'Ready to grow beyond a marketplace?',
      text: 'Book a free Brand Growth Audit. We look at your products, margins and audience and tell you whether your own Shopify store and paid ads make sense yet.'
    }
  },

  // 4. Shopify vs Squarespace
  {
    path: '/compare/shopify-vs-squarespace',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-24',
    primaryKeyword: 'shopify vs squarespace',
    secondaryKeywords: ['squarespace vs shopify for ecommerce', 'squarespace or shopify', 'squarespace pricing', 'move from squarespace to shopify'],
    titleTag: 'Shopify vs Squarespace: Cost, Fees and Which to Pick',
    metaDescription: 'Shopify vs Squarespace cost compared: plans from $19 and $29 a month on annual billing, transaction fees, apps and checkout, from each company\'s own site.',
    h1: 'Shopify vs Squarespace: Which Is Better for Selling Online?',
    eyebrow: 'Shopify vs Squarespace',
    quickAnswer: {
      question: 'Is Shopify or Squarespace better for an online store?',
      answer: `Shopify is better for brands whose main goal is selling products, especially through paid ads, because of its checkout, app store and ad tracking integrations. Squarespace is better for design-led sites that are mostly content, services or a portfolio, with a small product range. Squarespace offers a longer free trial; Shopify offers more ecommerce depth.`
    },
    intro: `Shopify and Squarespace are both hosted, so neither needs you to manage servers or security. The difference is where each started. Shopify was built for selling products and added content tools. Squarespace was built for beautiful websites and added selling.

That origin still shows in plans, fees and tools. This page compares them for a brand that sells physical products and plans to run Meta, TikTok or Google ads. All prices come from each company's own pricing page, checked on 1 December 2026.`,
    sections: [
      {
        id: 'pricing',
        h2: 'Shopify vs Squarespace pricing: what do the plans cost?',
        content: `Both companies charge less per month if you pay for a year upfront. These are the US dollar prices each pricing page showed on 1 December 2026.

Squarespace advertised 14 days free and said paying annually saves up to 36%. Shopify advertised 3 days free, then $1 a month for 3 months on most plans. Shopify's Plus plan started at $2,300 a month and is aimed at larger brands, so it is left out of the table.`,
        table: {
          headers: ['Squarespace plan', 'Monthly / annual', 'Shopify plan', 'Monthly / yearly'],
          rows: [
            ['Basic', '$25 / $19 a month', 'Basic', '$39 / $29 a month'],
            ['Core', '$39 / $29 a month', 'Grow', '$105 / $79 a month'],
            ['Plus', '$65 / $49 a month', 'Advanced', '$399 / $299 a month'],
            ['Advanced', '$139 / $99 a month', 'Plus', 'From $2,300 a month']
          ]
        },
        sources: [SQUARESPACE_PRICING, SHOPIFY_PRICING]
      },
      {
        id: 'fees',
        h2: 'Which has lower transaction and payment fees?',
        content: `Both charge card processing through their own payments service, and both add a fee in some cases.

Squarespace's Basic plan carried a 2% online store transaction fee; Core, Plus and Advanced showed 0%. Squarespace Payments listed standard card rates of 2.9% + $0.30 on Basic and Core, 2.7% + $0.30 on Plus and 2.5% + $0.30 on Advanced, with premium cards such as American Express at 3.2% + $0.30. Squarespace's page also said you can accept payments with Stripe or PayPal.

Shopify Payments listed online card rates from 2.9% + 30¢ on Basic, 2.7% on Grow, 2.5% on Advanced and 2.25% on Plus. If you use a payment provider other than Shopify Payments, Shopify adds a third-party transaction fee of 2% on Basic, 1% on Grow, 0.6% on Advanced and 0.2% on Plus.`,
        table: {
          headers: ['Fee (checked 1 December 2026)', 'Squarespace', 'Shopify'],
          rows: [
            ['Entry plan transaction fee', '2% on Basic', 'None with Shopify Payments'],
            ['Higher plans transaction fee', '0% on Core and above', '1% to 0.2% only with third-party providers'],
            ['Standard online card rate, entry plan', '2.9% + $0.30', '2.9% + 30¢'],
            ['Lowest standard online card rate shown', '2.5% + $0.30 (Advanced)', '2.25% + 30¢ (Plus)']
          ]
        },
        sources: [SQUARESPACE_PRICING, SHOPIFY_PRICING]
      },
      {
        id: 'ecommerce-features',
        h2: 'Which is better for ecommerce features and apps?',
        content: `Shopify has the deeper ecommerce toolkit. Its app store covers subscriptions, bundles, post-purchase upsells, reviews, loyalty, advanced discounts and many shipping and fulfillment tools. Its checkout includes Shop Pay, and the Meta, Google and TikTok channel apps connect product catalogs and tracking in one place.

Squarespace includes product, inventory, tax and shipping tools, sells digital content and memberships, and has strong design templates. Its extension library is much smaller. That is fine for a small catalog, but it becomes a limit once you want to test offers, add a subscription or tune checkout for paid traffic.`,
        table: {
          headers: ['Need', 'Shopify', 'Squarespace'],
          rows: [
            ['Large or growing catalog', 'Strong', 'Workable for small catalogs'],
            ['Third-party apps', 'Very large app store', 'Smaller extension library'],
            ['Ad platform catalogs and tracking', 'Native channel apps for Meta, Google and TikTok', 'More manual setup'],
            ['Design templates', 'Free and paid themes', 'Known for design-led templates'],
            ['Content, portfolio, services', 'Possible, but not the focus', 'Core strength']
          ]
        }
      },
      {
        id: 'paid-ads',
        h2: 'Which platform works better with paid ads?',
        content: `For a brand spending every day on Meta or TikTok, the store's job is to load fast on mobile, convert the click and send clean purchase data back to the ad platform. Shopify makes the last part easier: its Meta and TikTok apps set up pixel and server-side events together, and most conversion and tracking tools are built for Shopify first.

You can run ads to a Squarespace store, but expect more manual tracking work and fewer options for testing landing pages and offers. That is why most of the brands that come to us as a Meta ads agency or ecommerce CRO agency are already on Shopify, or move there before they scale spend.`
      },
      {
        id: 'move',
        h2: 'How do you move from Squarespace to Shopify?',
        content: `A move is worth it when you are about to scale ad spend or when missing ecommerce features are slowing you down. Plan it in this order.`,
        list: [
          '1. Export products from Squarespace and list every URL that gets traffic or links.',
          '2. Start a Shopify trial and choose a theme close to your current design.',
          '3. Import products, then check variants, images and prices by hand.',
          '4. Rebuild key pages: home, about, shipping, returns and contact.',
          '5. Set up 301 redirects from every old URL to its new Shopify URL.',
          '6. Install Meta, Google and TikTok channel apps and test purchase tracking.',
          '7. Move the domain, place test orders, and watch traffic and sales closely for two weeks.'
        ]
      },
      {
        id: 'who-for',
        h2: 'Who should choose Squarespace, and who should choose Shopify?',
        content: `Choose Squarespace if your site is mostly content, services, bookings or a portfolio, you sell a small number of products, and design matters more than ecommerce depth. Its longer free trial and lower entry price make it easy to start.

Choose Shopify if selling products is the main job of the site, you plan to grow through ads and email, or you expect to need subscriptions, bundles and conversion testing. A Shopify agency or Shopify migration agency can help when you are ready to switch.`
      }
    ],
    faqs: [
      { question: 'Is Squarespace cheaper than Shopify?', answer: `On entry price, yes. On 1 December 2026, Squarespace Basic was $25 a month paid monthly and Shopify Basic was $39. But Squarespace Basic added a 2% online store transaction fee, which Core removes at $39 a month. Compare plans at your expected sales volume, including card rates and apps.` },
      { question: 'How much do Shopify and Squarespace cost per year?', answer: `On annual billing, as listed on both pricing pages on 24 December 2026, Squarespace Basic is $19 a month ($228 a year) and Shopify Basic is $29 a month ($348 a year). One step up, Squarespace Core is $29 a month ($348 a year) and Shopify Grow is $79 a month ($948 a year). Paid monthly, the entry plans are $25 and $39. Card fees and apps come on top of both.` },
      { question: 'Is Squarespace or Shopify better for a store with only a few products?', answer: `If the site is mostly content, services or a portfolio and sells a handful of products, Squarespace is usually enough and costs less to start. Note that its Basic plan adds a 2% online store transaction fee, which Core removes. If selling products is the main goal, or you plan to run paid ads, Shopify is the better base even with a small catalog, because of its checkout, apps and ad tracking.` },
      { question: 'Does Squarespace charge transaction fees?', answer: `On the plans page we read on 1 December 2026, Squarespace's Basic plan carried a 2% online store transaction fee, while Core, Plus and Advanced showed 0%. Card processing fees through Squarespace Payments apply on every plan. Check Squarespace's pricing page for current terms before you choose.` },
      { question: 'Can Squarespace handle a large product catalog?', answer: `It can list many products, but its tools are lighter than Shopify's for managing large catalogs, variants, bundles and complex discounts, and its extension library is smaller. For a growing catalog that you plan to advertise, Shopify usually saves time as you scale. Test both with your real product data.` },
      { question: 'Is Shopify or Squarespace better for SEO?', answer: `Both handle the basics: editable titles and meta descriptions, clean URLs, mobile pages and SSL. Squarespace is strong for blogs and content pages. Shopify has more SEO apps and structured data options for products. For most stores, content quality and site speed matter more than which of the two you pick.` },
      { question: 'Will I lose rankings moving from Squarespace to Shopify?', answer: `Not if the move is planned. URL patterns differ, so every page with traffic or links needs a 301 redirect to its new Shopify URL, and ranking pages should keep their titles and main copy. Missed redirects are the most common reason rankings drop after a platform move.` }
    ],
    related: ['/shopify-free-trial', '/compare/shopify-alternatives', '/shopify-migration-agency', '/shopify-web-design', '/shopify-agency', '/compare/shopify-vs-woocommerce'],
    cta: {
      heading: 'Deciding between Squarespace and Shopify?',
      text: 'Book a free Brand Growth Audit. We review your site, catalog and ad plans and tell you whether staying or switching will make you more money.'
    }
  },

  // 5. Etsy alternatives
  {
    path: '/compare/etsy-alternatives',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'etsy alternatives',
    secondaryKeywords: ['sites like etsy', 'etsy alternatives for sellers', 'where to sell handmade items besides etsy', 'amazon handmade vs etsy'],
    titleTag: 'Etsy Alternatives for Sellers | Brand Scaling',
    metaDescription: 'Etsy alternatives for sellers compared: Shopify, Amazon Handmade, eBay, Squarespace and more, with fees from each company\'s own site and who each suits.',
    h1: 'Etsy Alternatives: Where Else to Sell Handmade and Niche Products',
    eyebrow: 'Etsy alternatives',
    quickAnswer: {
      question: 'What are the best Etsy alternatives for sellers?',
      answer: `The strongest Etsy alternatives are Amazon Handmade for reach with handmade goods, eBay for vintage and collectibles, and your own store on Shopify or Squarespace for full control of brand and customers. Wholesale marketplaces and social selling on TikTok Shop are other options. Most growing sellers combine one marketplace with their own store.`
    },
    intro: `Sellers look for Etsy alternatives when fees rise, when search traffic dips, or when they want to own their customer list. No single platform replaces everything Etsy gives you. The useful question is which mix of marketplace reach and owned store fits your products and stage.

We checked each platform's own website on 1 December 2026 and quote fees only where we could read them. Etsy's fees come from Etsy's own help center. Big Cartel, Faire, WooCommerce and Wix could not be reached that day, so we describe them without prices; check their sites before you decide.`,
    sections: [
      {
        id: 'etsy-baseline',
        h2: 'What does selling on Etsy cost today?',
        content: `It helps to know what you are comparing against. Etsy's help center, checked on 1 December 2026, listed these fees for US sellers. Fees vary by country, and Etsy also charges a one-time set-up fee for new shops that varies by location.`,
        table: {
          headers: ['Etsy fee', 'Amount (US, checked 1 December 2026)'],
          rows: [
            ['Listing fee', '$0.20 per listing; listings expire after 4 months'],
            ['Transaction fee', '6.5% of the order total, including shipping and gift wrap'],
            ['Payment processing', '3% + $0.25 USD'],
            ['Offsite Ads', '15% under $10,000 in sales in the past 365 days, 12% at $10,000 or more, max $100 per order'],
            ['Etsy Ads', 'Varies; you set the budget']
          ]
        },
        sources: [ETSY_FEES, ETSY_PROCESSING]
      },
      {
        id: 'comparison',
        h2: 'Which sites are like Etsy, and how do they compare?',
        content: `The options fall into two groups: marketplaces that bring buyers, and store builders that give you control. Here is how the main ones compare.`,
        table: {
          headers: ['Platform', 'Type', 'Published cost (checked 1 December 2026)', 'Best for'],
          rows: [
            ['Amazon Handmade', 'Marketplace', 'Professional plan required; monthly fee waived for approved Handmade sellers after the first month; referral fees apply', 'Handmade goods with broad appeal'],
            ['eBay', 'Marketplace', 'Up to 250 zero insertion fee listings a month; final value fee by category plus $0.30 or $0.40 per order', 'Vintage, collectibles, one-off items'],
            ['Shopify', 'Own store', 'Basic from $39 a month paid monthly', 'Brands that will drive their own traffic'],
            ['Squarespace', 'Own store', 'Basic from $25 a month paid monthly; 2% transaction fee on Basic', 'Design-led makers with a small range'],
            ['Big Cartel, Wix, WooCommerce', 'Own store', 'Not checked: sites unreachable', 'Check each provider\'s pricing page'],
            ['TikTok Shop', 'Social marketplace', 'Not covered here', 'Products that sell well on video']
          ]
        },
        sources: [AMAZON_HANDMADE, AMAZON_PRICING, EBAY_FEES, SHOPIFY_PRICING, SQUARESPACE_PRICING]
      },
      {
        id: 'amazon-handmade',
        h2: 'Is Amazon Handmade a good Etsy alternative?',
        content: `Amazon Handmade is the closest match to Etsy for makers. Amazon's page, read on 1 December 2026, said Handmade requires a Professional selling plan, which "typically costs $39.99 per month," and that after a one-time, first-month payment the monthly fee is waived for approved Handmade sellers. You apply and go through an approval process meant to keep the store to genuine handcrafted items. Referral fees, a percentage of each sale that varies by category, still apply.

The upside is reach: Amazon shoppers are used to buying quickly. The downsides are stricter rules, strong price comparison and very little control over branding.`,
        sources: [AMAZON_HANDMADE, AMAZON_PRICING]
      },
      {
        id: 'ebay',
        h2: 'Should you sell on eBay instead of Etsy?',
        content: `eBay suits vintage, collectibles, parts and one-off items better than new handmade goods. Its fees page, checked on 1 December 2026, said sellers get up to 250 zero insertion fee listings a month, with insertion fees charged after that. When an item sells, eBay charges a final value fee: a percentage of the total sale that depends on the category, plus a per-order fee of $0.30 for orders of $10.00 or less and $0.40 for orders over $10.00. eBay said you do not pay separate third-party payment processing fees on top.`,
        sources: [EBAY_FEES]
      },
      {
        id: 'own-store',
        h2: 'Should you open your own store instead of using Etsy?',
        content: `Your own store on Shopify or Squarespace removes per-sale marketplace fees and gives you the customer list, but it removes the free traffic too. Every visitor has to come from you: social posts, search, email, influencers or ads.

That trade is worth it once you have products with proven demand and margins that can pay for advertising. A useful rule of thumb is to check whether your gross margin per order, after product cost and shipping, leaves room to pay for the ad clicks that bring a buyer. If it does not, stay on a marketplace while you work on price, bundles or product cost.

Our Shopify vs Etsy page compares fees and control in detail, and our Etsy fee calculator shows what Etsy takes from each order today.`
      },
      {
        id: 'how-to-choose',
        h2: 'How do you choose the right Etsy alternative?',
        content: `Work through these steps with your real numbers.`,
        list: [
          '1. List your products and check each platform\'s rules: handmade, vintage, supplies or manufactured.',
          '2. Work out your current Etsy fee per order with our Etsy fee calculator.',
          '3. Estimate fees per order on your top two alternatives using their published rates.',
          '4. Decide whether you need built-in buyers (a marketplace) or control (your own store).',
          '5. Start the new channel alongside Etsy rather than closing your Etsy shop.',
          '6. Sync inventory across channels so you do not oversell one-of-a-kind items.',
          '7. After 90 days, compare profit per order and repeat purchase rate on each channel.'
        ]
      },
      {
        id: 'who-for',
        h2: 'Who should leave Etsy, and who should stay?',
        content: `Stay on Etsy if most of your sales come from Etsy search, you sell handmade or vintage items, and you do not want to run ads. Add Amazon Handmade or eBay if you want more marketplace reach without building traffic yourself.

Add your own Shopify store if you want to build a brand, collect emails, sell bundles and subscriptions, or run paid social. That is where a Shopify agency or a TikTok Shop agency can help you grow sales you own, rather than sales you rent.`
      }
    ],
    faqs: [
      { question: 'What is the best alternative to Etsy?', answer: `It depends on your products. Amazon Handmade is the closest marketplace for handmade goods, eBay suits vintage and collectibles, and Shopify is the strongest option for your own branded store. Most sellers who grow past Etsy keep their Etsy shop and add one of these, rather than replacing Etsy completely.` },
      { question: 'Is Amazon Handmade cheaper than Etsy?', answer: `It can be. Amazon said on 1 December 2026 that approved Handmade sellers pay the first month of the Professional plan, then the monthly fee is waived. Referral fees on each sale still apply and vary by category. Compare per-order costs at your price points using each site's published rates.` },
      { question: 'Can I sell on Etsy and other sites at the same time?', answer: `Yes. Many sellers list on Etsy, a second marketplace and their own store. The main risk is overselling, especially with one-of-a-kind items, so use an inventory sync app or a shared stock count. Price each channel to cover its own fees.` },
      { question: 'Why are sellers looking for Etsy alternatives?', answer: `The usual reasons are rising total fees as sales grow, Offsite Ads fees on some orders, changes in Etsy search visibility, and wanting to own customer relationships and email lists. An alternative can solve one of these, but each has its own trade-offs, so test before moving.` },
      { question: 'Do I need ads if I leave Etsy for my own store?', answer: `Usually, yes, at least at first. Your own store has no built-in shoppers, so traffic must come from social media, search, email, influencers or paid ads. Brands with strong social content can start organically, but most growing stores use paid social to scale once the product and margins work.` }
    ],
    related: ['/compare/shopify-vs-etsy', '/tools/etsy-fee-calculator', '/shopify-free-trial', '/tiktok-shop-agency', '/shopify-agency', '/blog/how-to-start-a-candle-business'],
    cta: {
      heading: 'Want sales you own, not rent?',
      text: 'Book a free Brand Growth Audit. We look at your products, margins and channels and tell you which platform mix and ad plan fits your stage.'
    }
  },

  // 6. PageFly review
  {
    path: '/compare/pagefly-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'pagefly',
    secondaryKeywords: ['pagefly review', 'pagefly pricing', 'pagefly page builder', 'pagefly alternatives', 'shopify page builder'],
    titleTag: 'PageFly Review: Pricing, Features and Limits | Brand Scaling',
    metaDescription: 'PageFly review for Shopify brands: what the page builder does, pricing as published, limits, alternatives and how it fits a paid ads landing page workflow.',
    h1: 'PageFly Review: Is This Shopify Page Builder Right for You?',
    eyebrow: 'PageFly review',
    quickAnswer: {
      question: 'What is PageFly?',
      answer: `PageFly is a Shopify app for building landing, product, collection and home pages with a drag-and-drop editor, templates or AI prompts. Paid plans add A/B testing, heatmaps and funnel reports. On 1 December 2026 it had a free plan and paid plans from $24 a month, billed through your Shopify bill.`
    },
    intro: `Brand Scaling has not tested PageFly first-hand for this review; it is based on PageFly's own website and public documentation as of 1 December 2026. We read PageFly's homepage and pricing page and its listing on the Shopify App Store on that date. There are no affiliate links on this page and we do not include star ratings.

We look at PageFly from the point of view of a DTC brand running paid ads, where the landing page decides how much of the ad spend turns into sales. That is the work we do as an ecommerce CRO agency, so this review focuses on what matters for that job: speed of building pages, testing, tracking and what happens if you remove the app.`,
    sections: [
      {
        id: 'what-it-does',
        h2: 'What does PageFly do?',
        content: `PageFly describes itself as an AI page builder and sales funnel builder for Shopify. According to its website and App Store listing, you can build home, product, collection, landing and custom pages and theme sections in three ways: from more than 320 page and section templates, in a drag-and-drop visual editor, or by describing the page to its AI builder, which PageFly calls FlyMate AI. Its listing says it also works in Claude, ChatGPT and Shopify Sidekick through MCP, so pages can be built and published by chat.

On top of building, PageFly sells a set of conversion tools: A/B testing, heatmaps, a sales funnel report that shows where shoppers drop off, section performance data, an "AI Page Checkup" that scores a page and ranks what to fix, an AI translator, and a cart drawer that its listing marks as beta. PageFly says it is a Built for Shopify app, a badge Shopify gives apps that meet its standards for performance, design and integration.`,
        sources: [PAGEFLY_HOME, PAGEFLY_APP]
      },
      {
        id: 'pricing',
        h2: 'How much does PageFly cost?',
        content: `These are the plans on PageFly's pricing page on 1 December 2026. Builder and Optimize are "slider" plans: you choose how many published page or section slots you need, and the price and AI credits rise in $5 steps. Accelerate and Power can be billed yearly. PageFly offered a 30-day money-back guarantee on the first payment of any paid plan, once per store.

The Shopify App Store listing showed a shorter set of plans (Free, Builder, Accelerate and an Enterprise tier at $299 a month) and said charges are billed in USD every 30 days. PageFly's own pricing page also listed enterprise tiers at $299, $499 and $999 a month for Shopify Plus and multi-store brands. Check both pages before you choose, since plans change.`,
        table: {
          headers: ['Plan', 'Price (checked 1 December 2026)', 'Published slots', 'AI credits a month', 'Testing and analytics'],
          rows: [
            ['Free', '$0', '1 page or section', '10', 'Demo dashboard, AI Page Checkup'],
            ['Builder', 'From $24 a month (up to $34)', '5 to 15', '80 to 120', 'Dashboard analytics, AI Translator'],
            ['Optimize', 'From $39 a month (up to $94)', '20 to 75', '140 to 360', 'A/B testing (3 tests at a time), heatmaps on 10 pages, sales funnel'],
            ['Accelerate', '$99 a month or $990 a year', 'Unlimited', '400', '10 A/B tests at a time, heatmaps on 50 pages'],
            ['Power', '$199 a month or $1,990 a year', 'Unlimited', '800', 'Unlimited A/B tests and heatmaps']
          ]
        },
        sources: [PAGEFLY_PRICING, PAGEFLY_APP]
      },
      {
        id: 'who-for',
        h2: 'Who is PageFly for?',
        content: `PageFly suits Shopify brands that need more page layouts than their theme allows and do not want to wait on a developer for each one. Typical cases are campaign landing pages for paid social, product pages with longer sales copy, seasonal sale pages and advertorial-style pages.

It suits teams where a marketer, not a developer, builds pages. It is less necessary if your theme's own sections already cover your needs, or if you have a developer who builds custom theme sections that load as part of the theme.`,
        list: [
          'Good fit: brands launching several ad landing pages a month.',
          'Good fit: teams that want A/B testing and heatmaps in the same app as the builder.',
          'Less needed: stores happy with their theme and Shopify\'s own theme editor.',
          'Less needed: brands with an in-house Shopify developer building custom sections.'
        ]
      },
      {
        id: 'limits',
        h2: 'What are the limits of PageFly?',
        content: `Every page builder adds a layer between you and the theme, and PageFly is no exception. These are the points we would weigh, based on PageFly's own documentation.

First, removal. PageFly's FAQ says that when you uninstall, you can keep all data or remove it, and that removing PageFly data makes pages built with PageFly blank or non-functional. Pages you build depend on the app staying installed, so treat it as a long-term choice.

Second, slots and credits. Lower plans cap how many pages or sections can be published at once and how many AI credits you get a month. When downgrading, PageFly says you must unpublish pages down to the new plan's slot limit.

Third, speed. PageFly says its pages use lazy loading and modular rendering to keep the impact small, and that images are usually the heaviest part. We would still test every page on mobile before sending ad traffic, because a slow landing page costs money on every click.`,
        sources: [PAGEFLY_PRICING]
      },
      {
        id: 'alternatives',
        h2: 'What are the alternatives to PageFly?',
        content: `The main alternatives are other Shopify page builder apps, such as GemPages, Shogun and Replo, and Shopify's own theme editor with the sections your theme includes. We did not check these vendors' websites for this review, so we do not quote their prices; see each one's own pricing page.

For A/B testing, you can also use a dedicated testing app alongside your theme rather than a page builder. PageFly's argument is that it replaces several apps with one; the trade-off is that your pages and your tests all depend on one vendor.`,
        table: {
          headers: ['Option', 'What it is', 'Consider it when'],
          rows: [
            ['PageFly', 'Page builder with built-in CRO tools', 'You want building and testing in one app'],
            ['Other page builder apps', 'Drag-and-drop builders for Shopify', 'You prefer a different editor or template set'],
            ['Shopify theme editor', 'Built-in sections and blocks in your theme', 'Your theme already covers the layouts you need'],
            ['Custom theme sections', 'Sections coded by a developer', 'You want pages that load as part of the theme']
          ]
        }
      },
      {
        id: 'ad-workflow',
        h2: 'How does PageFly fit a paid ads landing page workflow?',
        content: `For a brand running Meta or TikTok ads, a page builder earns its cost when it shortens the time from a new ad angle to a matching landing page. A workable process looks like this.`,
        list: [
          '1. Pick the ad angle or hook that is getting clicks but converting below your product page.',
          '2. Build one landing page that matches that angle: same headline promise, same proof, same offer.',
          '3. Check the page on a real phone over mobile data before publishing.',
          '4. Confirm your Meta pixel and Google Analytics record views, add to carts and purchases from the page.',
          '5. Send a share of the ad set\'s traffic to the new page and run an A/B test against your product page.',
          '6. Judge the test on Shopify orders and revenue per visitor, not on clicks.',
          '7. Keep the winner, then build the next page for the next angle.'
        ],
        subsections: [
          {
            h3: 'What results can good landing pages support?',
            content: `Landing pages are one part of conversion work, not the whole of it. For one clinical skincare client, our store and conversion work reached a 5.25% store conversion rate in a $61,000 month. That came from offer, page structure, proof and checkout working together, not from any single tool.`
          }
        ]
      }
    ],
    faqs: [
      { question: 'Is PageFly free?', answer: `PageFly has a free plan. On 1 December 2026 its pricing page listed the Free plan at $0 with 1 published page or section and 10 AI credits a month, plus the templates and editor. Paid plans started at $24 a month for Builder. PageFly offered a 30-day money-back guarantee on the first paid payment, once per store.` },
      { question: 'Does PageFly slow down a Shopify store?', answer: `PageFly says its pages use lazy loading and modular rendering to keep the speed impact small, and that images are usually the heaviest part of a page. Any extra code can affect speed, so test each page on a real phone and with a speed tool before sending paid traffic to it.` },
      { question: 'What happens to my pages if I uninstall PageFly?', answer: `PageFly's FAQ says you can choose to keep or remove its data when you uninstall. If you remove the data, pages built with PageFly become blank or non-functional. Before uninstalling, rebuild any important pages in your theme so you do not lose live pages or search rankings.` },
      { question: 'Does PageFly include A/B testing?', answer: `Yes, on higher plans. PageFly's pricing page on 1 December 2026 listed A/B testing from the Optimize plan, at three tests at a time, rising to ten on Accelerate and unlimited on Power. The Free and Builder plans did not include A/B testing. Heatmaps followed a similar pattern.` },
      { question: 'Has Brand Scaling used PageFly with clients?', answer: `This review is not based on first-hand testing; it uses PageFly's own website and its Shopify App Store listing as of 1 December 2026. When we build landing pages for clients, we choose tools based on the store's theme, team and testing needs, and we measure results on Shopify revenue.` },
      { question: 'Is PageFly worth it for a small Shopify store?', answer: `If your theme already gives you the pages you need, you may not need a page builder yet. PageFly becomes more useful when you launch several landing pages a month for ads or want testing in the same app. Its free plan lets you try the editor before paying.` }
    ],
    related: ['/cro-agency', '/blog/shopify-conversion-rate-optimization', '/shopify-web-design', '/hire-shopify-developer', '/shopify-agency', '/blog/free-shopify-themes'],
    cta: {
      heading: 'Want landing pages that convert your ad traffic?',
      text: 'Book a free Brand Growth Audit. We review your ads, landing pages and checkout and show you where paid clicks are leaking before you add another tool.'
    }
  }
];
