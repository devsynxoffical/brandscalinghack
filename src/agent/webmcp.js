// WebMCP: tools that in-browser AI agents can call on brandscalinghacks.com.
// Registered with navigator.modelContext on page load (only in browsers that support it).
// All tools are read-only: they answer questions from the site's own published data
// (/agent/site-data.json, built with the site) or run the same formulas as the free calculators.
// They never submit forms, send messages or book calls; a booking tool only returns the booking link.

let dataPromise;
const loadData = () => {
  if (!dataPromise) dataPromise = fetch('/agent/site-data.json', { credentials: 'omit' }).then((r) => r.json());
  return dataPromise;
};
const text = (value) => ({ content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] });
const num = (v) => (typeof v === 'number' ? v : Number(v));
const round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d;

export const TOOLS = [
  {
    name: 'get_business_info',
    description: 'Facts about Brand Scaling, a New York DTC marketing and ecommerce growth agency: what it does, who it is for, how pricing works, address, email, phone and the booking link.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: async () => text((await loadData()).business)
  },
  {
    name: 'list_services',
    description: 'List the ecommerce marketing services Brand Scaling offers (Meta, TikTok, Google, Shopify, CRO, email, Amazon and more), each with a one-line description and its page URL. Optionally filter by a word such as "shopify" or "tiktok".',
    inputSchema: { type: 'object', properties: { filter: { type: 'string', description: 'Optional word to filter services by name, group or description.' } }, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: async ({ filter } = {}) => {
      const all = (await loadData()).services;
      const f = String(filter || '').toLowerCase().trim();
      return text(f ? all.filter((s) => `${s.group} ${s.name} ${s.description}`.toLowerCase().includes(f)) : all);
    }
  },
  {
    name: 'find_case_studies',
    description: 'Find Brand Scaling case studies with published results from client ad accounts (revenue, ROAS, niche, URL). Optionally filter by niche, for example "skincare", "supplements", "fashion" or "dropshipping".',
    inputSchema: { type: 'object', properties: { niche: { type: 'string', description: 'Optional niche or keyword to filter by.' }, limit: { type: 'integer', minimum: 1, maximum: 50, description: 'Maximum results (default 10).' } }, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: async ({ niche, limit } = {}) => {
      const all = (await loadData()).caseStudies;
      const f = String(niche || '').toLowerCase().trim();
      const list = f ? all.filter((c) => `${c.title} ${c.niche || ''}`.toLowerCase().includes(f)) : all;
      return text(list.slice(0, Math.min(Math.max(num(limit) || 10, 1), 50)));
    }
  },
  {
    name: 'search_site',
    description: 'Search the pages of brandscalinghacks.com (services, guides, calculators, comparisons) by keyword and return matching titles, summaries and URLs.',
    inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'What to look for, for example "shopify migration" or "break even roas".' }, limit: { type: 'integer', minimum: 1, maximum: 20 } }, required: ['query'], additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: async ({ query, limit } = {}) => {
      const words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
      const pages = (await loadData()).pages.map((p) => {
        const hay = `${p.title} ${p.summary} ${p.url}`.toLowerCase();
        return { p, score: words.reduce((n, w) => n + (hay.includes(w) ? 1 : 0), 0) };
      }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
      return text(pages.slice(0, Math.min(Math.max(num(limit) || 8, 1), 20)).map((x) => x.p));
    }
  },
  {
    name: 'calculate_break_even_roas',
    description: 'Calculate the break-even ROAS and break-even cost per purchase for an ecommerce product from its price and per-order costs, using the same formula as the site\'s break-even ROAS calculator.',
    inputSchema: {
      type: 'object',
      properties: {
        price: { type: 'number', description: 'Selling price per order in dollars.' },
        productCost: { type: 'number', description: 'Product cost (COGS) per order in dollars.' },
        shippingCost: { type: 'number', description: 'Shipping and fulfilment per order in dollars (default 0).' },
        feePercent: { type: 'number', description: 'Payment processing fee as a percentage of price (default 0).' },
        returnsPercent: { type: 'number', description: 'Returns allowance as a percentage of price (default 0).' }
      },
      required: ['price', 'productCost'],
      additionalProperties: false
    },
    annotations: { readOnlyHint: true },
    execute: async ({ price, productCost, shippingCost = 0, feePercent = 0, returnsPercent = 0 }) => {
      const p = num(price);
      const margin = p - num(productCost) - num(shippingCost) - p * (num(feePercent) / 100) - p * (num(returnsPercent) / 100);
      if (!(p > 0)) return text('Price must be greater than zero.');
      if (margin <= 0) return text({ contributionMarginPerOrder: round(margin), breakEvenRoas: null, note: 'No margin is left to pay for ads at these costs.' });
      return text({ contributionMarginPerOrder: round(margin), contributionMarginPercent: round((margin / p) * 100, 1), breakEvenRoas: round(p / margin), breakEvenCpa: round(margin), calculator: 'https://www.brandscalinghacks.com/tools/break-even-roas-calculator' });
    }
  },
  {
    name: 'calculate_markup',
    description: 'Calculate markup, gross margin and gross profit from a product\'s cost and selling price, using the same formula as the site\'s markup calculator.',
    inputSchema: { type: 'object', properties: { cost: { type: 'number', description: 'Cost per unit in dollars.' }, price: { type: 'number', description: 'Selling price per unit in dollars.' } }, required: ['cost', 'price'], additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: async ({ cost, price }) => {
      const c = num(cost); const p = num(price);
      if (!(c > 0) || !(p > 0)) return text('Cost and price must be greater than zero.');
      return text({ markupPercent: round(((p - c) / c) * 100, 1), grossMarginPercent: round(((p - c) / p) * 100, 1), grossProfitPerUnit: round(p - c), calculator: 'https://www.brandscalinghacks.com/tools/markup-calculator' });
    }
  },
  {
    name: 'get_booking_link',
    description: 'Get the link to book a free Brand Growth Audit call with Brand Scaling. Returns the URL only; it does not book anything.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: async () => text({ bookingUrl: 'https://www.brandscalinghacks.com/book', contactUrl: 'https://www.brandscalinghacks.com/contact', email: 'info@brandscalinghacks.com' })
  }
];

export function registerWebMcpTools() {
  if (typeof navigator === 'undefined') return;
  const mc = navigator.modelContext;
  if (!mc) return;
  try {
    if (typeof mc.registerTool === 'function') {
      TOOLS.forEach((tool) => mc.registerTool(tool));
    } else if (typeof mc.provideContext === 'function') {
      mc.provideContext({ tools: TOOLS });
    }
  } catch (err) {
    // A failed registration must never affect the page for human visitors
    if (typeof console !== 'undefined') console.warn('WebMCP registration failed', err);
  }
}
