// Blog batch 15 (1 Dec 2026): "how to start" ecommerce guides plus product ideas, from the
// 1 December 2026 keyword plan (docs/kw-plan-2026-12-01). Shopify plan prices, card rates and
// Collective details were read on shopify.com on 1 December 2026 (see SOURCES below). Every other
// cost is listed as a line item marked "varies". Safety and labeling topics stay general because
// the official regulator pages could not be fetched on that date. Plain text only, no em dashes.

const author = {
  name: 'Gaurav Kapoor',
  title: 'Founder, Brand Scaling',
  avatar: '/team/gaurav.webp',
  credentials: '12+ years in ecommerce, founder of Brand Scaling, published case studies with dashboard screenshots',
  profileUrl: '/about',
  youtubeUrl: 'https://www.youtube.com/@gauravecom',
  instagramUrl: 'https://www.instagram.com/gauravecomm/',
  linkedinUrl: 'https://www.linkedin.com/in/gauravecom/'
};

const SHOPIFY_PRICING = { title: 'Shopify pricing: plans and card rates', url: 'https://www.shopify.com/pricing', publisher: 'Shopify' };
const SHOPIFY_COLLECTIVE = { title: 'Shopify Collective', url: 'https://www.shopify.com/collective', publisher: 'Shopify' };

export const SOURCES = {
  'how-to-start-a-clothing-brand': [SHOPIFY_PRICING],
  'how-to-start-an-ecommerce-business': [SHOPIFY_PRICING, SHOPIFY_COLLECTIVE],
  'how-to-start-a-candle-business': [SHOPIFY_PRICING],
  'how-to-start-an-online-boutique': [SHOPIFY_PRICING, SHOPIFY_COLLECTIVE],
  'how-to-start-a-jewelry-business': [SHOPIFY_PRICING],
  'product-ideas': [SHOPIFY_COLLECTIVE]
};

// Shared Shopify plan table, figures as read on shopify.com/pricing on 1 December 2026.
const shopifyPlanTable = {
  headers: ['Shopify plan', 'Billed monthly', 'Billed yearly', 'Online card rate from (Shopify Payments)'],
  rows: [
    ['Basic', '$39 a month', '$29 a month', '2.9% + 30 cents'],
    ['Grow', '$105 a month', '$79 a month', '2.7% + 30 cents'],
    ['Advanced', '$399 a month', '$299 a month', '2.5% + 30 cents'],
    ['Plus', 'From $2,300 a month', 'Not listed', '2.25% + 30 cents']
  ]
};

export default [
  // 1. How to start a clothing brand
  {
    slug: 'how-to-start-a-clothing-brand',
    title: 'How to Start a Clothing Brand: A Step by Step Guide',
    titleTag: 'How to Start a Clothing Brand in 10 Steps | Brand Scaling',
    metaDescription: 'How to start a clothing brand or clothing line: 10 practical steps, the three production models, every startup cost line item and how to price for profit.',
    primaryKeyword: 'how to start a clothing brand',
    secondaryKeywords: ['how to start a clothing line', 'how to start your own clothing brand', 'clothing brand startup costs', 'print on demand vs cut and sew', 'how to price clothing'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readTime: '10 min read',
    category: 'Strategy & Scaling',
    relatedLinks: [
      { href: '/for/apparel-fashion', title: 'Apparel and Fashion Marketing', text: 'How we grow apparel brands with paid social and creative.' },
      { href: '/tools/markup-calculator', title: 'Markup Calculator', text: 'Turn your landed cost into a retail price and margin.' },
      { href: '/shopify-agency', title: 'Shopify Agency', text: 'Store builds and product pages made for paid traffic.' },
      { href: '/blog/how-to-start-an-online-boutique', title: 'How to Start an Online Boutique', text: 'The curated, multi-brand route into fashion retail.' },
      { href: '/', title: 'Brand Scaling', text: 'DTC growth agency for ecommerce brands, based in New York.' }
    ],
    author,
    directAnswer: `To start a clothing brand, pick a narrow customer and style, choose a production model (print on demand, private label or cut and sew), order and wear-test samples, price for at least a healthy margin, build a simple Shopify store, then launch a small first drop to an audience you have warmed up before launch day.`,
    definitionBox: {
      term: 'Clothing brand vs clothing line',
      definition: 'A clothing line is a collection of garments, often one season or one drop. A clothing brand is the business and identity behind every line: its name, customer, look, values and reputation. Most founders start with one small line and build the brand over several drops.'
    },
    tableOfContents: [
      { id: 'brand-or-line', text: 'Clothing brand or clothing line: what are you starting?' },
      { id: 'steps', text: 'How to start a clothing brand in 10 steps' },
      { id: 'production-models', text: 'Print on demand, private label or cut and sew?' },
      { id: 'costs', text: 'How much does it cost to start a clothing line?' },
      { id: 'pricing', text: 'How do you price clothing for profit?' },
      { id: 'first-customers', text: 'How do you get the first customers?' },
      { id: 'who-for', text: 'Who this suits, and when to get help' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'brand-or-line',
        h2: 'Clothing brand or clothing line: what are you starting?',
        content: `People search "how to start a clothing brand" and "how to start a clothing line" as if they were the same thing. In practice you start both at once. The line is the first set of products you sell. The brand is the reason someone picks your hoodie over the thousands of other hoodies they could buy.

That difference matters because the line is easy to copy and the brand is not. Blanks, printers and factories are open to everyone. A clear customer, a consistent look and a reason to exist are what make a small clothing business last past its first drop. So the steps below start with the customer and the idea, not with the logo or the fabric.`
      },
      {
        id: 'steps',
        h2: 'How to start a clothing brand in 10 steps',
        content: `This is the order we suggest to founders who ask how to start their own clothing brand. Each step makes the next one cheaper and less risky.`,
        list: [
          '1. Pick one customer and one use. "Gym wear for women who lift at home" is a brand. "Clothes for everyone" is not.',
          '2. Study what that customer already buys. Note price points, fits, fabrics and the complaints in reviews of competing brands.',
          '3. Write a one-line brand promise and a short style guide: colors, type, photo mood and words you will and will not use.',
          '4. Choose a production model: print on demand, private label or cut and sew (compared in the next section).',
          '5. Design a small first line. Three to six products in a tight color range is easier to make, photograph and sell than twenty.',
          '6. Order samples, wear them, wash them and fix fit or quality problems before you order stock.',
          '7. Work out landed cost per unit and set prices with a markup calculator so every sale leaves real margin.',
          '8. Register the business, open a business bank account and check the labeling rules that apply where you sell.',
          '9. Build a simple Shopify store with strong product photos, a size guide and clear shipping and returns pages.',
          '10. Build an audience before launch, then release the line as a drop with a set date and limited quantities.'
        ]
      },
      {
        id: 'production-models',
        h2: 'Print on demand, private label or cut and sew: which model should you start with?',
        content: `The production model sets your upfront cost, your margin and how different your product can be. Most first-time founders compare print on demand with ordering their own stock, so that is the main choice to get right.

Print on demand means a partner prints your design on a blank garment only after a customer orders. You hold no stock, but you pay more per unit and the blank is the same one other brands use. Private label means a manufacturer adds your labels and finishes to a garment it already makes. Cut and sew means a factory makes your own pattern from fabric you choose. It gives the most control and the highest upfront cost and risk.`,
        table: {
          headers: ['Model', 'Upfront cost', 'Unit cost', 'How unique', 'Best for'],
          rows: [
            ['Print on demand', 'Lowest: samples and setup only', 'Highest per unit', 'Low: graphics on shared blanks', 'Testing designs and audiences'],
            ['Private label / blanks plus decoration', 'Medium: minimum order per style', 'Medium', 'Medium: your labels, prints and trims', 'Brands with a proven design and some demand'],
            ['Cut and sew', 'Highest: patterns, samples and minimum runs', 'Lowest at volume', 'High: your own fit and fabric', 'Brands with cash, demand and a clear product edge']
          ]
        },
        subsections: [
          {
            h3: 'A sensible path for most founders',
            content: `Start with print on demand or small private label runs to learn which designs, colors and sizes sell. Move your best sellers to larger runs or cut and sew once you have sales data. That way the expensive step is funded by products you already know people want.`
          }
        ]
      },
      {
        id: 'costs',
        h2: 'How much does it cost to start a clothing line?',
        content: `There is no honest single number, because the cost depends on the production model, how many styles you launch and how much stock you order. Use the line items below to build your own budget with real quotes. The only fixed prices shown are Shopify's published plan prices, checked on 1 December 2026.`,
        table: {
          headers: ['Cost line item', 'What it covers', 'Typical cost'],
          rows: [
            ['Samples', 'First and revised samples of each style', 'Varies by maker and model'],
            ['First inventory', 'Your first production run, if not print on demand', 'Varies with minimums and styles'],
            ['Labels, tags and packaging', 'Neck labels, hang tags, mailers, inserts', 'Varies by quantity'],
            ['Photography', 'Product, on-body and lifestyle photos', 'Varies'],
            ['Shopify plan', 'Store, checkout and hosting', 'Basic $39 a month billed monthly, or $29 a month billed yearly'],
            ['Domain and apps', 'Your web address and any paid apps', 'Varies'],
            ['Business setup', 'Registration and any licenses where you live', 'Varies by state and country'],
            ['Launch marketing', 'Content, creators and paid ads', 'Varies: set a test budget you can afford to lose']
          ]
        },
        subsections: [
          {
            h3: 'Shopify plans as published',
            content: `On 1 December 2026, Shopify's pricing page listed Basic at $39 a month billed monthly or $29 a month billed yearly, Grow at $105 or $79, Advanced at $399 or $299, and Plus from $2,300 a month. It also advertised a free trial offer for new stores. Offers and prices change, so check the Shopify pricing page before you sign up. Shopify says there are no setup fees, and that a third-party transaction fee applies if you use a payment provider other than Shopify Payments (2% on Basic at the time of checking).`
          }
        ]
      },
      {
        id: 'pricing',
        h2: 'How do you price clothing so you make a profit?',
        content: `Start from landed cost: the garment, printing or making, labels, packaging and inbound shipping for one unit. Then add the costs of selling it: card fees, outbound shipping you do not charge for, returns and the ad spend it takes to win a customer. Clothing has returns and size exchanges, so leave room for them.

A simple check: if your landed cost is a hypothetical $20 and you sell at $50, your markup is 150% and your gross margin is 60%. Our markup calculator does this math for any cost and price, so you can see the margin before you commit to a retail price. If the margin only works with no ad spend at all, the price or the cost needs to change before launch, not after.`
      },
      {
        id: 'first-customers',
        h2: 'How do you get the first customers for a clothing brand?',
        content: `Most new clothing brands do not fail because of the product. They fail because nobody knows the product exists on launch day. Start building attention weeks before the drop.`,
        list: [
          '1. Post the making of the line: sketches, samples, fit fixes and fabric choices. It gives people a reason to care.',
          '2. Collect emails and SMS sign-ups with early access, not with a big discount that trains people to wait.',
          '3. Send samples to a small group of creators who already dress like your customer.',
          '4. Launch as a drop with a date, a countdown and limited quantities, then email the list on the day.',
          '5. Run small paid social tests on the best organic posts, and judge them on cost per purchase against your margin.'
        ],
        subsections: [
          {
            h3: 'When paid ads make sense',
            content: `Paid social works for apparel once you have a product people buy without a push from friends, enough margin to pay for ads and enough creative to test. Apparel ads depend on fresh creative: try-ons, styling videos, fit comparisons and creator content. We cover how we approach this on our apparel and fashion page.`
          }
        ]
      },
      {
        id: 'who-for',
        h2: 'Who should start a clothing brand, and when should you get help?',
        content: `A clothing brand suits founders who know a specific customer well, can create a steady flow of content and are willing to sell through several small drops before anything takes off. It is a harder fit if you want passive income, because fashion needs constant new product, photos and marketing.

You do not need an agency to launch. Many founders build the first store themselves. Bring in a Shopify agency when the store is holding sales back, for example when product pages convert poorly on mobile. Bring in a DTC marketing agency once you have product market fit and want to scale paid social. Brand Scaling works with brands doing about $20K to $2M+ a month, and our free Brand Growth Audit shows where growth is stuck.`
      }
    ],
    faqs: [
      { question: 'How much money do I need to start a clothing brand?', answer: `It depends on your production model. Print on demand needs the least money upfront because you pay per order, so your main costs are samples, a store and marketing. Private label and cut and sew need cash for minimum orders, samples and inventory. Get real quotes for each line item and keep a separate test budget for marketing.` },
      { question: 'Can I start a clothing line with no experience?', answer: `Yes, many founders do. Start with print on demand or simple private label pieces, which do not need pattern making or factory management. Learn which designs, sizes and colors sell, then move into more complex production. The skills that matter most early are knowing your customer, making content and managing cash.` },
      { question: 'Is print on demand good for a clothing brand?', answer: `Print on demand is a good way to test designs and audiences with little upfront risk. The trade-offs are a higher cost per unit, less control over quality and shipping times, and blanks that other brands also use. Many brands start with it and move best sellers to their own production once demand is proven.` },
      { question: 'What platform should I use to sell my clothing?', answer: `Most new clothing brands use Shopify for their own store because it handles products, variants, checkout and shipping in one place. On 1 December 2026, the Basic plan was listed at $39 a month billed monthly or $29 a month billed yearly. Check Shopify's pricing page for current prices and offers before you sign up.` },
      { question: 'How many products should my first clothing drop have?', answer: `Keep the first drop small, often three to six products in a tight color range. A small drop is cheaper to sample, photograph and stock, and it makes the launch message clear. You also learn faster, because sales data from a few products shows which designs and sizes to reorder.` },
      { question: 'Do I need to register a business to sell clothes?', answer: `In most places you need to register a business, collect sales tax where required and follow the labeling rules for clothing. The rules depend on where you live and where you sell. Check with your state or local government and the FTC's labeling guidance. This is general information, not legal or financial advice.` }
    ]
  },

  // 2. How to start an ecommerce business
  {
    slug: 'how-to-start-an-ecommerce-business',
    title: 'How to Start an Ecommerce Business: 10 Steps From Idea to First Sale',
    titleTag: 'How to Start an Ecommerce Business | Brand Scaling',
    metaDescription: 'How to start an ecommerce business in 10 steps: pick a model and product, list your startup costs, set up Shopify and win your first sales.',
    primaryKeyword: 'how to start an ecommerce business',
    secondaryKeywords: ['how to start an online business', 'ecommerce business models', 'ecommerce startup costs', 'how to start an online store', 'own store vs marketplace'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readTime: '10 min read',
    category: 'Strategy & Scaling',
    relatedLinks: [
      { href: '/shopify-agency', title: 'Shopify Agency', text: 'Have the store built and set up to convert paid traffic.' },
      { href: '/tools/markup-calculator', title: 'Markup Calculator', text: 'Check your margin before you set a single price.' },
      { href: '/blog/product-ideas', title: 'Product Ideas', text: 'Where to find product ideas and how to test them.' },
      { href: '/compare/shopify-vs-woocommerce', title: 'Shopify vs WooCommerce', text: 'Which platform fits a new store.' },
      { href: '/', title: 'Brand Scaling', text: 'DTC growth agency for ecommerce brands, based in New York.' }
    ],
    author,
    directAnswer: `To start an ecommerce business, choose a business model and a product with healthy margin, check demand before you buy stock, register the business, build a store on a platform such as Shopify, set up payments, shipping and returns, then drive your first traffic with content, email and small paid tests judged against your break-even numbers.`,
    definitionBox: {
      term: 'Ecommerce business',
      definition: 'A business that sells products or services online and takes payment through a website, app or marketplace. It can make its own products, buy them wholesale, sell under its own label or pass orders to a supplier who ships them.'
    },
    tableOfContents: [
      { id: 'steps', text: 'How to start an ecommerce business in 10 steps' },
      { id: 'models', text: 'Which ecommerce business model should you choose?' },
      { id: 'own-store-vs-marketplace', text: 'Should you sell on your own store or a marketplace?' },
      { id: 'costs', text: 'How much does it cost to start an ecommerce business?' },
      { id: 'setup', text: 'What do you need to set up before launch?' },
      { id: 'first-sales', text: 'How do you get your first sales?' },
      { id: 'who-for', text: 'Who this suits, and when to get help' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'steps',
        h2: 'How to start an ecommerce business in 10 steps',
        content: `Most guides on how to start an online business begin with the website. We start with the product and the numbers, because a good store cannot fix a product nobody wants or a price that leaves no margin.`,
        list: [
          '1. Pick a customer and a problem you understand, ideally one you have yourself.',
          '2. Choose a business model: dropshipping, print on demand, private label, wholesale or making your own product.',
          '3. Shortlist products and check demand with search data, competitor stores, reviews and social content.',
          '4. Get real costs from suppliers and calculate landed cost per unit.',
          '5. Set prices with a markup calculator and check the margin still works after fees, shipping and ad spend.',
          '6. Register the business, get any tax registrations you need and open a separate business bank account.',
          '7. Order samples and test the product yourself before you sell it.',
          '8. Build the store: product pages, photos, shipping, returns, policies and payments.',
          '9. Place test orders end to end, including a refund, so you know checkout, emails and fulfillment work.',
          '10. Launch to a warm audience first, then test paid traffic in small steps.'
        ]
      },
      {
        id: 'models',
        h2: 'Which ecommerce business model should you choose?',
        content: `The model you choose decides how much cash you need, how much control you have over the product and how easy you are to copy. There is no best model, only a best fit for your cash, skills and time.`,
        table: {
          headers: ['Model', 'How it works', 'Upfront cash', 'Control and margin', 'Main risk'],
          rows: [
            ['Dropshipping', 'A supplier ships each order for you', 'Low', 'Low control, thinner margin', 'Slow shipping and easy to copy'],
            ['Print on demand', 'A partner prints your design per order', 'Low', 'Some control, thinner margin', 'Generic blanks and quality'],
            ['Private label', 'A manufacturer makes a product under your brand', 'Medium to high', 'More control, better margin', 'Minimum orders and unsold stock'],
            ['Wholesale or curated retail', 'You buy other brands\' products to resell', 'Medium', 'Curation control, set by brand pricing', 'Competing on price'],
            ['Make your own', 'You create the product yourself', 'Varies', 'Full control', 'Time and capacity limits']
          ]
        },
        subsections: [
          {
            h3: 'Selling without holding stock',
            content: `If you want to test products without inventory, Shopify Collective is one option inside Shopify. Shopify says retailers can import products from Shopify brands, Collective routes orders to the supplier who ships them direct to the customer, and the retailer pays the supplier only for products sold once they have shipped (checked on 1 December 2026).`
          }
        ]
      },
      {
        id: 'own-store-vs-marketplace',
        h2: 'Should you sell on your own store or on a marketplace?',
        content: `The main alternative to your own store is a marketplace such as Amazon or Etsy. Marketplaces bring shoppers who are already searching, but they control the customer relationship, the rules and the fees. Your own store means you have to bring every visitor yourself, but you own the customer data, the brand experience and the email list.

Many brands use both: a marketplace for search demand and their own store for repeat buyers and paid social traffic. Check each marketplace's own fee page before you decide, because fees change and differ by category.`,
        table: {
          headers: ['Factor', 'Own store (for example Shopify)', 'Marketplace'],
          rows: [
            ['Traffic', 'You bring it yourself', 'Built-in shoppers'],
            ['Customer data', 'You own the list', 'Limited or none'],
            ['Branding', 'Full control', 'Set by the marketplace layout'],
            ['Fees', 'Plan fee plus payment fees', 'Marketplace fees, check their fee page'],
            ['Best for', 'Brands building repeat buyers', 'Products people actively search for']
          ]
        }
      },
      {
        id: 'costs',
        h2: 'How much does it cost to start an ecommerce business?',
        content: `Startup costs range from very little to a large inventory bet, depending on your model. List each line item and get real quotes. The only fixed prices below are Shopify's published plans, checked on 1 December 2026.`,
        table: {
          headers: ['Cost line item', 'Typical cost'],
          rows: [
            ['Business registration and licenses', 'Varies by state and country'],
            ['Product samples', 'Varies by supplier'],
            ['First inventory', 'None for dropshipping or print on demand; varies for stock models'],
            ['Store platform', 'Shopify Basic: $39 a month billed monthly or $29 a month billed yearly'],
            ['Payment processing', 'Shopify Payments online card rate on Basic from 2.9% + 30 cents'],
            ['Domain, theme and apps', 'Free options exist; paid ones vary'],
            ['Photography and content', 'Varies'],
            ['Packaging and shipping supplies', 'Varies by product'],
            ['Marketing tests', 'Varies: a budget you can afford to lose while you learn']
          ]
        },
        subsections: [
          {
            h3: 'Shopify plans as published on 1 December 2026',
            content: `Shopify's pricing page listed four plans: Basic at $39 a month billed monthly or $29 a month billed yearly, Grow at $105 or $79, Advanced at $399 or $299, and Plus from $2,300 a month. It also advertised a trial offer for new stores, and it says there are no setup fees. Plans, offers and rates change, so check Shopify's pricing page before you sign up.`
          }
        ]
      },
      {
        id: 'setup',
        h2: 'What do you need to set up before launch?',
        content: `Before the first visitor arrives, make sure the basics work. A broken checkout or a missing returns page costs more sales than any design choice.

Set up product pages with clear photos, the price, delivery times and reviews when you have them. Add shipping, returns, privacy and terms pages. Connect payments and test a real order and a refund. Install analytics and your ad pixels so you can measure what happens from the first day. Set up a welcome email and an abandoned checkout email, because those two flows earn sales from traffic you already paid for.

On the legal side, register the business, collect and pay sales tax where required and check any product rules for your category. This is general information, not legal or financial advice.`
      },
      {
        id: 'first-sales',
        h2: 'How do you get your first sales?',
        content: `Start with people who already know you: friends, followers and anyone who joined a waitlist. Their orders test the store and give you your first reviews. Then add one traffic channel at a time and learn it properly.

For most consumer products that is content on TikTok, Instagram and short video, followed by small paid social tests. Judge every test against your break-even cost per purchase, not against another brand's ROAS. When an ad works, put more budget behind it in steps and keep testing new creative, because even good ads tire over time.`
      },
      {
        id: 'who-for',
        h2: 'Who should start an ecommerce business, and when should you get help?',
        content: `Ecommerce suits people who like testing, are comfortable with numbers and can live with slow early months. It is less suited to anyone expecting quick, passive income: the work is in finding the product, making content and fixing what the data shows.

Many founders build the first store alone. A Shopify agency helps when the store itself is the bottleneck, for example slow mobile pages or a weak product page. A DTC marketing agency helps once a product sells and you want to scale paid traffic with more creative. Brand Scaling works with brands doing about $20K to $2M+ a month. If that is you, start with our free Brand Growth Audit.`
      }
    ],
    faqs: [
      { question: 'What is the easiest ecommerce business to start?', answer: `Dropshipping and print on demand are the easiest to start because you do not buy stock upfront. They are not the easiest to make profitable, since margins are thinner and products are easy to copy. Many founders use them to test demand, then move best sellers to private label once they know what sells.` },
      { question: 'How much money do I need to start an online store?', answer: `It depends on your model. A store with no inventory mainly needs a platform plan, samples, content and a marketing test budget. A stock-based brand also needs money for minimum orders and packaging. On 1 December 2026, Shopify Basic was listed at $39 a month billed monthly or $29 a month billed yearly.` },
      { question: 'Do I need a business license to sell online?', answer: `Many places require you to register a business, and some require licenses or permits depending on your location and product. You may also need to collect sales tax. Rules differ by state and country, so check with your local and state government. This is general information, not legal or financial advice.` },
      { question: 'Should I start on Amazon or build my own store?', answer: `A marketplace gives you shoppers who are already searching, but it controls the fees, the rules and the customer relationship. Your own store means you bring the traffic, but you own the customer list and brand experience. Many brands do both, using a marketplace for search demand and their own store for repeat buyers.` },
      { question: 'How long does it take to make the first sale?', answer: `It varies widely. Founders who build an audience before launch can sell on day one. Founders who launch to nobody often wait weeks. The fastest route is to line up warm demand first, such as a waitlist or creator content, then add paid traffic once the store and tracking are tested.` },
      { question: 'What should I sell online?', answer: `Look for a product with a clear customer, a problem it solves, room for a healthy margin after fees and shipping, and a way to stand out from competitors. Check demand with search data, reviews and social content before you buy stock. Our product ideas guide lists categories and a simple way to test them.` }
    ]
  },

  // 3. How to start a candle business
  {
    slug: 'how-to-start-a-candle-business',
    title: 'How to Start a Candle Business: Steps, Costs and How to Sell Online',
    titleTag: 'How to Start a Candle Business | Brand Scaling',
    metaDescription: 'How to start a candle business from home: 10 steps from test burns to launch, every startup cost line item, pricing for profit and where to sell online.',
    primaryKeyword: 'how to start a candle business',
    secondaryKeywords: ['how to start a candle business from home', 'candle business startup costs', 'how to price candles', 'how to sell candles online', 'white label candles'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readTime: '9 min read',
    category: 'Strategy & Scaling',
    relatedLinks: [
      { href: '/tools/markup-calculator', title: 'Markup Calculator', text: 'Price each candle so it leaves real margin.' },
      { href: '/shopify-agency', title: 'Shopify Agency', text: 'Product pages and bundles built to convert.' },
      { href: '/for/home-goods', title: 'Home Goods Marketing', text: 'How we grow home and lifestyle brands.' },
      { href: '/blog/product-ideas', title: 'Product Ideas', text: 'More product ideas and how to test them.' },
      { href: '/', title: 'Brand Scaling', text: 'DTC growth agency for ecommerce brands, based in New York.' }
    ],
    author,
    directAnswer: `To start a candle business, choose a niche and scent story, learn your wax, wick and vessel combinations through repeated test burns, check the safety and labeling rules where you sell, cost each candle line by line, price for margin, then sell through your own Shopify store, local markets and creators before adding paid ads.`,
    definitionBox: {
      term: 'Test burn',
      definition: 'Lighting a finished sample candle under controlled conditions and watching how it behaves: flame size, melt pool, soot, scent throw and how it ends. Makers repeat test burns for every wax, wick, fragrance and vessel combination before they sell it.'
    },
    tableOfContents: [
      { id: 'steps', text: 'How to start a candle business in 10 steps' },
      { id: 'testing', text: 'How do you develop a candle that is ready to sell?' },
      { id: 'safety-labels', text: 'What safety and labeling rules apply to candles?' },
      { id: 'costs', text: 'How much does it cost to start a candle business?' },
      { id: 'pricing', text: 'How should you price candles?' },
      { id: 'handmade-vs-white-label', text: 'Handmade or white label candles?' },
      { id: 'selling', text: 'Where should you sell candles online?' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'steps',
        h2: 'How to start a candle business in 10 steps',
        content: `Candles look simple, which is why the market is crowded. The businesses that last pick a clear angle and treat product testing seriously. Here is the order we suggest.`,
        list: [
          '1. Choose a niche: a scent story, a style, a customer or an occasion such as gifting, wellness or home fragrance for a specific room.',
          '2. Decide whether you will pour candles yourself or work with a white label maker.',
          '3. Pick your core materials: wax type, wick type and vessel.',
          '4. Make small test batches and run repeated test burns for every combination.',
          '5. Write down your recipe and process so every batch comes out the same.',
          '6. Check the safety, labeling and insurance requirements that apply where you make and sell.',
          '7. Cost each candle line by line and set prices with a markup calculator.',
          '8. Design labels and packaging that protect the candle in shipping.',
          '9. Build a Shopify store with scent descriptions, burn time guidance and care instructions.',
          '10. Launch a small range, gather reviews, then add scents and bundles based on what sells.'
        ]
      },
      {
        id: 'testing',
        h2: 'How do you develop a candle that is ready to sell?',
        content: `Every wax, wick, fragrance and vessel combination behaves differently. Changing one of them, even the fragrance load or the jar width, can change how the candle burns. That is why makers test each final combination, not just each ingredient.

Keep a log for every test: the recipe, the wick size, the vessel, the cure time, and what you saw at each stage of the burn. Note the flame height, the melt pool, any soot or tunneling and how strong the scent is cold and when lit. Only sell a combination after it has passed repeated burns. Your suppliers often publish guidance for their own waxes and wicks, so read it and follow it.

This is also the step that protects your brand. A candle that tunnels or smokes leads to returns and poor reviews, which are hard to recover from in a crowded category.`
      },
      {
        id: 'safety-labels',
        h2: 'What safety and labeling rules apply to candles?',
        content: `Candles are a fire risk, so safety warnings and clear labeling matter. Requirements depend on where you make and sell, and they can include product labeling, warning statements, ingredient or allergen information for fragrances, and business insurance.

We could not verify the specific rules from official sources for this guide, so we do not list them here. In the US, check the current guidance from the Consumer Product Safety Commission and the Federal Trade Commission, and ask your state about selling handmade goods. Outside the US, check your national product safety regulator. Your fragrance and wax suppliers can also tell you what documentation they provide.

This section is general information, not legal advice. Speak to a qualified professional if you are unsure what applies to you.`
      },
      {
        id: 'costs',
        h2: 'How much does it cost to start a candle business?',
        content: `A home candle business can start small, but costs add up across materials, testing and packaging. Build your budget from real supplier quotes using the line items below. The only fixed prices shown are Shopify's published plans, checked on 1 December 2026.`,
        table: {
          headers: ['Cost line item', 'What it covers', 'Typical cost'],
          rows: [
            ['Wax, wicks and fragrance', 'Raw materials for test and sale batches', 'Varies by supplier and volume'],
            ['Vessels and lids', 'Jars, tins or containers', 'Varies by style and order size'],
            ['Equipment', 'Melting pot, thermometer, scale, pouring tools', 'Varies'],
            ['Testing', 'Materials used up in test burns', 'Varies with how many combinations you test'],
            ['Labels and packaging', 'Warning and brand labels, boxes, protective shipping packaging', 'Varies'],
            ['Insurance', 'Product liability or business insurance', 'Varies: get quotes'],
            ['Shopify plan', 'Online store and checkout', 'Basic $39 a month billed monthly, or $29 a month billed yearly'],
            ['Photography and marketing', 'Product photos, content, ads', 'Varies']
          ]
        }
      },
      {
        id: 'pricing',
        h2: 'How should you price candles?',
        content: `Add up the cost of one finished candle: wax, wick, fragrance, vessel, lid, labels, box and a share of the materials you used in testing. Then add the costs of selling it online: card fees, packaging that survives shipping, any free shipping you offer and the cost of winning a customer.

Candles are heavy and fragile for their price, so shipping often decides whether a single candle is profitable. Bundles and sets help: they raise order value while the shipping cost per order stays similar. Use our markup calculator to see your markup and margin at each price, and check that single candles and bundles both make money after shipping.`
      },
      {
        id: 'handmade-vs-white-label',
        h2: 'Handmade or white label candles: which should you start with?',
        content: `The main alternative to pouring your own candles is white label: a maker produces candles and you sell them under your brand. Handmade gives you full control over the product and story. White label lets you focus on brand and marketing, but you depend on the maker's quality and minimum orders, and other brands may sell similar products.`,
        table: {
          headers: ['Factor', 'Handmade', 'White label'],
          rows: [
            ['Product control', 'Full', 'Limited to the maker\'s options'],
            ['Time per order', 'High: you pour, cure and pack', 'Low: you sell and ship or the maker ships'],
            ['Upfront cost', 'Equipment and materials', 'Minimum order quantities'],
            ['Story', 'Strong maker story', 'Brand and scent story'],
            ['Scaling limit', 'Your production capacity', 'Your cash and the maker\'s capacity']
          ]
        }
      },
      {
        id: 'selling',
        h2: 'Where should you sell candles online, and who is this for?',
        content: `Most candle brands combine their own store with local markets, gift shops and creator content. Your own Shopify store lets you sell bundles, build an email list and run seasonal drops, which suit candles well because gifting peaks around holidays. Short video works for candles: the pour, the first light, the melt pool and the room it suits.

A candle business suits makers who enjoy product testing and can build a recognizable look. It is harder for anyone who wants to compete only on price. When you are ready to grow, a Shopify agency can improve product pages and bundles, and a DTC marketing agency can scale paid social once you have proven sellers. Brand Scaling's free Brand Growth Audit is a good place to start.`
      }
    ],
    faqs: [
      { question: 'Can I start a candle business from home?', answer: `Many candle businesses start at home. Before you do, check your local rules on home businesses, any requirements for making and selling candles where you live, and whether your home insurance covers it. Set up a safe, clean workspace and keep careful batch records. This is general information, not legal advice.` },
      { question: 'Is a candle business profitable?', answer: `It can be, but it is not automatic. Profit depends on your costs per candle, shipping, returns from breakage and the cost of winning customers in a crowded market. Price from your real costs, sell bundles to spread shipping costs, and build a repeat customer base through email and seasonal launches.` },
      { question: 'What is the best wax for a candle business?', answer: `There is no single best wax. Each type behaves differently with different wicks, fragrances and vessels, and each suits a different brand story. Choose a wax that fits your positioning, follow your supplier's guidance, then test every final combination with repeated burns before you sell it.` },
      { question: 'Do I need insurance to sell candles?', answer: `Many sellers carry product liability or business insurance because candles involve fire risk, and some markets and retailers ask for proof of insurance. Requirements vary by location and sales channel, so get advice from an insurance professional. This is general information, not legal or financial advice.` },
      { question: 'How do I make my candle brand stand out?', answer: `Pick a clear angle: a scent story, a design style, a customer or an occasion. Make every touchpoint match it, from the vessel and label to the photos and product names. Then show the product in use with short video, because scent is hard to sell with words alone.` },
      { question: 'Where can I sell candles besides my own website?', answer: `Common options include local markets and craft fairs, gift and home shops buying wholesale, pop-ups and online marketplaces. Each has its own fees and rules, so check them first. Many brands use these channels to find customers, then bring repeat buyers back to their own store through email.` }
    ]
  },

  // 4. How to start an online boutique
  {
    slug: 'how-to-start-an-online-boutique',
    title: 'How to Start an Online Boutique: Sourcing, Costs and Launch Steps',
    titleTag: 'How to Start an Online Boutique | Brand Scaling',
    metaDescription: 'How to start an online boutique: choose a niche, source from wholesale or dropship suppliers, list every startup cost, set up Shopify and launch.',
    primaryKeyword: 'how to start an online boutique',
    secondaryKeywords: ['how to start a boutique online', 'online clothing boutique', 'boutique wholesale suppliers', 'online boutique startup costs', 'boutique vs clothing brand'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readTime: '9 min read',
    category: 'Strategy & Scaling',
    relatedLinks: [
      { href: '/for/apparel-fashion', title: 'Apparel and Fashion Marketing', text: 'How we grow fashion stores with paid social.' },
      { href: '/shopify-agency', title: 'Shopify Agency', text: 'Boutique stores built for mobile shoppers.' },
      { href: '/tools/markup-calculator', title: 'Markup Calculator', text: 'Set retail prices from wholesale costs.' },
      { href: '/blog/how-to-start-a-clothing-brand', title: 'How to Start a Clothing Brand', text: 'The route if you want to make your own line.' },
      { href: '/', title: 'Brand Scaling', text: 'DTC growth agency for ecommerce brands, based in New York.' }
    ],
    author,
    directAnswer: `To start an online boutique, choose a tight niche and customer, decide how you will source (wholesale, dropshipping or your own label), register the business, build a Shopify store with strong photos and a clear size guide, price from landed cost with healthy margin, then launch new arrivals regularly to an audience built on social and email.`,
    definitionBox: {
      term: 'Online boutique',
      definition: 'A small online store that sells a curated selection of products, usually clothing and accessories, chosen for a specific customer and style. Unlike a clothing brand, a boutique mostly sells products made by other brands or suppliers.'
    },
    tableOfContents: [
      { id: 'boutique-vs-brand', text: 'Online boutique or clothing brand?' },
      { id: 'steps', text: 'How to start an online boutique in 10 steps' },
      { id: 'sourcing', text: 'Where do online boutiques get their products?' },
      { id: 'costs', text: 'How much does it cost to start an online boutique?' },
      { id: 'store', text: 'How do you set up the boutique store?' },
      { id: 'marketing', text: 'How do online boutiques get customers?' },
      { id: 'who-for', text: 'Who this suits, and when to get help' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'boutique-vs-brand',
        h2: 'Should you start an online boutique or a clothing brand?',
        content: `The main alternative to a boutique is starting your own clothing brand. A boutique curates products made by others, so your edge is taste, styling and service. A clothing brand designs and makes its own products, so your edge is the product itself.

A boutique is usually faster to start because you skip design, sampling and production. The trade-off is that other stores can buy the same products, so you compete on curation, content and customer experience rather than on owning the design. Many boutiques add a few private label pieces later, once they know what their customers buy.`,
        table: {
          headers: ['Factor', 'Online boutique', 'Clothing brand'],
          rows: [
            ['Products', 'Curated from other brands and suppliers', 'Designed and made for you'],
            ['Time to launch', 'Shorter', 'Longer: design, samples, production'],
            ['What makes you different', 'Taste, styling, service', 'The product and the brand'],
            ['Pricing control', 'Limited by wholesale costs and brand pricing', 'Full'],
            ['Main risk', 'Competing on the same products', 'Unsold inventory of your own designs']
          ]
        }
      },
      {
        id: 'steps',
        h2: 'How to start an online boutique in 10 steps',
        content: `Here is the order we suggest for anyone learning how to start a boutique online.`,
        list: [
          '1. Define your customer and style in one sentence, such as "workwear for petite women" or "vintage-inspired dresses for weddings".',
          '2. Study boutiques that serve that customer: price points, product mix, photos and how often they add new arrivals.',
          '3. Choose your sourcing model: wholesale, dropshipping, a supplier network or your own label.',
          '4. Contact suppliers, compare terms and order samples to check quality and sizing.',
          '5. Register the business, set up sales tax where required and open a business bank account.',
          '6. Calculate landed cost and set retail prices with a markup calculator.',
          '7. Shoot products on a model or styled flat lays with consistent lighting, plus a clear size guide.',
          '8. Build a Shopify store with collections, filters, shipping and returns pages and a simple checkout.',
          '9. Grow an audience before launch with styling content, try-ons and an email or SMS waitlist.',
          '10. Launch, then add new arrivals on a regular schedule so customers have a reason to come back.'
        ]
      },
      {
        id: 'sourcing',
        h2: 'Where do online boutiques get their products?',
        content: `Sourcing decides your margin, your quality and how unique your store looks. Most boutiques use one main model and mix in others over time.

Wholesale means buying stock from brands or wholesalers, often at trade shows or through online wholesale marketplaces. Dropshipping means a supplier ships each order for you, so you hold no stock. Shopify Collective is a supplier network inside Shopify: Shopify says retailers can import products from Shopify brands without holding inventory, orders are routed to the supplier who ships direct to the customer, and the retailer pays the supplier only for products sold once they have shipped (checked on 1 December 2026).`,
        table: {
          headers: ['Sourcing model', 'Upfront stock', 'Margin', 'Control over quality and shipping'],
          rows: [
            ['Wholesale', 'Yes', 'Usually better than dropshipping', 'High: you inspect and ship'],
            ['Dropshipping', 'No', 'Usually thinner', 'Low: the supplier ships'],
            ['Shopify Collective', 'No, per Shopify', 'Set by supplier terms', 'Medium: the supplier ships'],
            ['Own label', 'Yes, with minimum orders', 'Usually the best', 'High']
          ]
        }
      },
      {
        id: 'costs',
        h2: 'How much does it cost to start an online boutique?',
        content: `Your biggest cost is usually first inventory if you buy wholesale. Dropshipping cuts that, but raises the cost per unit. Build a budget from real quotes using these line items. Shopify prices below were read on Shopify's pricing page on 1 December 2026.`,
        table: {
          headers: ['Cost line item', 'Typical cost'],
          rows: [
            ['First inventory', 'None for dropshipping; varies with wholesale minimums'],
            ['Samples', 'Varies by supplier'],
            ['Shopify plan', 'Basic $39 a month billed monthly, or $29 a month billed yearly'],
            ['Payment processing', 'Shopify Payments online card rate on Basic from 2.9% + 30 cents'],
            ['Photography and model', 'Varies'],
            ['Packaging and branded inserts', 'Varies'],
            ['Business registration', 'Varies by state and country'],
            ['Launch marketing', 'Varies: content, creators and small ad tests']
          ]
        }
      },
      {
        id: 'store',
        h2: 'How do you set up the boutique store?',
        content: `Most boutique shoppers buy on their phones, so design for mobile first. Show each product on a person, add close-ups of fabric and details, and give measurements, not just sizes. A clear size guide and an easy returns page reduce the doubts that stop people buying clothes online.

Organize collections the way your customer shops: by occasion, by new arrivals and by best sellers. Keep checkout simple. Set up welcome, abandoned cart and back-in-stock emails early, because boutique customers often return for new arrivals. If you want help, a Shopify agency can build the theme, collections and product pages for you.`,
        table: shopifyPlanTable,
        subsections: [
          {
            h3: 'Shopify plans as published',
            content: `The table above shows the plan prices and online card rates Shopify listed on 1 December 2026. Shopify says there are no setup fees and that third-party transaction fees apply if you use a payment provider other than Shopify Payments. Check Shopify's pricing page for current prices and offers.`
          }
        ]
      },
      {
        id: 'marketing',
        h2: 'How do online boutiques get customers?',
        content: `Boutiques win on personality. Show the owner, the styling and the story behind each new arrival. Try-on videos, outfit ideas and "how to wear it" posts give people a reason to follow and a reason to buy.`,
        list: [
          '1. Post new arrivals as styled try-ons before they go live, and send them to the email list first.',
          '2. Use live selling or stories to answer fit questions in real time.',
          '3. Work with local creators who dress like your customer.',
          '4. Test small paid social budgets on your best organic videos.',
          '5. Bring past buyers back with new arrival emails and early access.'
        ]
      },
      {
        id: 'who-for',
        h2: 'Who should start an online boutique, and when should you get help?',
        content: `An online boutique suits people with a strong eye for style, a clear customer in mind and the energy to post content and add new products often. It is a harder fit if you want to set up once and walk away, because boutiques depend on fresh arrivals.

When the store grows past what you can manage alone, a DTC marketing agency can take on paid social and creative while you focus on buying. Our apparel and fashion page shows how we approach fashion stores. Brand Scaling works with brands doing about $20K to $2M+ a month, and the free Brand Growth Audit is the first step.`
      }
    ],
    faqs: [
      { question: 'How much money do you need to start an online boutique?', answer: `It depends on how you source. Dropshipping or supplier networks need little or no inventory money, so your main costs are the store, samples, photos and marketing. Wholesale needs cash for minimum orders. On 1 December 2026, Shopify Basic was listed at $39 a month billed monthly or $29 a month billed yearly.` },
      { question: 'Can I start an online boutique with no inventory?', answer: `Yes. Dropshipping suppliers and supplier networks such as Shopify Collective let you list products without buying stock first. Shopify says Collective suppliers ship orders direct to customers and retailers pay only for products sold. The trade-off is less control over quality, packaging and delivery times, so order samples before you list anything.` },
      { question: 'Where do boutiques buy their clothes wholesale?', answer: `Boutiques buy from brands directly, from wholesalers, at fashion trade shows and through online wholesale marketplaces. Compare minimum orders, reorder terms, shipping times and return policies, and always order samples first to check quality and sizing. Building a relationship with a few reliable suppliers matters more than having many.` },
      { question: 'Do I need a business license for an online boutique?', answer: `In many places you need to register a business, and you may need a seller's permit or sales tax registration to sell or to buy wholesale without paying sales tax. Rules depend on your state and country, so check with your local government. This is general information, not legal or financial advice.` },
      { question: 'How do I make my online boutique stand out?', answer: `Pick a specific customer and style, and make every product, photo and post match it. Show real people wearing the clothes and give honest fit notes. Add new arrivals on a regular schedule. Over time, add a few private label pieces that only your boutique sells.` },
      { question: 'What is the difference between a boutique and a clothing brand?', answer: `A boutique curates products from other brands and suppliers, so its edge is taste, styling and service. A clothing brand designs and makes its own products, so its edge is the product itself. A boutique is often faster to launch, while a brand has more control over pricing and design.` }
    ]
  },

  // 5. How to start a jewelry business
  {
    slug: 'how-to-start-a-jewelry-business',
    title: 'How to Start a Jewelry Business: Models, Costs and Launch Plan',
    titleTag: 'How to Start a Jewelry Business | Brand Scaling',
    metaDescription: 'How to start a jewelry business: pick handmade, fine or fashion jewelry, list every startup cost, price for margin, shoot great photos and sell online.',
    primaryKeyword: 'how to start a jewelry business',
    secondaryKeywords: ['how to start a jewelry business from home', 'how to start a jewelry line', 'jewelry business startup costs', 'how to price jewelry', 'how to sell jewelry online'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readTime: '9 min read',
    category: 'Strategy & Scaling',
    relatedLinks: [
      { href: '/for/jewelry', title: 'Jewelry Brand Marketing', text: 'How we grow jewelry brands with paid social and creative.' },
      { href: '/tools/markup-calculator', title: 'Markup Calculator', text: 'Turn material and labor costs into a retail price.' },
      { href: '/shopify-agency', title: 'Shopify Agency', text: 'Product pages that sell small, detailed products.' },
      { href: '/for/luxury', title: 'Luxury Brand Marketing', text: 'Positioning and creative for higher price points.' },
      { href: '/', title: 'Brand Scaling', text: 'DTC growth agency for ecommerce brands, based in New York.' }
    ],
    author,
    directAnswer: `To start a jewelry business, choose a segment (handmade, fine, demi-fine or fashion jewelry), define your customer and style, source materials or a manufacturer, cost and price each piece for margin, describe metals and stones accurately, take sharp close-up photos, build a Shopify store and launch a focused first collection.`,
    definitionBox: {
      term: 'Demi-fine jewelry',
      definition: 'A trade term for jewelry that sits between fashion jewelry and fine jewelry, often using precious metals or plating over a base metal at a lower price than fine pieces. Exactly what it means varies by brand, so describe your materials precisely.'
    },
    tableOfContents: [
      { id: 'segments', text: 'What type of jewelry business should you start?' },
      { id: 'steps', text: 'How to start a jewelry business in 10 steps' },
      { id: 'handmade-vs-sourced', text: 'Handmade or manufactured jewelry?' },
      { id: 'costs', text: 'How much does it cost to start a jewelry business?' },
      { id: 'pricing', text: 'How should you price jewelry?' },
      { id: 'claims', text: 'How do you describe metals and stones correctly?' },
      { id: 'selling', text: 'How do you sell jewelry online, and who is this for?' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'segments',
        h2: 'What type of jewelry business should you start?',
        content: `Jewelry covers very different businesses. The segment you choose decides your material costs, your price points, how much trust you need to earn and how you market. Pick one before anything else.`,
        table: {
          headers: ['Segment', 'Typical materials', 'Upfront cost', 'What customers need to trust'],
          rows: [
            ['Handmade or artisan', 'Wire, beads, metal sheet, stones', 'Lower: tools and materials', 'Craft and uniqueness'],
            ['Fashion jewelry', 'Base metals, plating, crystals', 'Medium: minimum orders', 'Style and value'],
            ['Demi-fine', 'Precious metal or plated pieces', 'Medium to high', 'Material quality and wear'],
            ['Fine jewelry', 'Gold, platinum, precious stones', 'High: material and stock value', 'Authenticity and certification'],
            ['Personalized', 'Engraved or custom pieces', 'Varies', 'Accuracy and delivery time']
          ]
        }
      },
      {
        id: 'steps',
        h2: 'How to start a jewelry business in 10 steps',
        content: `Whether you are starting a jewelry business from home or launching a full jewelry line, the order of steps is similar.`,
        list: [
          '1. Choose your segment and the customer you serve, such as everyday minimal gold-tone pieces or handmade statement earrings.',
          '2. Study brands in that segment: price points, materials, packaging and how they photograph product.',
          '3. Decide whether you will make pieces yourself, work with a manufacturer or combine both.',
          '4. Source materials or samples and wear-test them for comfort, tarnish and durability.',
          '5. Design a first collection of a few pieces that work together, such as a necklace, earrings and a ring in one style.',
          '6. Cost every piece, including materials, labor, packaging and losses, then price with a markup calculator.',
          '7. Register the business, open a business bank account and check the rules for describing metals and stones.',
          '8. Shoot sharp close-ups, on-body photos and a short video for every piece.',
          '9. Build a Shopify store with clear material details, sizing, care instructions and returns.',
          '10. Launch to a warm audience, collect reviews and expand the pieces that sell.'
        ]
      },
      {
        id: 'handmade-vs-sourced',
        h2: 'Should you make jewelry by hand or work with a manufacturer?',
        content: `The main choice for most founders is handmade versus manufactured. Handmade gives you a strong maker story and low startup cost, but your time limits how much you can sell. Manufacturing lets you scale and keep consistent quality across many units, but needs minimum orders and careful quality checks.

Many brands start handmade, learn which designs sell, then move best sellers to a manufacturer while keeping a few handmade or limited pieces for the story.`,
        table: {
          headers: ['Factor', 'Handmade', 'Manufactured'],
          rows: [
            ['Startup cost', 'Lower', 'Higher: samples and minimum orders'],
            ['Capacity', 'Limited by your time', 'Limited by cash and the factory'],
            ['Consistency', 'Each piece varies', 'Consistent if quality control is good'],
            ['Story', 'Strong maker story', 'Design and brand story'],
            ['Best for', 'Testing designs and early sales', 'Scaling proven designs']
          ]
        }
      },
      {
        id: 'costs',
        h2: 'How much does it cost to start a jewelry business?',
        content: `Jewelry startup costs vary more than most categories because material values differ so much between fashion and fine pieces. Use these line items with real quotes. The only fixed prices shown are Shopify's published plans, checked on 1 December 2026.`,
        table: {
          headers: ['Cost line item', 'What it covers', 'Typical cost'],
          rows: [
            ['Tools and workspace', 'Pliers, cutters, polishing and soldering tools if you make by hand', 'Varies'],
            ['Materials or first stock', 'Metals, stones, findings, or a first production run', 'Varies widely by segment'],
            ['Samples', 'Prototypes from a manufacturer', 'Varies'],
            ['Packaging', 'Boxes, pouches, cards and anti-tarnish packaging', 'Varies'],
            ['Photography', 'Macro close-ups, on-body photos and video', 'Varies'],
            ['Shopify plan', 'Store and checkout', 'Basic $39 a month billed monthly, or $29 a month billed yearly'],
            ['Insurance and security', 'Especially for fine jewelry stock', 'Varies: get quotes'],
            ['Marketing', 'Content, creators and ad tests', 'Varies']
          ]
        }
      },
      {
        id: 'pricing',
        h2: 'How should you price jewelry?',
        content: `Start with the full cost of one piece: materials, findings, plating or finishing, your labor at an hourly rate you would accept, packaging and a share of losses from mistakes and returns. Then add selling costs such as card fees, shipping and the ad spend needed to win a customer.

Jewelry is light and easy to ship, which helps margin, but small pieces need a lot of trust to sell online at higher prices. Our markup calculator shows the markup and margin at any price, so you can test whether a piece still makes money after ad costs. If you sell to boutiques wholesale as well, make sure your wholesale price still leaves you a margin.`
      },
      {
        id: 'claims',
        h2: 'How do you describe metals and stones correctly?',
        content: `Buyers rely on your product descriptions to know what they are paying for, so be precise. Say exactly what the piece is made of, whether it is solid, plated or filled, what the base metal is and whether stones are natural, lab-grown or simulated. Vague or inflated claims lead to returns, bad reviews and possible legal trouble.

In the US, the Federal Trade Commission publishes guides on how jewelry and precious metals should be described. We could not fetch those guides for this article, so we do not summarize them here. Read the FTC's current jewelry guidance before you write product descriptions, and check local rules if you sell outside the US. Children's jewelry can carry extra safety requirements, so check those too. This is general information, not legal advice.`
      },
      {
        id: 'selling',
        h2: 'How do you sell jewelry online, and who is this for?',
        content: `Jewelry sells on detail and emotion. Show every piece close up and on a person, and use short videos that catch the light and show scale. Gifting is a large part of jewelry demand, so add gift wrap, gift notes and gift guides, and plan launches around holidays.

A jewelry business suits founders with a clear design point of view who are willing to invest in photography and content. Our jewelry page shows how we approach paid social for jewelry brands. When your store needs better product pages, a Shopify agency can help. When a collection sells and you want to scale, a DTC marketing agency can add creative volume and paid media. Brand Scaling's free Brand Growth Audit shows where to start.`
      }
    ],
    faqs: [
      { question: 'Can I start a jewelry business from home?', answer: `Yes, many jewelry businesses start at home, especially handmade ones. Check local rules for home businesses, register the business and keep stock secure, particularly if you work with precious metals or stones. Insurance is worth considering. This is general information, not legal or financial advice.` },
      { question: 'How much does it cost to start a jewelry business?', answer: `It depends on your segment. Handmade fashion jewelry can start with tools and a small stock of materials, while fine jewelry needs far more for materials, security and insurance. Add a store, packaging, photography and marketing. On 1 December 2026, Shopify Basic was listed at $39 a month billed monthly or $29 a month billed yearly.` },
      { question: 'Is a jewelry business profitable?', answer: `Jewelry can carry healthy margins because pieces are light and cheap to ship compared with their price. Profit is not guaranteed, though. It depends on your costs, how well you photograph and describe pieces, returns and the cost of winning customers. Price from full costs and test whether margins hold after ad spend.` },
      { question: 'What type of jewelry sells best online?', answer: `There is no single best type. Everyday pieces, personalized jewelry and gifts tend to suit online selling because they are easy to show on a person and easy to buy as a gift. The best type for you is one where you have a clear style, a defined customer and a margin that works.` },
      { question: 'How do I take good jewelry photos?', answer: `Use soft, even light, a clean background and a macro lens or a phone with a good close-up mode. Shoot each piece from several angles, on a person for scale and in short video to show how it catches the light. Keep the editing true to color so customers get what they expect.` },
      { question: 'Do I need to be a jeweler to start a jewelry brand?', answer: `No. Many founders design pieces and work with a manufacturer, focusing on brand, curation and marketing. You do need to understand materials well enough to describe them accurately and check quality. Order samples, wear them and test them before you sell anything.` }
    ]
  },

  // 6. Product ideas
  {
    slug: 'product-ideas',
    title: 'Product Ideas: 30 Ideas to Sell Online and How to Test Them',
    titleTag: 'Product Ideas to Sell Online and How to Test Them',
    metaDescription: 'Product ideas to sell online across 10 categories, where to find more, and a 7 step test to check demand and margin before you buy any stock.',
    primaryKeyword: 'product ideas',
    secondaryKeywords: ['product ideas to sell online', 'new product ideas', 'business product ideas', 'how to find product ideas', 'how to validate a product idea'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readTime: '10 min read',
    category: 'Strategy & Scaling',
    relatedLinks: [
      { href: '/blog/how-to-find-winning-products', title: 'How to Find Winning Products', text: 'Turn a product idea into a tested winner.' },
      { href: '/tools/markup-calculator', title: 'Markup Calculator', text: 'Check the margin on any product idea.' },
      { href: '/shopify-agency', title: 'Shopify Agency', text: 'Product pages that convert once you pick a product.' },
      { href: '/for/dropshipping', title: 'Dropshipping Marketing', text: 'How we approach paid social for dropshipping stores.' },
      { href: '/', title: 'Brand Scaling', text: 'DTC growth agency for ecommerce brands, based in New York.' }
    ],
    author,
    directAnswer: `Good product ideas solve a clear problem for a specific customer, leave room for healthy margin after fees, shipping and ad costs, and can be shown well in short video. Find them in customer reviews, search data, social content and your own frustrations, then test demand and margin before you buy stock.`,
    definitionBox: {
      term: 'Product idea vs winning product',
      definition: 'A product idea is a guess that a product might sell. A winning product is one that has been tested and shown to sell profitably, usually through real sales and ad tests. This guide covers ideas; our winning products guide covers testing.'
    },
    tableOfContents: [
      { id: 'good-idea', text: 'What makes a good product idea?' },
      { id: 'ideas', text: '30 product ideas to sell online' },
      { id: 'where-to-find', text: 'Where do you find new product ideas?' },
      { id: 'validate', text: 'How do you validate a product idea?' },
      { id: 'problem-vs-trend', text: 'Problem products or trend products?' },
      { id: 'who-for', text: 'Who this is for, and what to do next' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'good-idea',
        h2: 'What makes a good product idea?',
        content: `Lists of product ideas are easy to find. What matters is whether an idea fits you and can make money. Before you fall for an idea, check it against these questions.

Does it solve a real problem or meet a real desire for a specific person? Can you sell it at a price that leaves a healthy margin after product cost, shipping, payment fees, returns and the cost of winning a customer? Can you show it working in a few seconds of video? Can you improve on what is already sold, through better quality, design, bundling or service? And is it safe and legal to sell where you plan to sell it?

An idea that passes all five is worth testing. An idea that fails the margin question is not, however exciting it looks.`
      },
      {
        id: 'ideas',
        h2: '30 product ideas to sell online',
        content: `These are starting points grouped by category, not proven winners. For each one, ask who exactly would buy it, and what would make your version better than what is already sold. Categories that touch health, children, food or safety usually come with extra rules, so check them before you commit.`,
        table: {
          headers: ['Category', 'Product ideas', 'What to check first'],
          rows: [
            ['Home and organization', 'Drawer organizers, cable management kits, closet storage systems', 'Bulky items raise shipping costs'],
            ['Kitchen', 'Specialty cooking tools, storage containers, coffee accessories', 'Food-contact material rules'],
            ['Pets', 'Enrichment toys, travel accessories, grooming tools', 'Durability and pet safety'],
            ['Fitness', 'Resistance bands, home gym accessories, recovery tools', 'Crowded: needs a clear angle'],
            ['Beauty and personal care', 'Hair accessories, makeup tools, grooming kits', 'Ingredient and labeling rules for formulas'],
            ['Apparel and accessories', 'Niche graphic apparel, bags, hats', 'Sizing and returns'],
            ['Jewelry', 'Personalized pieces, everyday minimal jewelry, gift sets', 'Accurate material descriptions'],
            ['Home fragrance and decor', 'Candles, diffusers, wall art', 'Breakage and safety labeling'],
            ['Outdoor and travel', 'Packing organizers, camping accessories, travel comfort items', 'Seasonality'],
            ['Hobbies and crafts', 'Starter kits, specialist tools, refill supplies', 'Repeat purchase potential']
          ]
        }
      },
      {
        id: 'where-to-find',
        h2: 'Where do you find new product ideas?',
        content: `The best product ideas usually come from evidence, not inspiration. These sources show what people already want and what annoys them about current options.`,
        list: [
          '1. Read one-star to three-star reviews of best sellers in a category. Complaints are product briefs.',
          '2. Look at search suggestions and search trend tools for rising problem phrases.',
          '3. Watch short video content in a niche and note products people ask "where did you get that?" about.',
          '4. Browse ad libraries such as the Meta Ad Library to see which products brands keep paying to promote.',
          '5. Check communities and forums where your customer asks for recommendations.',
          '6. Look at your own hobbies and frustrations, where you know the problem better than most sellers.',
          '7. Browse supplier networks such as Shopify Collective, which Shopify says lets retailers import products from Shopify brands without holding inventory (checked on 1 December 2026).'
        ]
      },
      {
        id: 'validate',
        h2: 'How do you validate a product idea before buying stock?',
        content: `Validation means proving people will pay before you commit cash. Work through these steps in order, and stop at the first one an idea fails.`,
        list: [
          '1. Write who buys it, the problem it solves and why your version is better, in one sentence each.',
          '2. Check demand: search interest, competitor sales signals, reviews and social content.',
          '3. Get supplier quotes and work out landed cost per unit.',
          '4. Use a markup calculator to set a price, then check the margin still works after fees, shipping and ad spend.',
          '5. Order samples and use the product yourself.',
          '6. Make three to five short videos showing the product solving the problem, and post or test them.',
          '7. Run a small test: a product page, a preorder or a small paid social test, judged on cost per purchase against your break-even.'
        ],
        subsections: [
          {
            h3: 'From idea to winner',
            content: `An idea that passes these steps is a candidate, not a winner yet. Our guide on how to find winning products covers how to read ad tests, when to cut a product and when to put more budget behind it.`
          }
        ]
      },
      {
        id: 'problem-vs-trend',
        h2: 'Should you choose problem products or trend products?',
        content: `Most product ideas fall into two groups. Problem products solve an ongoing pain, such as poor sleep, messy cables or a dog that pulls on the lead. Trend products ride a moment, such as a viral style or a seasonal craze.

Trend products can sell fast, but demand can fade quickly and copycats arrive early. Problem products often sell more slowly at first but can keep selling for years and are easier to build a brand around. Many stores test trend products for cash flow, but build the business on problem products.`,
        table: {
          headers: ['Factor', 'Problem products', 'Trend products'],
          rows: [
            ['Demand', 'Steady, tied to an ongoing need', 'Spiky, tied to a moment'],
            ['Lifespan', 'Longer', 'Often short'],
            ['Competition', 'Builds over time', 'Copycats arrive fast'],
            ['Brand potential', 'High', 'Lower'],
            ['Inventory risk', 'Lower', 'Higher: demand can drop before stock sells']
          ]
        }
      },
      {
        id: 'who-for',
        h2: 'Who is this guide for, and what should you do next?',
        content: `This guide is for founders choosing a first product, dropshippers looking for a next test and brands adding a new product line. In each case the process is the same: shortlist ideas from evidence, check margin with real costs, then test with real buyers.

Once a product is selling, the store and the creative decide how far it scales. A Shopify agency can build product pages that convert paid traffic, and a DTC marketing agency can produce and test the 30 to 50+ new ad creatives a month that scaling usually needs. That is the work Brand Scaling does, and the free Brand Growth Audit is where we start.`
      }
    ],
    faqs: [
      { question: 'What are good product ideas for beginners?', answer: `Good beginner products are light, hard to break, simple to explain and not heavily regulated. Accessories, organization products and hobby supplies often fit. Avoid categories with extra safety or health rules, such as supplements, children's products or electrical items, until you understand them. Always check margin before you commit.` },
      { question: 'How do I know if a product idea is good?', answer: `A good idea has a clear buyer, solves a real problem, leaves healthy margin after every cost and can be shown well in short video. Test it before buying stock: get real supplier quotes, calculate margin, order samples and run a small sales test. Real purchases are the only proof that matters.` },
      { question: 'Where can I find product ideas for free?', answer: `Many good sources are free: customer reviews on best sellers, search suggestions, free trend tools, social video, community forums and ad libraries such as the Meta Ad Library. Your own frustrations and hobbies are another free source, because you already understand the problem and the customer.` },
      { question: 'Should I sell trending products or evergreen products?', answer: `Trending products can bring quick sales but often fade fast and attract copycats. Evergreen products that solve an ongoing problem usually sell more steadily and are easier to build a brand around. Many stores test trends for cash flow while building the main business on evergreen products.` },
      { question: 'How many product ideas should I test at once?', answer: `Test a small number at a time, often a few, so you can give each a fair budget and a few creative angles. Testing too many at once spreads money thin and makes results hard to read. Cut ideas that fail clearly, and put more budget behind the ones that sell.` },
      { question: 'What is the difference between a product idea and a winning product?', answer: `A product idea is an untested guess. A winning product has been tested and shown to sell at a profit, usually through real orders and paid ad tests. Our guide on how to find winning products explains how to run those tests and decide which ideas to scale.` }
    ]
  }
];
