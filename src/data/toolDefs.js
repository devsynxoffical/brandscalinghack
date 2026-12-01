// Calculator definitions for /tools/* pages. Each `compute` returns display rows.
// The formulas match the copy in src/data/pages/tools.js.

const usd = (n) => (Number.isFinite(n) ? `${n < 0 ? '-' : ''}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'n/a');
const usd0 = (n) => (Number.isFinite(n) ? `$${Math.round(n).toLocaleString('en-US')}` : 'n/a');
const pct = (n, d = 1) => (Number.isFinite(n) ? `${(n * 100).toFixed(d)}%` : 'n/a');
const x = (n) => (Number.isFinite(n) && n > 0 ? `${n.toFixed(2)}x` : 'n/a');
const num = (n, d = 0) => (Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d }) : 'n/a');
const div = (a, b) => (b ? a / b : NaN);

export const TOOL_DEFS = {
  markup: {
    name: 'Markup calculator',
    inputs: [
      { id: 'cost', label: 'Cost per unit', unit: '$', default: 20 },
      { id: 'price', label: 'Selling price per unit', unit: '$', default: 50 },
      { id: 'target', label: 'Target markup', unit: '%', default: 150 }
    ],
    compute: ({ cost, price, target }) => [
      { label: 'Markup', value: pct(div(price - cost, cost)), primary: true, note: 'Profit divided by cost.' },
      { label: 'Gross margin', value: pct(div(price - cost, price)), note: 'Profit divided by selling price.' },
      { label: 'Gross profit per unit', value: usd(price - cost) },
      { label: 'Price for your target markup', value: usd(cost * (1 + target / 100)), note: `Cost x (1 + ${target}%).` }
    ]
  },
  roi: {
    name: 'ROI calculator',
    inputs: [
      { id: 'invested', label: 'Amount invested', unit: '$', default: 10000 },
      { id: 'returned', label: 'Amount returned', unit: '$', default: 14500 }
    ],
    compute: ({ invested, returned }) => [
      { label: 'ROI', value: pct(div(returned - invested, invested)), primary: true, note: '(Amount returned - amount invested) / amount invested.' },
      { label: 'Net profit', value: usd(returned - invested) },
      { label: 'Return multiple', value: x(div(returned, invested)), note: 'Amount returned / amount invested.' }
    ]
  },
  fba: {
    name: 'Amazon FBA profit calculator',
    inputs: [
      { id: 'price', label: 'Selling price', unit: '$', default: 30 },
      { id: 'cost', label: 'Product cost (landed)', unit: '$', default: 7 },
      { id: 'refpct', label: 'Referral fee', unit: '%', default: 15 },
      { id: 'refmin', label: 'Referral fee minimum', unit: '$', default: 0.3 },
      { id: 'fba', label: 'FBA fulfillment fee per unit', unit: '$', default: 5 },
      { id: 'other', label: 'Storage, inbound and other fees per unit', unit: '$', default: 0.5 },
      { id: 'ads', label: 'Ad cost per unit sold', unit: '$', default: 4 }
    ],
    compute: ({ price, cost, refpct, refmin, fba, other, ads }) => {
      const ref = Math.max(price * (refpct / 100), refmin);
      const fees = ref + fba + other;
      const before = price - cost - fees;
      const profit = before - ads;
      return [
        { label: 'Profit per unit after ads', value: usd(profit), primary: true, note: profit < 0 ? 'Each unit loses money at these numbers.' : 'Before fixed costs and the selling plan fee.' },
        { label: 'Net margin', value: pct(div(profit, price)) },
        { label: 'Referral fee', value: usd(ref), note: 'The greater of the percentage and the minimum.' },
        { label: 'Total Amazon fees per unit', value: usd(fees) },
        { label: 'Break-even ACoS', value: pct(div(before, price)), note: 'Ad spend as a share of sales that leaves zero profit.' }
      ];
    }
  },
  'etsy-fee': {
    name: 'Etsy fee calculator',
    inputs: [
      { id: 'price', label: 'Item price', unit: '$', default: 40 },
      { id: 'shipping', label: 'Shipping charged to the buyer', unit: '$', default: 5 },
      { id: 'cost', label: 'Item cost (materials and labor)', unit: '$', default: 12 },
      { id: 'shipcost', label: 'Your shipping cost', unit: '$', default: 5 },
      { id: 'listing', label: 'Listing fee', unit: '$', default: 0.2 },
      { id: 'trans', label: 'Transaction fee', unit: '%', default: 6.5 },
      { id: 'procpct', label: 'Payment processing fee (US default)', unit: '%', default: 3 },
      { id: 'procfix', label: 'Payment processing fixed fee', unit: '$', default: 0.25 },
      { id: 'offsite', label: 'Offsite Ads fee, if the sale came from one', unit: '%', default: 0 }
    ],
    compute: ({ price, shipping, cost, shipcost, listing, trans, procpct, procfix, offsite }) => {
      const total = price + shipping;
      const tFee = total * (trans / 100);
      const pFee = total * (procpct / 100) + procfix;
      const oFee = Math.min(total * (offsite / 100), 100);
      const fees = listing + tFee + pFee + oFee;
      const profit = total - fees - cost - shipcost;
      return [
        { label: 'Profit per sale', value: usd(profit), primary: true, note: profit < 0 ? 'This sale loses money after fees.' : 'After Etsy fees, item cost and shipping.' },
        { label: 'Total Etsy fees', value: usd(fees), note: `${pct(div(fees, total))} of the order total.` },
        { label: 'Transaction fee', value: usd(tFee) },
        { label: 'Payment processing fee', value: usd(pFee), note: procpct === 0 && procfix === 0 ? 'Enter your country rate from Etsy to include it.' : '' },
        { label: 'Offsite Ads fee', value: usd(oFee), note: 'Capped at $100 per order.' },
        { label: 'Profit margin', value: pct(div(profit, total)) }
      ];
    }
  },
  ctr: {
    name: 'CTR calculator',
    inputs: [
      { id: 'impressions', label: 'Impressions', unit: '', default: 50000 },
      { id: 'clicks', label: 'Clicks', unit: '', default: 750 },
      { id: 'spend', label: 'Ad spend (optional)', unit: '$', default: 600 }
    ],
    compute: ({ impressions, clicks, spend }) => [
      { label: 'CTR', value: pct(div(clicks, impressions), 2), primary: true, note: 'Clicks / impressions.' },
      { label: 'CPC', value: spend > 0 ? usd(div(spend, clicks)) : 'n/a', note: 'Spend / clicks.' },
      { label: 'CPM', value: spend > 0 ? usd(div(spend, impressions) * 1000) : 'n/a', note: 'Cost per 1,000 impressions.' }
    ]
  },
  cpc: {
    name: 'CPC calculator',
    inputs: [
      { id: 'spend', label: 'Ad spend', unit: '$', default: 1500 },
      { id: 'clicks', label: 'Clicks', unit: '', default: 1200 },
      { id: 'cr', label: 'Conversion rate', unit: '%', default: 2 },
      { id: 'aov', label: 'Average order value', unit: '$', default: 70 }
    ],
    compute: ({ spend, clicks, cr, aov }) => {
      const cpc = div(spend, clicks);
      const orders = clicks * (cr / 100);
      return [
        { label: 'CPC', value: usd(cpc), primary: true, note: 'Ad spend / clicks.' },
        { label: 'Orders at this conversion rate', value: num(orders, 1) },
        { label: 'Cost per purchase', value: usd(div(spend, orders)), note: 'CPC / conversion rate.' },
        { label: 'ROAS', value: x(div(orders * aov, spend)) },
        { label: 'Revenue per click', value: usd(aov * (cr / 100)), note: 'AOV x conversion rate. Your break-even CPC is this figure times your margin.' }
      ];
    }
  },
  'stripe-fee': {
    name: 'Stripe fee calculator',
    inputs: [
      { id: 'amount', label: 'Charge amount', unit: '$', default: 100 },
      { id: 'pct', label: 'Percentage fee', unit: '%', default: 2.9 },
      { id: 'fixed', label: 'Fixed fee', unit: '$', default: 0.3 },
      { id: 'intl', label: 'International card surcharge', unit: '%', default: 0 },
      { id: 'fx', label: 'Currency conversion surcharge', unit: '%', default: 0 }
    ],
    compute: ({ amount, pct: p, fixed, intl, fx }) => {
      const rate = (p + intl + fx) / 100;
      const fee = amount * rate + fixed;
      const gross = (amount + fixed) / (1 - rate);
      return [
        { label: 'Stripe fee', value: usd(fee), primary: true, note: `${(rate * 100).toFixed(2)}% + ${usd(fixed)}.` },
        { label: 'You receive', value: usd(amount - fee) },
        { label: 'Charge this to receive the full amount', value: usd(gross), note: '(Amount + fixed fee) / (1 - percentage).' },
        { label: 'Effective fee rate', value: pct(div(fee, amount), 2) }
      ];
    }
  },
  'roas-acos': {
    name: 'ROAS to ACoS calculator',
    inputs: [
      { id: 'spend', label: 'Ad spend', unit: '$', default: 2000 },
      { id: 'sales', label: 'Sales attributed to ads', unit: '$', default: 8000 },
      { id: 'margin', label: 'Contribution margin before ads', unit: '%', default: 35 }
    ],
    compute: ({ spend, sales, margin }) => {
      const roas = div(sales, spend);
      const acos = div(spend, sales);
      const m = margin / 100;
      return [
        { label: 'ROAS', value: x(roas), primary: true, note: 'Sales divided by ad spend.' },
        { label: 'ACoS', value: pct(acos), note: 'Ad spend divided by sales. ACoS = 1 / ROAS.' },
        { label: 'Break-even ACoS', value: m > 0 ? pct(m) : 'n/a', note: 'Equal to your contribution margin before ads.' },
        { label: 'Break-even ROAS', value: m > 0 ? x(1 / m) : 'n/a', note: Number.isFinite(acos) && m > 0 ? (acos <= m ? 'Your ads are at or above break-even.' : 'Your ads cost more than your margin on these sales.') : '' }
      ];
    }
  },
  'break-even-cpa': {
    name: 'Break-even CPA calculator',
    inputs: [
      { id: 'price', label: 'Average order value', unit: '$', default: 60 },
      { id: 'cogs', label: 'Product cost (COGS) per order', unit: '$', default: 18 },
      { id: 'ship', label: 'Shipping and fulfilment per order', unit: '$', default: 7 },
      { id: 'fee', label: 'Payment processing fee', unit: '%', default: 3 },
      { id: 'returns', label: 'Returns and refunds', unit: '%', default: 5 },
      { id: 'target', label: 'Target profit per order', unit: '%', default: 10 }
    ],
    compute: ({ price, cogs, ship, fee, returns, target }) => {
      const cm = price - cogs - ship - price * (fee / 100) - price * (returns / 100);
      const tcpa = cm - price * (target / 100);
      return [
        { label: 'Break-even CPA', value: usd(cm), primary: true, note: cm > 0 ? 'The most you can pay in ads for one order without losing money.' : 'No margin left to pay for ads.' },
        { label: 'Target CPA for your profit goal', value: usd(tcpa), note: `Leaves ${target}% of the order value as profit.` },
        { label: 'Break-even ROAS', value: cm > 0 ? x(price / cm) : 'No margin' },
        { label: 'Contribution margin before ads', value: pct(div(cm, price)) }
      ];
    }
  },
  'discount-break-even': {
    name: 'Discount break-even calculator',
    inputs: [
      { id: 'price', label: 'Selling price per order', unit: '$', default: 80 },
      { id: 'cogs', label: 'Product cost (COGS) per order', unit: '$', default: 24 },
      { id: 'ship', label: 'Shipping and fulfilment per order', unit: '$', default: 9 },
      { id: 'fee', label: 'Payment processing fee', unit: '%', default: 3 },
      { id: 'discount', label: 'Discount', unit: '%', default: 25 }
    ],
    compute: ({ price, cogs, ship, fee, discount }) => {
      const before = price - cogs - ship - price * (fee / 100);
      const sale = price * (1 - discount / 100);
      const after = sale - cogs - ship - sale * (fee / 100);
      const mult = after > 0 ? before / after : NaN;
      return [
        { label: 'Orders needed for the same profit', value: after > 0 ? `${mult.toFixed(2)}x` : 'Loses money', primary: true, note: after > 0 ? `${Math.round((mult - 1) * 100)}% more orders than at full price.` : 'The discount wipes out the margin on every order.' },
        { label: 'Break-even ROAS after discount', value: after > 0 ? x(sale / after) : 'No margin', note: `Was ${before > 0 ? x(price / before) : 'n/a'} at full price.` },
        { label: 'Margin per order after discount', value: usd(after), note: `Was ${usd(before)} at full price.` },
        { label: 'Discounted price', value: usd(sale) }
      ];
    }
  },
  'profit-margin': {
    name: 'Ecommerce profit margin calculator',
    inputs: [
      { id: 'price', label: 'Selling price per order', unit: '$', default: 70 },
      { id: 'cogs', label: 'Product cost (COGS) per order', unit: '$', default: 21 },
      { id: 'ship', label: 'Shipping and fulfilment per order', unit: '$', default: 8 },
      { id: 'fee', label: 'Payment processing fee', unit: '%', default: 3 },
      { id: 'cpa', label: 'Ad cost per order (CPA)', unit: '$', default: 25 },
      { id: 'returns', label: 'Return rate', unit: '%', default: 6 }
    ],
    compute: ({ price, cogs, ship, fee, cpa, returns }) => {
      const cm = price - cogs - ship - price * (fee / 100);
      const ret = price * (returns / 100);
      const net = cm - cpa - ret;
      return [
        { label: 'Net profit per order', value: usd(net), primary: true, note: net < 0 ? 'Each order loses money after ads and returns.' : 'After product, shipping, fees, ads and returns.' },
        { label: 'Net margin', value: pct(div(net, price)) },
        { label: 'Contribution margin before ads', value: usd(cm), note: 'Price minus COGS, shipping and fees.' },
        { label: 'Gross margin', value: pct(div(price - cogs, price)), note: '(Price minus COGS) / price.' },
        { label: 'Expected return cost per order', value: usd(ret), note: 'Each return treated as a full refund.' }
      ];
    }
  },
  'break-even-roas': {
    name: 'Break-even ROAS calculator',
    inputs: [
      { id: 'price', label: 'Selling price per order', unit: '$', default: 60 },
      { id: 'cogs', label: 'Product cost (COGS) per order', unit: '$', default: 18 },
      { id: 'ship', label: 'Shipping and fulfilment per order', unit: '$', default: 8 },
      { id: 'fee', label: 'Payment processing fee', unit: '%', default: 3 }
    ],
    compute: ({ price, cogs, ship, fee }) => {
      const cm = price - cogs - ship - price * (fee / 100);
      const cmPct = div(cm, price);
      const beRoas = cm > 0 ? price / cm : NaN;
      return [
        { label: 'Break-even ROAS', value: cm > 0 ? x(beRoas) : 'No margin', primary: true, note: 'Below this ROAS each order loses money on ad spend.' },
        { label: 'Break-even CPA', value: usd(cm), note: 'The most you can pay in ads per order.' },
        { label: 'Contribution margin per order', value: usd(cm), note: 'Before ad spend.' },
        { label: 'Contribution margin', value: pct(cmPct) }
      ];
    }
  },
  mer: {
    name: 'MER calculator',
    inputs: [
      { id: 'revenue', label: 'Total revenue, all channels', unit: '$', default: 250000 },
      { id: 'spend', label: 'Total marketing spend, all channels', unit: '$', default: 50000 },
      { id: 'newRevenue', label: 'New-customer revenue', unit: '$', default: 150000, optional: true }
    ],
    compute: ({ revenue, spend, newRevenue }) => [
      { label: 'MER', value: x(div(revenue, spend)), primary: true, note: 'Total revenue / total marketing spend.' },
      { label: 'New-customer MER (aMER)', value: newRevenue ? x(div(newRevenue, spend)) : 'Add new-customer revenue', note: 'New-customer revenue / total marketing spend.' },
      { label: 'Advertising-to-sales ratio', value: pct(div(spend, revenue)), note: 'Marketing spend / revenue: the inverse of MER.' }
    ]
  },
  cac: {
    name: 'Ecommerce CAC calculator',
    inputs: [
      { id: 'spend', label: 'Total marketing spend', unit: '$', default: 40000 },
      { id: 'other', label: 'Other acquisition costs (agency, creative, tools)', unit: '$', default: 8000 },
      { id: 'customers', label: 'New customers acquired', default: 800 },
      { id: 'aov', label: 'Average first-order value', unit: '$', default: 75 },
      { id: 'margin', label: 'Gross margin', unit: '%', default: 65 }
    ],
    compute: ({ spend, other, customers, aov, margin }) => {
      const cac = div(spend + other, customers);
      const gp = aov * (margin / 100);
      return [
        { label: 'CAC', value: usd(cac), primary: true, note: '(Marketing spend + other acquisition costs) / new customers.' },
        { label: 'First-order gross profit', value: usd(gp), note: 'AOV x gross margin.' },
        { label: 'First-order profit after CAC', value: usd(gp - cac), note: gp - cac < 0 ? 'Negative: repeat purchases must pay back the rest.' : 'Positive: the first order pays for the customer.' }
      ];
    }
  },
  ltv: {
    name: 'Customer LTV calculator',
    inputs: [
      { id: 'aov', label: 'Average order value', unit: '$', default: 70 },
      { id: 'margin', label: 'Gross margin', unit: '%', default: 60 },
      { id: 'orders', label: 'Orders per customer per year', default: 2.5, step: '0.1' },
      { id: 'years', label: 'Expected customer lifespan', unit: 'years', default: 2, step: '0.5' },
      { id: 'cac', label: 'CAC', unit: '$', default: 60, optional: true }
    ],
    compute: ({ aov, margin, orders, years, cac }) => {
      const revLtv = aov * orders * years;
      const gpLtv = revLtv * (margin / 100);
      const monthlyGp = (aov * (margin / 100) * orders) / 12;
      return [
        { label: 'Gross-profit LTV', value: usd(gpLtv), primary: true, note: 'Revenue LTV x gross margin.' },
        { label: 'Revenue LTV', value: usd(revLtv), note: 'AOV x orders per year x years.' },
        { label: 'LTV:CAC', value: cac ? `${num(div(gpLtv, cac), 2)} : 1` : 'Add CAC', note: 'Gross-profit LTV / CAC.' },
        { label: 'CAC payback', value: cac ? `${num(div(cac, monthlyGp), 1)} months` : 'Add CAC', note: 'CAC / monthly gross profit per customer.' }
      ];
    }
  },
  aov: {
    name: 'Average order value calculator',
    inputs: [
      { id: 'revenue', label: 'Total revenue', unit: '$', default: 180000 },
      { id: 'orders', label: 'Number of orders', default: 3000 },
      { id: 'share', label: 'Orders that take a bundle', unit: '%', default: 25, optional: true },
      { id: 'extra', label: 'Extra revenue per bundle order', unit: '$', default: 20, optional: true }
    ],
    compute: ({ revenue, orders, share, extra }) => {
      const aov = div(revenue, orders);
      const newAov = aov + (share / 100) * extra;
      return [
        { label: 'AOV', value: usd(aov), primary: true, note: 'Revenue / orders.' },
        { label: 'AOV with bundles', value: usd(newAov), note: 'AOV + bundle share x extra revenue per bundle order.' },
        { label: 'Revenue lift', value: pct(div(newAov, aov) - 1), note: 'Same orders, higher basket.' }
      ];
    }
  },
  'meta-ads-budget': {
    name: 'Facebook ads budget calculator',
    inputs: [
      { id: 'target', label: 'Target monthly revenue from ads', unit: '$', default: 120000 },
      { id: 'aov', label: 'Average order value', unit: '$', default: 80 },
      { id: 'roas', label: 'Target ROAS', unit: 'x', default: 3, step: '0.1' }
    ],
    compute: ({ target, aov, roas }) => {
      const spend = div(target, roas);
      const purchases = div(target, aov);
      const weekly = purchases / 4.3;
      return [
        { label: 'Monthly ad spend needed', value: usd0(spend), primary: true, note: 'Target revenue / target ROAS.' },
        { label: 'Daily budget', value: usd0(spend / 30) },
        { label: 'Target CPA', value: usd(div(aov, roas)), note: 'AOV / target ROAS.' },
        { label: 'Purchases needed', value: `${num(purchases)} a month`, note: `About ${num(weekly)} a week. Around 50 purchases a week per campaign helps Meta exit the learning phase.` }
      ];
    }
  },
  'conversion-rate': {
    name: 'Ecommerce conversion rate calculator',
    inputs: [
      { id: 'sessions', label: 'Sessions', default: 60000 },
      { id: 'orders', label: 'Orders', default: 900 },
      { id: 'aov', label: 'Average order value', unit: '$', default: 70 }
    ],
    compute: ({ sessions, orders, aov }) => {
      const cvr = div(orders, sessions);
      return [
        { label: 'Conversion rate', value: pct(cvr, 2), primary: true, note: 'Orders / sessions.' },
        { label: 'Revenue per session', value: usd(cvr * aov), note: 'Conversion rate x AOV.' },
        { label: 'Extra revenue at +0.5 pts CVR', value: usd0(sessions * 0.005 * aov), note: 'Same traffic, conversion rate 0.5 percentage points higher.' }
      ];
    }
  },
  'tiktok-shop-break-even': {
    name: 'TikTok Shop break-even ROAS calculator',
    inputs: [
      { id: 'price', label: 'Selling price per order', unit: '$', default: 35 },
      { id: 'cogs', label: 'Product cost (COGS) per order', unit: '$', default: 8 },
      { id: 'ship', label: 'Shipping and fulfilment you pay per order', unit: '$', default: 6 },
      { id: 'referral', label: 'TikTok Shop referral fee (example rate)', unit: '%', default: 8 },
      { id: 'affiliate', label: 'Affiliate commission you set (0 if none)', unit: '%', default: 15 },
      { id: 'other', label: 'Other fee if charged separately (often 0)', unit: '%', default: 0 }
    ],
    compute: ({ price, cogs, ship, referral, affiliate, other }) => {
      const refFee = price * (referral / 100);
      const affFee = price * (affiliate / 100);
      const otherFee = price * (other / 100);
      const fees = refFee + affFee + otherFee;
      const cm = price - cogs - ship - fees;
      return [
        { label: 'Break-even ROAS for TikTok ads and GMV Max', value: cm > 0 ? x(price / cm) : 'No margin', primary: true, note: cm > 0 ? 'Price / profit per order before ads. Below this ROAS each ad-driven order loses money.' : 'Fees, commission and costs use up the whole price, so no ROAS breaks even.' },
        { label: 'Profit per order before ads', value: usd(cm), note: 'Price minus COGS, shipping, referral fee, affiliate commission and other fees.' },
        { label: 'Break-even ad cost per order (CPA)', value: cm > 0 ? usd(cm) : 'No margin', note: 'The most you can spend on ads to win one order and still break even.' },
        { label: 'Fees and commission per order', value: usd(fees), note: `Referral ${usd(refFee)}, affiliate ${usd(affFee)}, other ${usd(otherFee)}.` },
        { label: 'Margin before ads', value: pct(div(cm, price)), note: 'Profit per order before ads / price.' }
      ];
    }
  }
};
