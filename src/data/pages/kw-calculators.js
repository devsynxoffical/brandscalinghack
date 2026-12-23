// Calculator pages from the 1 Dec 2026 high-volume keyword plan (kind: 'tool').
// Fees for Stripe, Amazon and Etsy were read on the providers' own pages on 1 December 2026
// and are cited in each page's sources. Plain text only, no em dashes.

const AUDIT_CTA = (heading) => ({ heading, text: 'Book a free Brand Growth Audit. We work through your margins, fees and ad numbers with you and show which ones to fix first.' });

export default [
  {
    path: '/tools/markup-calculator',
    kind: 'tool',
    tool: 'markup',
    published: '2026-12-01',
    updated: '2026-12-23',
    primaryKeyword: 'markup calculator',
    secondaryKeywords: ['markup vs margin', 'how to calculate markup', 'markup percentage calculator', 'price from markup'],
    titleTag: 'Markup Calculator: Markup, Margin and Price | Brand Scaling',
    metaDescription: 'Free markup calculator. Enter cost and price to get markup, margin and profit, or set a target markup to find your selling price. Formula included.',
    h1: 'Markup Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How do you calculate markup?',
      answer: 'Markup is profit divided by cost. Subtract the cost from the selling price, divide by the cost and multiply by 100. A product that costs $20 and sells for $50 has a $30 profit, so the markup is 150%. Margin uses the same profit but divides by price, which gives 60%.'
    },
    intro: `This markup calculator shows the markup, gross margin and profit on a product from its cost and selling price. It also works the other way: enter the markup you want and it returns the price to charge.

Markup and margin are often mixed up, and the mix-up is expensive. A 50% markup is only a 33% margin, so a store that prices at "50% on top" and then plans its ad budget as if it keeps half of every sale will lose money. Use markup to set prices and margin to plan spend.`,
    sections: [
      {
        id: 'formula',
        h2: 'What is the markup formula?',
        content: `Markup = (selling price - cost) / cost

Gross margin = (selling price - cost) / selling price

Selling price for a target markup = cost x (1 + markup)

Markup from margin = margin / (1 - margin)

Margin from markup = markup / (1 + markup)`
      },
      {
        id: 'markup-vs-margin',
        h2: 'Markup vs margin: what is the difference?',
        content: `Both use the same profit. Markup compares it with cost; margin compares it with price. Markup is always the larger number.`,
        table: {
          headers: ['Markup', 'Gross margin', 'Price on a $20 cost'],
          rows: [['25%', '20%', '$25'], ['50%', '33.3%', '$30'], ['100%', '50%', '$40'], ['150%', '60%', '$50'], ['200%', '66.7%', '$60'], ['300%', '75%', '$80']]
        }
      },
      {
        id: 'worked-example',
        h2: 'Worked example: pricing a $20 product',
        content: `A brand pays $20 per unit, landed. At $50 it makes $30 of gross profit per unit. Markup is $30 / $20 = 150%. Margin is $30 / $50 = 60%.

If the brand wants a 200% markup instead, the price is $20 x 3 = $60, and the margin becomes 66.7%. Gross margin is before shipping, payment fees, returns and ads, so the money left to spend on ads per order is smaller than these figures suggest. Run the result through the break-even ROAS calculator before you set an ad budget.`
      },
      {
        id: 'what-markup',
        h2: 'What markup does an ecommerce product need?',
        content: `Enough to pay for everything between the factory and the customer's door, and still leave profit. For a DTC brand that sells through paid ads, the order value has to cover product cost, shipping, payment fees, returns and the ad cost of winning the order. That is why many DTC brands aim well above a 100% markup, while marketplace sellers with no ad cost can work on less. Check your own number with the steps below rather than copying a rule of thumb.`,
        list: [
          '1. Start from landed cost: supplier price, freight, duties and packaging.',
          '2. Add shipping, payment fees and a returns allowance per order.',
          '3. Decide the ad cost per order you can afford (your target CPA).',
          '4. Add the profit you want per order.',
          '5. Divide the total by the landed cost and subtract 1 to get the markup you need.'
        ]
      },
      {
        id: 'improve',
        h2: 'How to improve your markup without losing sales',
        content: `Raising the price is only one lever, and often not the best one.`,
        list: [
          'Lower landed cost with supplier terms, larger orders or cheaper packaging.',
          'Sell bundles and multi-packs, which raise order value while the extra units cost you only their product cost.',
          'Add perceived value with better product pages, proof and guarantees you can keep, so a higher price converts.',
          'Test price points on new customers before changing them for everyone.'
        ]
      }
    ],
    faqs: [
      { question: 'Is markup the same as profit margin?', answer: 'No. Markup divides profit by cost, and margin divides the same profit by the selling price. A product that costs $20 and sells for $40 has a 100% markup but a 50% margin. Use markup when setting prices and margin when planning budgets, because margin is the share of each sale you keep.' },
      { question: 'How do I convert margin to markup?', answer: 'Divide the margin by one minus the margin. A 40% margin is 0.40 / 0.60, which is a 66.7% markup. To go the other way, divide markup by one plus markup: a 100% markup is 1.00 / 2.00, a 50% margin. The table on this page lists common pairs.' },
      { question: 'What is a good markup for ecommerce?', answer: 'There is no single good markup. It has to cover product cost, shipping, payment fees, returns and the ad cost of each order, and still leave profit. Brands that buy customers through paid ads usually need a higher markup than marketplace sellers who rely on organic traffic. Work it out from your own costs.' },
      { question: 'Should markup include shipping costs?', answer: 'Calculate markup on landed product cost, then check that the price also covers outbound shipping, payment fees and returns. If you offer free shipping, add your average shipping cost per order to the product cost before you calculate, otherwise the markup will look healthier than it really is.' },
      { question: 'How do I mark up a price by a percentage?', answer: 'Multiply the cost by 1 plus the markup as a decimal. A product that costs $20 with a 50% markup sells for $20 x 1.5 = $30. With a 150% markup it sells for $20 x 2.5 = $50. To work backwards from a price, subtract the cost, then divide by the cost: ($30 - $20) / $20 = 50% markup.' },
      { question: 'What is the difference between markup and markdown?', answer: 'Markup is what you add to cost to set the selling price. Markdown is a reduction taken off the selling price, such as a sale discount. They are measured against different numbers, so they do not cancel out. A $20 product marked up 50% sells for $30. A 20% markdown takes it to $24, which leaves a markup of 20%, not 30%.' },
      { question: 'How does markup affect my ad budget?', answer: 'Markup sets your contribution margin, and contribution margin sets the most you can pay in ads per order. A higher markup raises your break-even CPA and lowers your break-even ROAS, which gives your ads more room to find customers. Use the break-even ROAS calculator once your price is set.' }
    ],
    related: ['/tools', '/tools/break-even-roas-calculator', '/tools/profit-margin-calculator', '/tools/break-even-cpa-calculator', '/glossary/shopify-terms', '/ecommerce-ppc-agency'],
    cta: AUDIT_CTA('Need help setting prices your ads can afford?')
  },

  {
    path: '/tools/roi-calculator',
    kind: 'tool',
    tool: 'roi',
    published: '2026-12-01',
    updated: '2026-12-22',
    primaryKeyword: 'roi calculator',
    secondaryKeywords: ['return on investment calculator', 'how to calculate roi', 'marketing roi calculator', 'roi vs roas'],
    titleTag: 'ROI Calculator: Return on Investment | Brand Scaling',
    metaDescription: 'Free ROI calculator. Enter what you invested and what came back to get ROI, net profit and return multiple, with the formula and a marketing example.',
    h1: 'ROI Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How do you calculate ROI?',
      answer: 'ROI is net profit divided by the amount invested. Subtract the investment from what it returned, divide by the investment and multiply by 100. Investing $10,000 and getting $14,500 back is a $4,500 profit and a 45% ROI. For marketing, count profit, not revenue, as the return.'
    },
    intro: `This ROI calculator works out return on investment from two numbers: what you put in and what came back. It returns ROI as a percentage, the net profit and the return multiple.

ROI is the right number for decisions where money goes in and profit comes out: a new channel, an agency, a piece of software, a stock order. For marketing, the trap is using revenue as the return. Revenue is not profit, so an ad campaign can show a strong ROAS and still have a negative ROI once product and fulfilment costs are paid.`,
    sections: [
      {
        id: 'formula',
        h2: 'What is the ROI formula?',
        content: `ROI = (amount returned - amount invested) / amount invested

Net profit = amount returned - amount invested

Return multiple = amount returned / amount invested

For marketing ROI, the amount returned should be gross profit from the sales the marketing produced, not revenue.`
      },
      {
        id: 'worked-example',
        h2: 'Worked example: ROI on an ad campaign',
        content: `A brand spends $10,000 on ads. The ads produce $36,250 in sales at a 40% contribution margin before ads, which is $14,500 of contribution. The return is $14,500 against $10,000 invested, so ROI is ($14,500 - $10,000) / $10,000 = 45%, and the return multiple is 1.45x.

The same campaign has a ROAS of 3.63x ($36,250 / $10,000). That is why ROAS and ROI must not be compared directly: ROAS uses revenue, ROI uses profit.`
      },
      {
        id: 'roi-vs-roas',
        h2: 'ROI vs ROAS: which should you use?',
        content: `Use ROAS to manage ad campaigns day to day, and ROI to decide whether a channel, agency or project is worth the money.`,
        table: {
          headers: ['', 'ROAS', 'ROI'],
          rows: [['Formula', 'Revenue / ad spend', '(Profit - investment) / investment'], ['Uses', 'Revenue', 'Profit'], ['Shown as', 'A multiple, such as 3.5x', 'A percentage, such as 45%'], ['Best for', 'Managing campaigns', 'Deciding whether an investment pays']]
        }
      },
      {
        id: 'how-to-use',
        h2: 'How to measure marketing ROI properly',
        content: `A sound ROI figure depends on what you count on each side.`,
        list: [
          '1. Count every cost on the investment side: ad spend, agency fees, creative and tools.',
          '2. Count contribution on the return side: revenue minus product cost, shipping, fees and returns.',
          '3. Use the same date range for both, and allow for sales that arrive after the spend.',
          '4. Separate new customers from repeat buyers, who might have bought anyway.',
          '5. Compare ROI between options over the same period, not one month against another.'
        ]
      },
      {
        id: 'improve',
        h2: 'How to improve ROI',
        content: `ROI rises when profit per dollar invested rises. In ecommerce that usually means raising margin and order value, improving conversion rate so the same traffic sells more, refreshing ad creative before it fatigues, and building email and SMS flows that bring customers back without another ad.`
      }
    ],
    faqs: [
      { question: 'What is a good ROI?', answer: 'Any positive ROI means the investment returned more than it cost, but what counts as good depends on risk, time and the alternatives. For a marketing channel, compare its ROI with your other channels over the same period, and remember that customers who buy again later can make a modest first-order ROI worthwhile.' },
      { question: 'Can ROI be negative?', answer: 'Yes. If the amount returned is less than the amount invested, ROI is negative. A $10,000 investment that returns $8,000 has an ROI of minus 20%. In advertising this is common when ROAS is judged on revenue and the product, shipping and fee costs are forgotten.' },
      { question: 'What is the difference between ROI and ROAS?', answer: 'ROAS divides revenue by ad spend and is shown as a multiple. ROI divides net profit by the investment and is shown as a percentage. A campaign can have a 3x ROAS and a negative ROI if margins are thin, which is why profit-based ROI is the better test of whether advertising pays.' },
      { question: 'Should ROI include agency fees?', answer: 'Yes, if you are judging the whole investment in marketing. Add agency fees, creative production and tools to ad spend on the investment side. Leaving them out makes ROI look better than it is and makes it hard to compare running ads in-house with hiring an agency.' },
      { question: 'How do I calculate marketing ROI?', answer: 'Marketing ROI is the profit a campaign produced minus what it cost, divided by what it cost, times 100. Use contribution, not revenue, as the return: sales minus product cost, shipping, payment fees and returns. On the cost side count ad spend, agency fees, creative and tools. Enter those two totals in the calculator above to get the percentage.' },
      { question: 'How do I calculate annualized ROI?', answer: 'Annualized ROI adjusts a return to a yearly rate so investments of different lengths can be compared. Divide the amount returned by the amount invested, raise the result to the power of 1 divided by the number of years, and subtract 1. For short marketing tests, plain ROI over the test period is usually enough.' }
    ],
    related: ['/tools', '/roas-calculator', '/tools/roas-to-acos-calculator', '/tools/mer-calculator', '/blog/what-is-roas', '/ecommerce-ppc-agency'],
    cta: AUDIT_CTA('Want to know the real ROI of your ads?')
  },

  {
    path: '/tools/fba-calculator',
    kind: 'tool',
    tool: 'fba',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'fba calculator',
    secondaryKeywords: ['amazon fba calculator', 'amazon fba fees', 'amazon referral fee', 'fba profit calculator'],
    titleTag: 'FBA Calculator: Amazon FBA Profit and Fees | Brand Scaling',
    metaDescription: 'Free Amazon FBA calculator. Enter price, product cost, referral fee and FBA fee to get profit per unit, margin and break-even ACoS. Fees checked Dec 2026.',
    h1: 'FBA Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How do you calculate Amazon FBA profit?',
      answer: 'Take the selling price and subtract product cost, the referral fee, the FBA fulfillment fee, storage and other fees, and your ad cost per unit. The referral fee is a category percentage of the sale price or a minimum, whichever is greater. What is left is profit per unit before fixed costs.'
    },
    intro: `This FBA calculator estimates profit per unit for a product sold through Fulfillment by Amazon. Enter the selling price, your landed product cost, the referral fee for your category, the FBA fulfillment fee for your product's size and weight, other per-unit fees and your ad cost per unit.

Amazon's fees depend on category, size, weight and date, so this calculator does not guess them. Look up your exact referral fee and FBA fee on Amazon's own pages (linked below) and enter them. The default values are an example only, not your fees.`,
    sections: [
      {
        id: 'amazon-fees',
        h2: 'What fees does Amazon charge FBA sellers?',
        content: `Amazon's pricing page, checked on 1 December 2026, lists two selling plans and two types of selling fees.`,
        table: {
          headers: ['Fee', 'What Amazon publishes (checked 1 December 2026)'],
          rows: [
            ['Individual selling plan', '$0.99 per item sold'],
            ['Professional selling plan', '$39.99 per month'],
            ['Referral fee', 'A percentage of the total sales price or a minimum amount, whichever is greater; varies by category'],
            ['Referral fee examples', 'Automotive and Powersports 12%; Backpacks, Handbags and Luggage 15%; Beauty, Health and Personal Care 8% up to $10.00 and 15% above; $0.30 minimum in these categories'],
            ['FBA fees', 'Fulfillment fees per unit plus storage and other fees, set by size, weight and date; see Amazon\'s FBA fee pages']
          ]
        },
        sources: [{ href: 'https://sell.amazon.com/pricing', text: 'Amazon: Selling on Amazon fees and pricing' }]
      },
      {
        id: 'formula',
        h2: 'What is the FBA profit formula?',
        content: `Referral fee = the greater of (price x referral %) and the referral minimum

Amazon fees per unit = referral fee + FBA fulfillment fee + storage and other fees

Profit per unit = price - product cost - Amazon fees - ad cost per unit

Break-even ACoS = (price - product cost - Amazon fees) / price`
      },
      {
        id: 'worked-example',
        h2: 'Worked example (illustrative fees)',
        content: `A product sells for $30 and costs $7 landed. In a 15% referral category the referral fee is $4.50. Using an illustrative $5.00 FBA fee and $0.50 of storage and other fees, Amazon fees total $10.00 per unit. Before ads the product keeps $13.00, which is a break-even ACoS of 43.3%. With $4.00 of ad cost per unit, profit is $9.00, a 30% net margin.

Replace the illustrative FBA and storage fees with the exact figures for your product from Amazon before you rely on the result.`
      },
      {
        id: 'steps',
        h2: 'How to check an FBA product before you order stock',
        content: `Run these checks on every product idea.`,
        list: [
          '1. Find the referral fee and minimum for the product\'s category on Amazon\'s pricing page.',
          '2. Find the FBA fulfillment fee for its size tier and shipping weight on Amazon\'s FBA fee pages.',
          '3. Add storage, inbound and any other per-unit fees.',
          '4. Estimate ad cost per unit from your expected ACoS on Sponsored Products.',
          '5. Keep the product only if profit per unit still covers fixed costs and the selling plan fee.'
        ]
      },
      {
        id: 'fba-vs-own-store',
        h2: 'Amazon FBA vs your own Shopify store',
        content: `Amazon brings buyers who are already searching, but takes a referral fee on every sale and owns the customer relationship. A Shopify store keeps the margin and the customer data, but you have to bring every visitor with ads, email and content. Many DTC brands run both: Amazon for demand that already exists, their own store for new customers and repeat buyers.`
      }
    ],
    faqs: [
      { question: 'How much does Amazon take per sale?', answer: 'Amazon charges a referral fee on each sale, a percentage of the total price or a minimum, whichever is greater, set by category. FBA sellers also pay fulfillment and storage fees per unit, and every seller pays either $0.99 per item on the Individual plan or $39.99 a month on the Professional plan, as listed on 1 December 2026.' },
      { question: 'What is the Amazon referral fee?', answer: 'It is the fee Amazon charges for each item sold, calculated as a category percentage of the total sales price or a minimum amount, whichever is greater. On Amazon\'s pricing page on 1 December 2026, for example, Automotive was 12% and Backpacks, Handbags and Luggage was 15%, each with a $0.30 minimum.' },
      { question: 'Why does this calculator not fill in the FBA fee for me?', answer: 'FBA fees depend on your product\'s size tier, shipping weight and the date, and Amazon updates them. Guessing would make the result look precise when it is not. Look up the exact fulfillment fee for your product on Amazon\'s FBA fee pages and enter it, then the result reflects your real costs.' },
      { question: 'What is a good profit margin on Amazon FBA?', answer: 'A good margin is one that still leaves profit after ad costs, returns, storage and your fixed costs. Products with thin margins before ads struggle once Sponsored Products spend is added. Use the break-even ACoS in this calculator as your ceiling for ad spend, and aim to run comfortably below it.' },
      { question: 'Does Brand Scaling help with Amazon?', answer: 'Yes. Brand Scaling works with DTC brands on Amazon as well as on their own Shopify stores, so the two channels are planned together rather than competing for the same budget. Every engagement starts with a free Brand Growth Audit of your margins, fees and current ads.' }
    ],
    related: ['/tools', '/amazon-marketing-agency', '/tools/roas-to-acos-calculator', '/tools/markup-calculator', '/tools/profit-margin-calculator', '/ecommerce-ppc-agency'],
    cta: AUDIT_CTA('Selling on Amazon and your own store?')
  },

  {
    path: '/tools/etsy-fee-calculator',
    kind: 'tool',
    tool: 'etsy-fee',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'etsy fee calculator',
    secondaryKeywords: ['etsy fees', 'etsy transaction fee', 'etsy listing fee', 'etsy offsite ads fee'],
    titleTag: 'Etsy Fee Calculator: Fees and Profit per Sale',
    metaDescription: 'Free Etsy fee calculator. Listing, transaction, processing and Offsite Ads fees per sale, plus your profit and margin. Fees checked on 1 Dec 2026.',
    h1: 'Etsy Fee Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How much are Etsy fees?',
      answer: 'Etsy charges a $0.20 listing fee per listing and a 6.5% transaction fee on the total order, including shipping and gift wrap. US payment processing adds 3% plus $0.25. Sales from Offsite Ads add 15%, or 12% for shops with $10,000 or more in sales in the past year, capped at $100 per order.'
    },
    intro: `This Etsy fee calculator shows what Etsy takes from a sale and what you keep. Enter the item price, the shipping you charge, your item and shipping costs, and the fees that apply to you. It returns total Etsy fees, profit per sale and margin.

The listing fee and transaction fee are filled in from Etsy's own help pages, checked on 1 December 2026. The US payment processing fee, 3% plus $0.25 per Etsy's help center, is filled in as the default; if you sell from another country, enter the rate Etsy shows for yours.`,
    sections: [
      {
        id: 'etsy-fees',
        h2: 'What fees does Etsy charge sellers?',
        content: `These are the main fees listed in Etsy's help center, checked on 1 December 2026.`,
        table: {
          headers: ['Fee', 'What Etsy publishes'],
          rows: [
            ['Listing fee', '$0.20 USD per listing, charged whether or not the item sells; also charged when an auto-renewed listing sells and for each extra item in a multi-quantity sale'],
            ['Transaction fee', '6.5% of the total order amount, including shipping and gift wrap'],
            ['Payment processing fee', 'A set rate plus a percent of the total sale, varying by country; 3% + $0.25 in the US'],
            ['Offsite Ads fee', '15% of the order total, or 12% if the shop made at least $10,000 in the past 365 days; never more than $100 per order'],
            ['Other optional fees', 'Etsy Ads, shipping labels and other services, charged only if you use them']
          ]
        },
        sources: [
          { href: 'https://help.etsy.com/hc/en-us/articles/360035902374', text: 'Etsy Help: Etsy Fee Basics' },
          { href: 'https://help.etsy.com/hc/en-us/articles/115014483627', text: 'Etsy Help: What are the Fees and Taxes for Selling on Etsy?' },
          { href: 'https://help.etsy.com/hc/en-us/articles/115015628847', text: 'Etsy Help: Payment processing fees' }
        ]
      },
      {
        id: 'formula',
        h2: 'How are Etsy fees calculated?',
        content: `Order total = item price + shipping charged

Transaction fee = order total x 6.5%

Processing fee = order total x 3% + $0.25 (US; other countries differ)

Offsite Ads fee = order total x 15% or 12%, up to $100

Profit = order total - all fees - item cost - your shipping cost`
      },
      {
        id: 'worked-example',
        h2: 'Worked example: a $40 item with $5 shipping',
        content: `The order total is $45. The transaction fee is 6.5% of $45, which is $2.93, and the listing fee is $0.20, so Etsy's fixed fees total $3.13 before processing. US payment processing adds 3% of $45 plus $0.25, which is $1.60, so total Etsy fees are $4.73. With $12 of item cost and $5 of shipping cost, profit is $23.28, a 51.7% margin on the order total.

If the sale came through Offsite Ads at 15%, a further $6.75 would come off, cutting profit to $16.53.`
      },
      {
        id: 'lower-fees',
        h2: 'How to keep more of each Etsy sale',
        content: `You cannot avoid the core fees, but you can price and plan around them.`,
        list: [
          '1. Price with all fees included, not just the item cost.',
          '2. Remember the transaction fee also applies to shipping, so price shipping to cover it.',
          '3. Bundle items or offer multi-packs so fixed fees are spread over a larger order.',
          '4. Track which sales come from Offsite Ads and price high-margin items for them.',
          '5. Build your own store and email list over time, so repeat buyers can order without marketplace fees.'
        ]
      },
      {
        id: 'etsy-vs-shopify',
        h2: 'Etsy fees vs running your own Shopify store',
        content: `Etsy brings buyers who are already browsing, and charges per listing and per sale for that access. A Shopify store charges a monthly plan and payment fees but no marketplace transaction fee, and the customer data is yours. The trade-off is that you must bring every visitor yourself, usually with paid ads, which is where most DTC brands spend their marketing money.`
      }
    ],
    faqs: [
      { question: 'What percentage does Etsy take from a sale?', answer: 'Etsy takes a 6.5% transaction fee on the order total, including shipping and gift wrap, plus a $0.20 listing fee for the listing. Payment processing adds 3% plus $0.25 in the US, and different rates elsewhere. If the sale came from Offsite Ads, a further 15% or 12% applies, up to $100 per order.' },
      { question: 'Does Etsy charge fees on shipping?', answer: 'Yes. Etsy\'s help center says the 6.5% transaction fee applies to the total cost of the item, along with shipping and gift wrap if you charge for them. Payment processing fees are also taken from the total sale price including shipping. Build both into the shipping price you charge.' },
      { question: 'What are Etsy Offsite Ads fees?', answer: 'When a sale comes from an Etsy ad shown on another site, Etsy charges 15% of the order total, or 12% if your shop made at least $10,000 on Etsy in the past 365 days. Etsy says the fee will never exceed $100 for an order, as checked on 1 December 2026.' },
      { question: 'What is Etsy\'s payment processing fee in the US?', answer: 'Etsy\'s help center, checked on 1 December 2026, lists 3% plus $0.25 per order for shops in the United States, charged on the total sale including shipping and tax. Other countries have different rates, so if you sell from outside the US, replace the default in the calculator with your own rate.' },
      { question: 'Is Etsy cheaper than Shopify?', answer: 'It depends on your sales volume and how you get customers. Etsy has low fixed costs but takes a percentage of every sale. Shopify has a monthly plan and no marketplace transaction fee, but you pay to bring traffic. Compare the full cost per order at your expected volume before you decide.' }
    ],
    related: ['/tools', '/compare/shopify-vs-etsy', '/compare/etsy-alternatives', '/tools/markup-calculator', '/tools/profit-margin-calculator', '/shopify-agency'],
    cta: AUDIT_CTA('Moving from Etsy to your own store?')
  },

  {
    path: '/tools/ctr-calculator',
    kind: 'tool',
    tool: 'ctr',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'ctr calculator',
    secondaryKeywords: ['click through rate calculator', 'how to calculate ctr', 'ctr formula', 'cpm calculator'],
    titleTag: 'CTR Calculator: Click-Through Rate, CPC and CPM',
    metaDescription: 'Free CTR calculator. Enter impressions and clicks to get click-through rate, then add spend for CPC and CPM. Formula, example and how to raise CTR.',
    h1: 'CTR Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How do you calculate CTR?',
      answer: 'CTR, or click-through rate, is clicks divided by impressions, multiplied by 100. An ad shown 50,000 times that gets 750 clicks has a CTR of 1.5%. Add the ad spend and you can also work out cost per click (spend divided by clicks) and CPM (spend divided by impressions, times 1,000).'
    },
    intro: `This CTR calculator turns impressions and clicks into click-through rate. Add your ad spend and it also returns CPC and CPM, the two costs that sit on either side of CTR.

CTR shows how well an ad stops the right people and makes them click. On its own it does not tell you whether the ad sells: a curiosity hook can win clicks from people who never buy. Use CTR to compare creative, and judge ads on cost per purchase.`,
    sections: [
      {
        id: 'formula',
        h2: 'What is the CTR formula?',
        content: `CTR = clicks / impressions x 100

CPC = ad spend / clicks

CPM = ad spend / impressions x 1,000

CPC = CPM / (CTR x 1,000)`
      },
      {
        id: 'worked-example',
        h2: 'Worked example: 50,000 impressions',
        content: `An ad is shown 50,000 times and gets 750 clicks. CTR is 750 / 50,000 = 1.5%. The ad spent $600, so CPC is $600 / 750 = $0.80, and CPM is $600 / 50,000 x 1,000 = $12.00.

If a new creative lifted CTR to 2.0% at the same CPM, the same $600 would buy 1,000 clicks and CPC would fall to $0.60. That is why creative is usually the fastest way to lower click costs on Meta and TikTok.`,
        table: { headers: ['CTR at a $12 CPM', 'CPC'], rows: [['0.5%', '$2.40'], ['1.0%', '$1.20'], ['1.5%', '$0.80'], ['2.0%', '$0.60'], ['3.0%', '$0.40']] }
      },
      {
        id: 'good-ctr',
        h2: 'What is a good CTR for ecommerce ads?',
        content: `It depends on the platform, the placement, the audience and how the platform counts a click, so compare against your own account rather than a published average. Look at CTR by ad within the same campaign: the ads with clearly higher CTR at a similar CPM usually show you which hooks and angles to make more of. Then check that those ads also convert, because CTR without purchases is wasted spend.`
      },
      {
        id: 'improve',
        h2: 'How to improve CTR',
        content: `Most CTR gains come from the first seconds of the ad.`,
        list: [
          '1. Test new hooks: the first line of text and the first two seconds of video.',
          '2. Show the product in use and the result early, not a logo.',
          '3. Match the angle to a real buyer problem from reviews and comments.',
          '4. Use native formats for each platform, such as creator-style video on TikTok and Reels.',
          '5. Refresh creative before frequency climbs and CTR falls from fatigue.'
        ]
      },
      {
        id: 'ctr-vs-conversion',
        h2: 'CTR vs conversion rate: which matters more?',
        content: `CTR measures the ad; conversion rate measures the page and the offer. An ad with a high CTR and a low conversion rate is often promising something the product page does not deliver. Track both, and judge the pair on cost per purchase against your break-even CPA.`
      }
    ],
    faqs: [
      { question: 'What does CTR mean in advertising?', answer: 'CTR stands for click-through rate: the share of people who saw an ad and clicked it. It is calculated as clicks divided by impressions, times 100. A 2% CTR means two clicks for every 100 times the ad was shown. Platforms may count different kinds of clicks, so check which metric you are reading.' },
      { question: 'Is a higher CTR always better?', answer: 'Not always. A high CTR lowers your cost per click, but if the clicks do not buy, it raises your cost per purchase. Curiosity hooks and misleading thumbnails often win clicks that never convert. Judge creative on cost per purchase and revenue first, and use CTR to compare hooks within ads that already sell.' },
      { question: 'How does CTR affect CPC?', answer: 'At the same CPM, CPC equals CPM divided by CTR times 1,000. So doubling CTR halves CPC. That is why improving creative is often the cheapest way to lower click costs: the platform charges for impressions, and a better ad turns more of those impressions into clicks.' },
      { question: 'What is the difference between CTR and conversion rate?', answer: 'CTR is clicks divided by impressions, so it measures how well the ad earns a click. Conversion rate is orders divided by sessions or clicks, so it measures how well the product page and offer turn visitors into buyers. Both feed cost per purchase, so track them together.' },
      { question: 'Why is my CTR dropping?', answer: 'The usual reason is creative fatigue: the same people have seen the ad several times and stop clicking. Rising frequency alongside falling CTR is the sign. Other causes include broader or colder audiences, seasonal competition and changes to placements. Fresh hooks and angles are the main fix.' }
    ],
    related: ['/tools', '/tools/cpc-calculator', '/tools/conversion-rate-calculator', '/glossary/meta-ads-metrics', '/creative-strategy-agency', '/meta-ads-agency'],
    cta: AUDIT_CTA('Want ads that earn clicks and sales?')
  },

  {
    path: '/tools/cpc-calculator',
    kind: 'tool',
    tool: 'cpc',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'cpc calculator',
    secondaryKeywords: ['cost per click calculator', 'how to calculate cpc', 'cpc formula', 'max cpc ecommerce'],
    titleTag: 'CPC Calculator: Cost per Click and Cost per Sale',
    metaDescription: 'Free CPC calculator. Enter ad spend and clicks for cost per click, then add conversion rate and AOV to see cost per purchase, ROAS and revenue per click.',
    h1: 'CPC Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How do you calculate CPC?',
      answer: 'CPC, or cost per click, is ad spend divided by the number of clicks. $1,500 of spend for 1,200 clicks is a CPC of $1.25. To see whether that CPC is affordable, divide it by your conversion rate to get cost per purchase, and compare it with the profit you make on an order.'
    },
    intro: `This CPC calculator works out cost per click and then follows the click through to the sale. Enter ad spend and clicks for CPC; add your conversion rate and average order value and it also returns orders, cost per purchase, ROAS and revenue per click.

A low CPC is not the goal on its own. A $0.50 click that never buys costs more than a $2 click that converts. The useful question is what you can afford to pay for a click, given your conversion rate and margin.`,
    sections: [
      {
        id: 'formula',
        h2: 'What is the CPC formula?',
        content: `CPC = ad spend / clicks

Cost per purchase = CPC / conversion rate

Revenue per click = average order value x conversion rate

Break-even CPC = revenue per click x contribution margin before ads`
      },
      {
        id: 'worked-example',
        h2: 'Worked example: $1,500 of spend',
        content: `A campaign spends $1,500 for 1,200 clicks, so CPC is $1.25. The store converts 2% of clicks at a $70 average order value. That is 24 orders, a cost per purchase of $62.50 and a ROAS of 1.12x. Revenue per click is $70 x 2% = $1.40.

If the store keeps 40% of each order after product, shipping and fees, its break-even CPC is $1.40 x 40% = $0.56. At $1.25, every click loses money. The fix is either a lower CPC through better creative, a higher conversion rate, or a larger order value.`
      },
      {
        id: 'max-cpc',
        h2: 'How much can you afford to pay per click?',
        content: `Work it out from your own numbers.`,
        list: [
          '1. Find your contribution margin before ads per order.',
          '2. Multiply it by your average order value to get profit per order.',
          '3. Multiply profit per order by your conversion rate: that is your break-even CPC.',
          '4. Set your target CPC below that, to leave profit.',
          '5. Recheck after any change to price, conversion rate or offer.'
        ],
        table: { headers: ['Conversion rate', 'Break-even CPC ($70 AOV, 40% margin)'], rows: [['1%', '$0.28'], ['2%', '$0.56'], ['3%', '$0.84'], ['4%', '$1.12']] }
      },
      {
        id: 'cpc-vs-cpm',
        h2: 'CPC vs CPM: how ad platforms charge',
        content: `Meta and TikTok mostly charge by impressions (CPM), so your CPC is a result of CPM and click-through rate, not a price you set. Google Shopping and Search charge by click, and you influence CPC with bids and targets. On every platform, better creative or better product listings raise the share of people who click, which lowers what each click costs.`
      },
      {
        id: 'lower-cpc',
        h2: 'How to lower CPC on Meta and TikTok',
        content: `Raise click-through rate with stronger hooks and native creative, consolidate campaigns so each ad set gathers enough data, keep targeting broad enough for the system to find buyers, and refresh ads before they fatigue. Then make sure the page the click lands on converts, because a lower CPC only helps if the visitors buy.`
      }
    ],
    faqs: [
      { question: 'What is a good CPC for ecommerce?', answer: 'A good CPC is one below your break-even CPC: average order value times conversion rate times your margin before ads. A store converting 3% at a $70 order with a 40% margin can afford up to $0.84 per click. There is no universal good CPC because conversion rates and margins differ so much.' },
      { question: 'How do I calculate cost per click?', answer: 'Divide total ad spend by the number of clicks in the same period. $600 of spend and 500 clicks is a CPC of $1.20. Use the same click definition the platform reports, such as link clicks on Meta, because some platforms also count clicks on the profile or the ad itself.' },
      { question: 'Why is my CPC so high?', answer: 'High CPC usually means low click-through rate, high competition for the audience, or both. On Meta and TikTok, weak or fatigued creative is the most common cause, because the platform charges for impressions and fewer people click. Seasonal peaks such as Black Friday also raise costs.' },
      { question: 'Should I optimize for CPC or for purchases?', answer: 'For ecommerce, optimize for purchases. Campaigns optimized for cheap clicks often find people who click but do not buy. Optimizing for purchases lets the platform look for buyers, even if each click costs more, which usually lowers cost per purchase, the number that decides profit.' },
      { question: 'What is the difference between CPC and CPA?', answer: 'CPC is the cost of one click. CPA, or cost per acquisition, is the cost of one purchase or other goal. CPA equals CPC divided by conversion rate, so a $1 click with a 2% conversion rate means a $50 cost per purchase. Use the break-even CPA calculator to set your limit.' }
    ],
    related: ['/tools', '/tools/ctr-calculator', '/tools/break-even-cpa-calculator', '/tools/conversion-rate-calculator', '/meta-ads-agency', '/google-shopping-ads-agency'],
    cta: AUDIT_CTA('Paying too much per click?')
  },

  {
    path: '/tools/stripe-fee-calculator',
    kind: 'tool',
    tool: 'stripe-fee',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'stripe fee calculator',
    secondaryKeywords: ['stripe fees', 'stripe processing fee', 'how much does stripe charge', 'stripe international card fee'],
    titleTag: 'Stripe Fee Calculator: Fees and Net Payout | Brand Scaling',
    metaDescription: 'Free Stripe fee calculator. See the fee on a charge, what you receive and what to charge to net a set amount. Stripe US rates checked on 1 December 2026.',
    h1: 'Stripe Fee Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How much does Stripe charge per transaction?',
      answer: 'Stripe\'s US pricing page, checked on 1 December 2026, lists 2.9% plus 30 cents for domestic card payments, plus 1.5% for international cards and 1% if currency conversion is required. On a $100 domestic charge the fee is $3.20, so you receive $96.80. Charging $103.30 nets the full $100.'
    },
    intro: `This Stripe fee calculator shows the fee on a card payment, how much you receive and how much to charge if you want to receive a set amount after fees. The default rate is Stripe's standard US card rate from its pricing page, checked on 1 December 2026. Add the international card and currency conversion surcharges when they apply.

Stripe's rates differ by country, payment method and plan, and some businesses have custom pricing. If your Stripe dashboard shows a different rate, enter that instead.`,
    sections: [
      {
        id: 'stripe-fees',
        h2: 'What are Stripe\'s fees?',
        content: `Standard US card pricing as listed on Stripe's pricing page on 1 December 2026.`,
        table: {
          headers: ['Charge type', 'Stripe fee (US, standard)'],
          rows: [['Domestic card payment', '2.9% + 30 cents'], ['International card', 'Add 1.5%'], ['Currency conversion required', 'Add 1%']]
        },
        sources: [{ href: 'https://stripe.com/pricing', text: 'Stripe: Pricing and fees' }]
      },
      {
        id: 'formula',
        h2: 'How do you calculate Stripe fees?',
        content: `Fee = charge x (percentage + any surcharges) + fixed fee

You receive = charge - fee

Charge needed to receive a set amount = (amount + fixed fee) / (1 - percentage)`
      },
      {
        id: 'worked-example',
        h2: 'Worked example: a $100 charge',
        content: `At 2.9% plus $0.30, the fee on $100 is $2.90 + $0.30 = $3.20, and you receive $96.80. To receive the full $100, charge ($100 + $0.30) / (1 - 0.029) = $103.30.

If the same customer pays with an international card, the rate becomes 4.4% plus $0.30: a fee of $4.70 on $100. If currency conversion is also needed, it becomes 5.4% plus $0.30, a fee of $5.70.`
      },
      {
        id: 'ecommerce',
        h2: 'Stripe fees vs Shopify Payments for an ecommerce store',
        content: `Shopify stores usually take cards through Shopify Payments, whose rates depend on the Shopify plan, while stores on other platforms often use Stripe directly. Compare the effective rate on your real order mix, including international cards, rather than the headline rate alone. Our Shopify Payments guide covers how Shopify's own processing works.`
      },
      {
        id: 'lower',
        h2: 'How to lower payment processing costs',
        content: `Processing fees are a fixed share of every order, so small changes add up.`,
        list: [
          '1. Raise average order value with bundles, so the fixed 30 cents is a smaller share of each order.',
          '2. Check how many of your orders use international cards or need currency conversion.',
          '3. Ask your provider about custom pricing once your volume is large.',
          '4. Include processing fees in your contribution margin when you set prices and ad budgets.'
        ]
      }
    ],
    faqs: [
      { question: 'How much is the Stripe fee on $100?', answer: 'At Stripe\'s standard US card rate of 2.9% plus 30 cents, checked on 1 December 2026, the fee on a $100 domestic card payment is $3.20, so you receive $96.80. An international card adds 1.5%, making the fee $4.70, and currency conversion adds a further 1%.' },
      { question: 'Does Stripe charge more for international cards?', answer: 'Yes. Stripe\'s US pricing page lists an extra 1.5% for international cards and a further 1% when currency conversion is required, on top of the standard 2.9% plus 30 cents. Enter those surcharges in the calculator when a payment uses an international card or a different currency.' },
      { question: 'How do I pass Stripe fees on to customers?', answer: 'To receive a set amount after fees, charge (amount + fixed fee) divided by (1 - percentage). To net $100 at 2.9% plus 30 cents, charge $103.30. Check local rules and card network rules before adding surcharges, as some places restrict them.' },
      { question: 'Are Stripe fees the same in every country?', answer: 'No. Stripe publishes different rates by country, payment method and business type, and some businesses have custom pricing. The defaults in this calculator are Stripe\'s standard US card rates. If your dashboard shows a different rate, enter it and the results will update.' },
      { question: 'Should I include payment fees in my break-even ROAS?', answer: 'Yes. Payment processing is a cost on every order, like product and shipping cost. Leave it out and your contribution margin looks higher than it is, which makes your break-even ROAS look lower. Include it as a percentage of order value in the break-even ROAS calculator.' }
    ],
    related: ['/tools', '/glossary/shopify-terms', '/tools/break-even-roas-calculator', '/tools/profit-margin-calculator', '/tools/markup-calculator', '/shopify-agency'],
    cta: AUDIT_CTA('Want every cost per order counted before you scale?')
  }
];
