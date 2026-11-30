// Free calculator pages, batch 2 (kind: 'tool'). Page copy only; the interactive widget is
// rendered separately from the `tool` id and implements the formulas described here.

export default [
  {
    path: '/tools/discount-break-even-calculator',
    kind: 'tool',
    tool: 'discount-break-even',
    primaryKeyword: 'discount break even calculator',
    updated: '2026-11-13',
    titleTag: 'Discount Break Even Calculator for Sales | Brand Scaling',
    metaDescription: `Free discount break even calculator for ecommerce sales. See your margin after a discount, the new break-even ROAS and how many more orders you need.`,
    h1: 'Discount Break Even Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How much more do I need to sell to break even on a discount?',
      answer: `Divide your contribution margin per order before the discount by the margin after it. On an $80 order with $44.60 of margin, a 25% discount cuts margin to $25.20, so you need 1.77 times the orders, or 77% more, to earn the same total contribution. Break-even ROAS rises from 1.79x to 2.38x.`,
    },
    intro: `This discount break even calculator shows what a sale really costs you before you launch it. Enter your price, product cost, shipping, payment fee and the discount you plan to run, and it returns your contribution margin before and after the discount, the break-even ROAS for both, and how many more orders the sale has to produce just to stand still.

It is built for Black Friday, Cyber Monday and any promotion where the discount is decided in a meeting and the margin is checked afterwards. A 25% sitewide offer sounds modest until you see that it can remove more than 40% of the profit in each order. Run the numbers first, then choose a discount depth your margin can survive.`,
    sections: [
      {
        id: 'how-to-use',
        h2: 'How to use the discount break-even calculator',
        content: `Use per-order figures based on your normal, full-price average order. The calculator applies the discount to that price and keeps your costs the same, because a discount lowers what the customer pays, not what the product costs you.`,
        list: [
          `Selling price per order: your usual average order value before any sale discount.`,
          `Product cost (COGS) per order: the landed cost of the goods in a typical order, including supplier price, inbound freight and duties.`,
          `Shipping and fulfilment per order: outbound postage, packaging, pick and pack and any 3PL fees you pay on each order.`,
          `Payment fee %: the percentage your payment provider takes. It is charged on the discounted price, so it falls slightly during a sale.`,
          `Discount %: the depth of the offer, for example 20 for 20% off sitewide.`,
        ],
      },
      {
        id: 'formula-and-example',
        h2: 'The formulas with a worked example',
        content: `The calculator compares one order at full price with the same order at the sale price.

Contribution margin before discount = price - COGS - shipping - (price x fee %)

Discounted price = price x (1 - discount %)

Contribution margin after discount = discounted price - COGS - shipping - (discounted price x fee %)

Break-even ROAS before = price / margin before. Break-even ROAS after = discounted price / margin after.

Sales multiplier = margin before / margin after. A result of 1.6 means you need 60% more orders to earn the same total contribution.

Example (illustrative numbers, not client data): an $80 order with $24 COGS, $9 shipping and fulfilment and a 3% payment fee. The fee is $2.40, so margin before the discount is $80 - $24 - $9 - $2.40 = $44.60 and break-even ROAS is 1.79x. With 25% off, the price becomes $60 and the fee $1.80. Margin after is $60 - $24 - $9 - $1.80 = $25.20, break-even ROAS rises to $60 / $25.20 = 2.38x, and the sales multiplier is $44.60 / $25.20 = 1.77. The sale needs 77% more orders to earn what full price would have.`,
        table: {
          headers: ['Discount', 'Sale price', 'Margin per order', 'Break-even ROAS', 'Sales multiplier'],
          rows: [
            ['0%', '$80.00', '$44.60', '1.79x', '1.00'],
            ['15%', '$68.00', '$32.96', '2.06x', '1.35'],
            ['25%', '$60.00', '$25.20', '2.38x', '1.77'],
            ['40%', '$48.00', '$13.56', '3.54x', '3.29'],
          ],
        },
      },
      {
        id: 'discount-depth-table',
        h2: 'How many extra orders each discount needs',
        content: `The deeper the discount, the faster the orders you need climb, because every point of discount comes straight out of margin. This table uses the calculator's default store: an $80 order with $24 product cost, $9 shipping and a 3% payment fee, which leaves $44.60 of margin at full price and a 1.79x break-even ROAS. Run your own numbers above before you set a Black Friday or Cyber Monday offer.`,
        table: {
          headers: ['Discount', 'Margin per order', 'Orders needed for the same profit', 'Break-even ROAS'],
          rows: [
            ['None', '$44.60', '1.00x', '1.79x'],
            ['10%', '$36.84', '1.21x', '1.95x'],
            ['15%', '$32.96', '1.35x', '2.06x'],
            ['20%', '$29.08', '1.53x', '2.20x'],
            ['25%', '$25.20', '1.77x', '2.38x'],
            ['30%', '$21.32', '2.09x', '2.63x'],
            ['40%', '$13.56', '3.29x', '3.54x']
          ]
        }
      },
      {
        id: 'reading-the-result',
        h2: 'How to read the result and what to do next',
        content: `The sales multiplier is the number to argue about in planning. Ask whether the sale can realistically lift order volume by that much. A 1.35 multiplier is often achievable during BFCM when demand is high and ad auctions reward strong offers. A 3.29 multiplier means the offer needs more than three times the orders just to match full-price profit, which rarely happens.

The break-even ROAS after the discount becomes your new floor for every campaign running the offer. If your Meta account usually lands around 2.2x, a 15% offer keeps you above break-even while a 25% offer pushes you under it. Set your sale bidding and cost caps from the after-discount number, not your usual target. If the margin after the discount is zero or negative, the offer loses money before a single ad dollar is spent.`,
        list: [
          `Test a smaller discount paired with a gift or bundle, which often protects margin better than a deeper percentage.`,
          `Check your full-price floor first with the break-even ROAS calculator at /tools/break-even-roas-calculator.`,
          `Plan sale week campaigns, budgets and creative with our BFCM Meta ads playbook at /blog/bfcm-meta-ads-playbook.`,
          `If you want the sale run for you, see BFCM ads management at /bfcm-ads-management.`,
        ],
      },
      {
        id: 'common-mistakes',
        h2: 'Common discount planning mistakes',
        content: `Most margin damage during sales comes from a few predictable errors. Each one makes the discount look cheaper than it is. For a deeper look at the margin maths, read our contribution margin guide at /glossary/contribution-margin.`,
        list: [
          `Treating 25% off as a 25% cut in profit. Because costs stay fixed, the profit cut is much larger.`,
          `Keeping normal ROAS targets during the sale, so campaigns that look healthy are actually below the new break-even.`,
          `Stacking discount codes, free shipping and gifts without adding up their combined cost per order.`,
          `Counting orders that would have happened at full price as sale wins. Existing customers who were going to buy anyway still get the discount.`,
        ],
      },
    ],
    proof: [
      { value: '3.56x', label: 'ROAS during BFCM', note: '$59,241 on $16,630 spend for a women\'s fashion brand', href: '/cases/fashion-case-study-59241-bfcm-at-3-56x-roas' },
      { value: '$112,866', label: 'Revenue in 13 days', note: 'On $28,391 spend with early BFCM offers', href: '/cases/dropshipping-case-study-112866-in-13-days' },
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts over 12+ years in ecommerce' },
    ],
    faqs: [
      {
        question: 'How do I calculate the break-even point of a discount?',
        answer: `Work out contribution margin per order at full price and at the discounted price, keeping COGS and shipping the same. Divide the full-price margin by the sale margin. The result is how many times more orders you need. If it is 1.5, the sale must deliver 50% more orders to earn the same total contribution.`,
      },
      {
        question: 'Why does a 20% discount cut my profit by more than 20%?',
        answer: `The discount comes entirely out of your margin while product cost and shipping stay the same. If an $80 order makes $44.60 and you take $16 off, margin drops by about 35%, not 20%. The thinner your margin to begin with, the larger the share of profit a discount removes.`,
      },
      {
        question: 'What discount should I run for Black Friday?',
        answer: `Pick the deepest discount whose sales multiplier you believe the sale can deliver, and whose after-discount break-even ROAS your ads can beat. For many brands that points to a moderate percentage plus a bundle or gift, rather than the deepest headline number. Run each option through the calculator before deciding.`,
      },
      {
        question: 'Does a discount change my break-even ROAS?',
        answer: `Yes. Break-even ROAS is price divided by contribution margin, and a discount lowers margin faster than it lowers price. In our example a 25% discount moves break-even ROAS from 1.79x to 2.38x. Campaigns running the offer need a higher return just to avoid losing money on each order.`,
      },
      {
        question: 'Are bundles better than percentage discounts?',
        answer: `Often, because a bundle raises order value while the extra items cost you their product cost, not their retail price. That usually protects contribution margin better than a flat percentage off. Model both: enter the bundle price and combined COGS as one order, then compare its margin with the percentage discount version.`,
      },
    ],
    related: ['/tools', '/roas-calculator', '/tools/break-even-roas-calculator', '/blog/bfcm-meta-ads-playbook', '/bfcm-ads-management', '/glossary/contribution-margin'],
    cta: {
      heading: 'Planning a sale and worried about margin?',
      text: `Book a Brand Growth Audit. Gaurav reviews your offer, unit economics and ad account with you and helps set a discount and ROAS floor your margin can carry.`,
    },
  },

  {
    path: '/tools/profit-margin-calculator',
    kind: 'tool',
    tool: 'profit-margin',
    primaryKeyword: 'ecommerce profit margin calculator',
    titleTag: 'Free Ecommerce Profit Margin Calculator | Brand Scaling',
    metaDescription: `Free ecommerce profit margin calculator. Enter price, COGS, shipping, fees, ad cost and returns to see gross margin, net profit and net margin per order.`,
    h1: 'Ecommerce Profit Margin Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How do I calculate ecommerce profit margin per order?',
      answer: `Subtract product cost, shipping, payment fees, ad cost per order and expected returns from the selling price, then divide by the price. A $70 order with $21 COGS, $8 shipping, a 3% fee, a $25 CPA and 6% returns keeps $9.70 of net profit, a 13.9% net margin, despite a 70% gross margin.`,
    },
    intro: `This ecommerce profit margin calculator shows how much of each order you actually keep once every variable cost is paid. Gross margin is the number most founders quote, but it ignores shipping, payment fees, ad spend and returns. Enter six numbers and the calculator returns your gross margin, your contribution margin before ads, your expected return cost, and your net profit and net margin per order.

It is useful for Shopify brands that are growing revenue but not seeing the cash in the bank. Very often the gap sits between a healthy-looking gross margin and a thin net margin once acquisition and returns are counted.`,
    sections: [
      {
        id: 'how-to-use',
        h2: 'How to use the profit margin calculator',
        content: `Use per-order averages from the last 30 to 90 days so one unusual week does not skew the result.`,
        list: [
          `Selling price per order: your average order value after discount codes.`,
          `COGS per order: the landed cost of the goods, including supplier price, inbound freight and duties.`,
          `Shipping and fulfilment per order: outbound postage, packaging and pick and pack or 3PL fees.`,
          `Payment fee %: the percentage your payment provider charges on each order.`,
          `Ad cost per order (CPA): total paid ad spend divided by orders. Use blended figures if you can, not only platform-reported purchases.`,
          `Return rate %: the share of orders that are refunded.`,
        ],
      },
      {
        id: 'formula-and-example',
        h2: 'The profit margin formulas with a worked example',
        content: `The calculator works from the top of the order down, removing one layer of cost at a time.

Gross margin % = (price - COGS) / price

Contribution margin before ads = price - COGS - shipping - (price x fee %)

Expected return cost per order = price x return rate %

Net profit per order = contribution margin before ads - CPA - return cost

Net margin % = net profit per order / price

To keep it simple, the calculator treats every return as a full refund of the selling price. In practice you may resell some returned stock, while also paying return postage, so treat the figure as an estimate.

Example (illustrative numbers, not client data): a $70 order with $21 COGS, $8 shipping and fulfilment, a 3% payment fee, a $25 CPA and a 6% return rate. Gross margin is ($70 - $21) / $70 = 70.0%. The fee is $2.10, so contribution margin before ads is $70 - $21 - $8 - $2.10 = $38.90. Expected return cost is $70 x 6% = $4.20. Net profit is $38.90 - $25 - $4.20 = $9.70 per order, a net margin of 13.9%.`,
        table: {
          headers: ['Line', 'Example value'],
          rows: [
            ['Selling price per order', '$70.00'],
            ['Gross margin', '$49.00 (70.0%)'],
            ['Contribution margin before ads', '$38.90'],
            ['Ad cost per order (CPA)', '$25.00'],
            ['Expected return cost (6%)', '$4.20'],
            ['Net profit per order', '$9.70'],
            ['Net margin', '13.9%'],
          ],
        },
      },
      {
        id: 'reading-the-result',
        h2: 'How to read the result and what to do next',
        content: `Look at where the biggest drop happens. In the example, a 70% gross margin falls to 13.9% net, and the $25 CPA is the largest single cost after the product itself. That tells you where effort pays back first.

A negative net profit does not always mean stop. A first order can lose a little money if customers reorder reliably, but you need repeat purchase data to prove it. Note that net profit here is before fixed costs such as salaries, software and rent, so those still need to be covered from it.`,
        list: [
          `If CPA is the main leak, compare it with your acquisition targets in the CAC calculator at /tools/cac-calculator, then work on creative and targeting with a Meta ads agency at /meta-ads-agency.`,
          `If contribution margin is thin, raise order value with bundles and post-purchase upsells, or improve store conversion through CRO at /cro-agency.`,
          `If returns are high, fix sizing information, product photos and expectation setting on the product page before spending more on ads.`,
        ],
      },
      {
        id: 'common-mistakes',
        h2: 'Common profit margin mistakes',
        content: `These errors make a store look more profitable than it is. For the reasoning behind each cost layer, see our contribution margin guide at /glossary/contribution-margin.`,
        list: [
          `Quoting gross margin as profit margin. Gross margin leaves out shipping, fees, ads and returns.`,
          `Using platform-reported CPA, which can over-count conversions and understate the real ad cost per order.`,
          `Using list price instead of the average order value after discount codes.`,
          `Leaving out free shipping you pay for, or packaging and 3PL fees, because they sit in a different report.`,
        ],
      },
    ],
    proof: [
      { value: '56%', label: 'Profit margin', note: '$185,936 in 21 days for a dropshipping store', href: '/cases/dropshipping-case-study-185936-in-21-days' },
      { value: '37%', label: 'Net margin', note: '$294K month including a $148K day', href: '/cases/dropshipping-case-study-148k-in-one-day' },
      { value: '67%', label: 'Profit margin', note: '$99,576 on $26,594 spend in 5 days', href: '/cases/dropshipping-case-study-99576-in-5-days' },
    ],
    faqs: [
      {
        question: 'What is the difference between gross margin and net margin?',
        answer: `Gross margin only subtracts product cost from the selling price. Net margin per order also removes shipping, payment fees, ad cost and returns. A store can show a 70% gross margin and still keep under 15% net once acquisition and refunds are counted, which is why net margin is the better measure of a healthy order.`,
      },
      {
        question: 'What is a good profit margin for an ecommerce store?',
        answer: `It depends on your product, price point and how much repeat purchase you get. Rather than chase a universal benchmark, make sure net profit per order is positive on the first purchase, or that repeat orders reliably cover any first-order loss. Then work to widen the gap between contribution margin and CPA.`,
      },
      {
        question: 'Should ad spend be included in profit margin?',
        answer: `For a DTC brand that relies on paid acquisition, yes. Ad spend is a variable cost that rises with every order you buy. Leaving it out hides the biggest cost after product for many stores. This calculator includes it as CPA, the average ad cost to acquire one order.`,
      },
      {
        question: 'How do returns affect my profit margin?',
        answer: `Every refunded order loses its revenue, while you often still pay the outbound shipping and fees. This calculator simplifies by treating each return as a full refund of the price, so the expected cost per order is price times return rate. At a 6% return rate on a $70 order, that is $4.20.`,
      },
      {
        question: 'How can I increase my ecommerce profit margin?',
        answer: `Work on the largest cost first. Lower CPA with stronger creative and better conversion rates, raise order value with bundles and upsells, negotiate product and fulfilment costs, and reduce returns with clearer product pages. Small gains on each line add up, because they all come out of the same order.`,
      },
    ],
    related: ['/tools', '/roas-calculator', '/glossary/contribution-margin', '/tools/cac-calculator', '/cro-agency', '/meta-ads-agency'],
    cta: {
      heading: 'Growing revenue but not profit?',
      text: `Book a Brand Growth Audit. Gaurav walks through your ad account, store and unit economics with you to find where each order loses margin.`,
    },
  },
  {
    path: '/tools/tiktok-shop-break-even-roas-calculator',
    updated: '2026-11-30',
    kind: 'tool',
    tool: 'tiktok-shop-break-even',
    primaryKeyword: 'tiktok shop break even roas calculator',
    titleTag: 'TikTok Shop Break Even ROAS Calculator | Brand Scaling',
    metaDescription: `Free TikTok Shop break even ROAS calculator. Enter price, costs, referral fee and affiliate commission to see profit per order and your break-even ROAS.`,
    h1: 'TikTok Shop Break Even ROAS Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How do I calculate break-even ROAS for TikTok Shop?',
      answer: `Take your selling price and subtract product cost, shipping, the TikTok Shop referral fee and any affiliate commission. That is your profit per order before ads. Divide the price by it. A $35 order with $8 COGS, $6 shipping, an 8% example referral fee and 15% affiliate commission leaves $12.95, so break-even ROAS is 2.70x.`,
    },
    intro: `This TikTok Shop break even ROAS calculator shows what you keep from each order after TikTok and your creators take their share, and the lowest return your TikTok ads or GMV Max campaigns can run at without losing money. It also works as a TikTok Shop profit calculator and fees calculator: enter your price, product cost, shipping, referral fee and affiliate commission, and it returns profit per order before ads, total fees and commission, margin, break-even ROAS and the most you can pay in ads for one order.

TikTok Shop costs stack up faster than on your own Shopify store. The platform takes a referral fee on every sale, creators often take a commission on top, and ads come after both. Run the numbers per order first, then set your ad targets from the result.`,
    sections: [
      {
        id: 'how-to-use',
        h2: 'How to use the TikTok Shop profit calculator',
        content: `Use per-order figures for a typical order, not monthly totals. Fees and commission are calculated as a percentage of the selling price, so the calculator adds them up for you.

A note on the referral fee: TikTok Shop rates vary by region, category and date. TikTok's US Seller University fee table listed a 6% referral fee for most categories, in effect since April 1, 2024, with a few jewelry and pre-owned categories lower. Several seller guides published in 2026 report a rise to 8% for most US categories from August 2026, but we could not confirm that figure on an official TikTok page as of November 2026. The calculator uses 8% as an example rate. Check Seller Center for the rate on your category and enter that.`,
        list: [
          `Selling price per order: what the customer pays for a typical order, before tax.`,
          `Product cost (COGS) per order: the landed cost of the goods, including supplier price, inbound freight and duties.`,
          `Shipping and fulfilment you pay: postage, packaging and any 3PL or pick and pack fees that come out of your pocket. If TikTok or the buyer covers shipping, enter only your share.`,
          `TikTok Shop referral fee %: the platform fee for your category, taken from Seller Center.`,
          `Affiliate commission %: the rate you set for creators in your affiliate plan. If only some orders come through creators, enter a blended rate. For example, 40% of orders at 15% commission is 6%.`,
          `Other fee %: any payment or extra platform fee your region charges separately. Leave it at 0 if your Seller Center statement shows none.`,
        ],
      },
      {
        id: 'formula-and-example',
        h2: 'The formula with a worked example',
        content: `The calculator works out what one order leaves you before ads, then turns that into a ROAS floor.

Fees and commission = price x (referral % + affiliate % + other %)

Profit per order before ads = price - COGS - shipping - fees and commission

Break-even ROAS = price / profit per order before ads

Break-even CPA = profit per order before ads

Margin before ads = profit per order before ads / price

Example (illustrative numbers, not client data): a $35 order with $8 COGS and $6 shipping and fulfilment. At an 8% example referral fee, TikTok takes $2.80. A 15% affiliate commission costs $5.25. With no other fee, fees and commission total $8.05. Profit per order before ads is $35 - $8 - $6 - $8.05 = $12.95, a 37.0% margin. Break-even ROAS is $35 / $12.95 = 2.70x, and you can spend up to $12.95 in ads to win one order before you lose money.

The table keeps everything else the same and changes only the affiliate commission, to show how much each extra point of commission raises your ROAS floor.`,
        table: {
          headers: ['Affiliate commission', 'Fees and commission', 'Profit before ads', 'Margin', 'Break-even ROAS'],
          rows: [
            ['0%', '$2.80', '$18.20', '52.0%', '1.92x'],
            ['10%', '$6.30', '$14.70', '42.0%', '2.38x'],
            ['15%', '$8.05', '$12.95', '37.0%', '2.70x'],
            ['20%', '$9.80', '$11.20', '32.0%', '3.13x'],
            ['25%', '$11.55', '$9.45', '27.0%', '3.70x'],
          ],
        },
      },
      {
        id: 'reading-the-result',
        h2: 'How to read the result',
        content: `Break-even ROAS is your floor, not your goal. If your GMV Max campaign or TikTok ads deliver a ROAS above it, each ad-driven order makes money before overheads. Below it, every order you buy with ads loses money, even if revenue looks strong in Seller Center. GMV Max asks for a ROI target, which is gross revenue divided by ad spend, so you can compare it directly with the break-even ROAS here.

Two things change the answer more than people expect. First, affiliate commission: an order that comes through a creator video you also boost pays both the commission and the ad cost, so include the commission when you set ad targets for those orders. If your ad-driven orders pay no commission, run the calculator with affiliate at 0 for your ad floor. Second, price: a low-priced product leaves little room once fixed costs like shipping are paid, which is why bundles often make TikTok Shop maths work.

If the calculator shows No margin, your fees, commission and costs already use up the whole price, and no ad result can fix that.`,
      },
      {
        id: 'what-to-do-next',
        h2: 'What to do next',
        content: `Use the break-even ROAS as the minimum for your campaigns, then aim above it so there is profit left for overheads and returns, which this calculator does not include. For the full plan, read our TikTok Shop strategy guide at /blog/tiktok-shop-strategy.`,
        list: [
          `Raise order value with bundles or multi-packs, which spreads shipping across more product.`,
          `Set affiliate commission from your margin, not from what other sellers offer.`,
          `Compare TikTok Shop unit economics with your own site using the break-even ROAS calculator at /tools/break-even-roas-calculator and our TikTok Shop vs Shopify guide at /blog/tiktok-shop-vs-shopify.`,
          `If you want the shop and creator programme run for you, see our TikTok Shop agency at /tiktok-shop-agency. For in-feed ads that send traffic to your own store, see our TikTok ads agency at /tiktok-ads-agency.`,
        ],
      },
      {
        id: 'improve',
        h2: 'How do you lower your TikTok Shop break-even ROAS?',
        content: `A lower break-even ROAS gives GMV Max and Shop Ads more room to spend profitably. It falls when you keep more of each order after TikTok's fees and creator commission.`,
        list: [
          '1. Raise order value with bundles and multi-packs built for the Shop, so fixed costs per order shrink.',
          '2. Set affiliate commission from your margin, not from what competitors offer, and review it by product.',
          '3. Lower product and fulfilment cost per order with supplier terms and packaging.',
          '4. Cut returns with clear listings, accurate video and honest claims.',
          '5. Compare the result with your Shopify break-even ROAS and push volume to the channel that keeps more margin.'
        ]
      }
    ],
    proof: [
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Produced for partner brands, reusable as shop and Spark Ads creative', href: '/viral-creatives' },
      { value: '150+', label: 'Verified case studies', note: 'Agency-wide results across our client accounts', href: '/case-studies' },
      { value: '$50M+', label: 'Paid social spend managed', note: 'Agency-wide Meta ad spend across 30+ niches' },
    ],
    faqs: [
      {
        question: 'What is a good break-even ROAS for TikTok Shop?',
        answer: `There is no single good number, because it depends on your price, costs, referral fee and affiliate commission. A lower break-even ROAS is better, because it gives your ads more room. In our example it is 2.70x. Work out your own figure with the calculator, then set your GMV Max ROI target above it.`,
      },
      {
        question: 'How much does TikTok Shop take per sale?',
        answer: `TikTok charges a referral fee as a percentage of each sale, and the rate depends on your region and category. TikTok's US fee table listed 6% for most categories from April 2024, and 2026 seller guides report 8% from August 2026, which we could not confirm officially. Seller Center shows the current rate for your category. Affiliate commission, if you use creators, is on top.`,
      },
      {
        question: 'Should I include affiliate commission in my break-even ROAS?',
        answer: `Include it for any order that pays both commission and ad cost, such as a boosted creator video. Leave it out for ad orders that pay no commission. If you are not sure, enter a blended rate based on the share of orders that come through creators.`,
      },
      {
        question: 'How is TikTok Shop break-even ROAS different from my Shopify break-even ROAS?',
        answer: `The formula is the same, price divided by profit per order before ads, but TikTok Shop adds a referral fee and often a creator commission. That usually means less profit per order and a higher break-even ROAS for the same product.`,
      },
      {
        question: 'What does break-even CPA mean on TikTok Shop?',
        answer: `It is the most you can spend on ads to win one order without losing money. It equals your profit per order before ads. In the example, that is $12.95. If your cost per purchase is higher than that, each ad-driven order loses money.`,
      },
    ],
    related: ['/tools', '/tools/break-even-roas-calculator', '/tiktok-shop-agency', '/tiktok-ads-agency', '/blog/tiktok-shop-strategy', '/blog/tiktok-shop-vs-shopify', '/tools/break-even-cpa-calculator', '/tools/roas-to-acos-calculator'],
    cta: {
      heading: 'Selling on TikTok Shop but unsure about profit?',
      text: `Book a Brand Growth Audit. Gaurav reviews your shop, fees, creator commission and ad results with you and helps set a ROAS floor your margin can carry.`,
    },
  },

  {
    path: '/tools/roas-to-acos-calculator',
    kind: 'tool',
    tool: 'roas-acos',
    published: '2026-11-30',
    updated: '2026-11-30',
    primaryKeyword: 'roas to acos calculator',
    secondaryKeywords: ['acos to roas calculator', 'acos vs roas', 'break even acos'],
    titleTag: 'ROAS to ACoS Calculator: Convert in One Step | Brand Scaling',
    metaDescription: 'Free ROAS to ACoS calculator. Enter ad spend and sales to get ROAS and ACoS, then add your margin to see break-even ACoS and break-even ROAS.',
    h1: 'ROAS to ACoS Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How do you convert ROAS to ACoS?',
      answer: `ACoS is 1 divided by ROAS, and ROAS is 1 divided by ACoS. A ROAS of 4x is an ACoS of 25%, because $1 of ad spend for every $4 of sales is 25%. To know if that is profitable, compare ACoS with your contribution margin before ads: the margin is your break-even ACoS.`
    },
    intro: `This ROAS to ACoS calculator converts between the two ways ad platforms report the same thing. Amazon and many marketplace tools report ACoS (advertising cost of sale), while Meta, TikTok and Google report ROAS (return on ad spend). Enter your ad spend and the sales your ads produced, and the calculator returns both.

Add your contribution margin before ads and it also shows your break-even ACoS and break-even ROAS, so you can see at a glance whether the campaign makes or loses money on each sale.`,
    sections: [
      {
        id: 'formula',
        h2: 'What is the formula for ROAS and ACoS?',
        content: `ROAS = sales from ads / ad spend

ACoS = ad spend / sales from ads = 1 / ROAS

Break-even ACoS = contribution margin before ads, as a share of price

Break-even ROAS = 1 / break-even ACoS

Contribution margin before ads is the price minus product cost, shipping, payment fees and returns, divided by the price.`
      },
      {
        id: 'worked-example',
        h2: 'Worked example: is 4x ROAS profitable?',
        content: `A brand spends $2,000 on ads and the ads bring in $8,000 of sales. ROAS is $8,000 / $2,000 = 4.00x. ACoS is $2,000 / $8,000 = 25%.

The brand keeps 35% of each sale after product cost, shipping, fees and returns. That 35% is its break-even ACoS, and 1 / 0.35 = 2.86x is its break-even ROAS. At 25% ACoS the ads spend less than the margin on each sale, so each order makes about 10% of its value in profit before fixed costs.`,
        table: {
          headers: ['ROAS', 'ACoS'],
          rows: [['2x', '50%'], ['2.5x', '40%'], ['3x', '33.3%'], ['4x', '25%'], ['5x', '20%'], ['8x', '12.5%']]
        }
      },
      {
        id: 'acos-vs-roas',
        h2: 'ACoS vs ROAS: which should you use?',
        content: `They carry the same information, so use the one your team and platforms already report in. Marketplace sellers usually think in ACoS because Amazon reports it; DTC brands usually think in ROAS because Meta, TikTok and Google report it. What matters is comparing either number with the right break-even point, and judging the whole account on blended numbers (total sales divided by total ad spend), because each platform counts its own conversions.`
      },
      {
        id: 'improve',
        h2: 'How to improve your ACoS or ROAS',
        content: `Both move for the same reasons: more sales from the same spend, or the same sales for less spend.`,
        list: [
          '1. Raise your margin: better supplier pricing, bundles and fewer returns all raise your break-even ACoS.',
          '2. Raise order value with bundles and post-purchase offers, so each click is worth more.',
          '3. Improve the page the ads land on: speed, proof and a clear offer raise conversion rate.',
          '4. Refresh creative every week on Meta and TikTok, so spend moves to new winners before ads fatigue.',
          '5. Cut campaigns and search terms that spend past your break-even point without converting.'
        ]
      }
    ],
    faqs: [
      { question: 'What is a good ACoS?', answer: 'A good ACoS is one below your break-even ACoS, which equals your contribution margin before ads. A product that keeps 40% of its price after costs breaks even at 40% ACoS, so 25% leaves real profit. A product with a 20% margin loses money at the same 25%. There is no single good number for every product.' },
      { question: 'How do I convert ACoS to ROAS?', answer: 'Divide 1 by ACoS written as a decimal. An ACoS of 20% is 0.20, and 1 divided by 0.20 is 5, so the ROAS is 5x. To go the other way, divide 1 by ROAS: a ROAS of 2.5x is an ACoS of 40%. The calculator above does both at once.' },
      { question: 'What is break-even ACoS?', answer: 'Break-even ACoS is the ACoS at which ad spend uses up all the margin on a sale, so the order makes no profit and no loss. It equals your contribution margin before ads as a share of price. If you keep $30 of a $100 sale after product, shipping, fees and returns, your break-even ACoS is 30%.' },
      { question: 'Is ROAS the same as ACoS?', answer: 'They measure the same relationship between ad spend and sales, turned upside down. ROAS divides sales by spend and is shown as a multiple, such as 4x. ACoS divides spend by sales and is shown as a percentage, such as 25%. A higher ROAS always means a lower ACoS.' },
      { question: 'Why does my blended ROAS differ from platform ROAS?', answer: 'Each ad platform counts the sales it believes it caused, and several platforms can claim the same order. Blended ROAS, also called MER, divides total store revenue by total ad spend across all channels, so nothing is counted twice. Use platform ROAS to manage campaigns and blended ROAS to judge the business.' }
    ],
    related: ['/tools', '/roas-calculator', '/tools/break-even-roas-calculator', '/tools/break-even-cpa-calculator', '/tools/mer-calculator', '/ecommerce-advertising', '/blog/what-is-roas', '/cases/dtc-case-study-16k-in-one-day'],
    cta: {
      heading: 'Want ads that clear your break-even ROAS?',
      text: 'Book a free Brand Growth Audit. We set your break-even ROAS from your real margins and show which campaigns are above and below it.'
    }
  },

  {
    path: '/tools/break-even-cpa-calculator',
    kind: 'tool',
    tool: 'break-even-cpa',
    published: '2026-11-30',
    updated: '2026-11-30',
    primaryKeyword: 'break even cpa calculator',
    secondaryKeywords: ['break even cpa', 'target cpa calculator', 'max cpa ecommerce'],
    titleTag: 'Break Even CPA Calculator for Ecommerce | Brand Scaling',
    metaDescription: 'Free break even CPA calculator for ecommerce. Find the most you can pay per order in ads, a target CPA for your profit goal and your break-even ROAS.',
    h1: 'Break Even CPA Calculator',
    eyebrow: 'Free Ecommerce Tool',
    quickAnswer: {
      question: 'How do you calculate break-even CPA?',
      answer: `Break-even CPA is your contribution margin per order: order value minus product cost, shipping, payment fees and returns. On a $60 order with $18 product cost, $7 shipping, 3% fees and 5% returns, the margin is $30.20, so paying more than $30.20 in ads for that order loses money.`
    },
    intro: `This break even CPA calculator tells you the most you can pay in ad spend to win one order without losing money. Enter your average order value, product cost, shipping, payment fee and return rate, and it returns your break-even CPA (cost per acquisition), a target CPA that leaves the profit you want, and the break-even ROAS that matches it.

Use the target CPA as the number your media buyer manages to. Cost per purchase in Meta, TikTok or Google Ads above it means each order is less profitable than planned; above the break-even CPA, each order loses money.`,
    sections: [
      {
        id: 'formula',
        h2: 'What is the break-even CPA formula?',
        content: `Contribution margin per order = order value - product cost - shipping - (order value x payment fee %) - (order value x returns %)

Break-even CPA = contribution margin per order

Target CPA = contribution margin per order - (order value x target profit %)

Break-even ROAS = order value / break-even CPA`
      },
      {
        id: 'worked-example',
        h2: 'Worked example: a $60 order',
        content: `A store with a $60 average order pays $18 for the product and $7 for shipping and fulfilment. Payment fees take 3% ($1.80) and returns cost 5% of sales ($3.00). Contribution margin is $60 - $18 - $7 - $1.80 - $3.00 = $30.20. That is the break-even CPA.

If the brand wants 10% of each order ($6.00) as profit, its target CPA is $30.20 - $6.00 = $24.20. Break-even ROAS is $60 / $30.20 = 1.99x.`,
        table: {
          headers: ['Input or output', 'Example value'],
          rows: [['Average order value', '$60'], ['Product, shipping, fees, returns', '$29.80'], ['Break-even CPA', '$30.20'], ['Target CPA at 10% profit', '$24.20'], ['Break-even ROAS', '1.99x']]
        }
      },
      {
        id: 'cpa-vs-cac',
        h2: 'Break-even CPA vs CAC: what is the difference?',
        content: `CPA in an ad platform is the ad cost of each purchase it reports, including repeat buyers. CAC (customer acquisition cost) is total acquisition spend, including agency, creative and tools, divided by new customers only. Break-even CPA tells you whether a single order pays for its ads; CAC tells you whether winning a new customer pays back over time. Use the CAC calculator alongside this one.`
      },
      {
        id: 'improve',
        h2: 'How to raise your break-even CPA',
        content: `A higher break-even CPA gives your ads more room to find customers. You raise it by keeping more of each order.`,
        list: [
          '1. Raise order value with bundles, quantity breaks and post-purchase upsells.',
          '2. Lower product and shipping cost per order: supplier terms, packaging and carrier rates.',
          '3. Cut returns with clearer product pages, sizing help and honest ad claims.',
          '4. Bring customers back through email and SMS, so the first order can run closer to break-even.',
          '5. Test new creative every week to bring actual CPA down towards the target.'
        ]
      }
    ],
    faqs: [
      { question: 'What is a good CPA for ecommerce?', answer: 'A good CPA is one below your target CPA, which is your contribution margin per order minus the profit you want to keep. A store with $30 of margin per order and a 10% profit goal on a $60 order should aim for about $24. There is no universal good CPA because margins differ so much by product.' },
      { question: 'Should I include returns in break-even CPA?', answer: 'Yes. A returned order still cost you the ad spend and often shipping, but you refund the sale. Include an allowance for returns and refunds as a percentage of order value, based on your own history. Leaving it out makes your break-even CPA look higher than it really is.' },
      { question: 'Can I run ads above my break-even CPA?', answer: 'Only on purpose, when you know repeat purchases will pay back the loss on the first order. Brands with strong repeat rates sometimes accept a first-order loss. Measure it with lifetime value and new-customer CAC, and set a limit on how far above break-even you will go.' },
      { question: 'How is break-even CPA related to break-even ROAS?', answer: 'They describe the same point. Break-even ROAS is order value divided by break-even CPA. A $60 order with a $30.20 break-even CPA has a break-even ROAS of 1.99x. Use CPA if you manage campaigns by cost per purchase, and ROAS if you manage by return on spend.' },
      { question: 'Which costs should not go into break-even CPA?', answer: 'Leave out fixed costs such as salaries, rent and software that do not change with each order. Break-even CPA is about the cost of each extra order. Fixed costs are covered by the profit left after ads, which is why a target CPA below break-even matters.' }
    ],
    related: ['/tools', '/tools/break-even-roas-calculator', '/tools/cac-calculator', '/tools/roas-to-acos-calculator', '/tools/profit-margin-calculator', '/ecommerce-advertising', '/meta-ads-agency'],
    cta: {
      heading: 'Need ads that stay under your target CPA?',
      text: 'Book a free Brand Growth Audit. We work out your break-even and target CPA from your real numbers and show what to change first.'
    }
  }
];
