// Location pages, global batch 2: Canada (country), Vancouver, Germany (country), Berlin. Data only.
// Brand Scaling's only office is New York. These markets are served remotely from New York.
// Local facts (tax rates, privacy law names, holidays, time offsets) were checked on 7 December 2026; sources sit in each section.
export default [
  {
    path: '/locations/canada',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency canada',
    location: { region: 'Canada', country: 'CA' },
    published: '2026-12-07',
    updated: '2026-12-07',
    titleTag: 'Ecommerce Marketing Agency Canada | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Canada DTC brands can work with remotely from New York: Meta, TikTok and Shopify growth built for CAD, GST/HST and CASL.',
    h1: 'Ecommerce Marketing Agency Canada: Paid Growth for Canadian DTC Brands',
    eyebrow: 'Canada',
    quickAnswer: {
      question: 'Can a New York agency run ecommerce marketing for a Canadian brand?',
      answer: 'Yes. Brand Scaling works with Canadian brands remotely from its one office in New York. We run Meta, TikTok and Google ads, Shopify CRO and Klaviyo retention, set up for CAD pricing, GST, HST and provincial sales tax, CASL email consent and the Canadian sales calendar. We have no Canadian office and no published Canadian result yet.'
    },
    intro: `If you are looking for an ecommerce marketing agency Canada based brands can hand their paid growth to, start with the facts. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings anywhere in Canada. The work is done remotely from New York.

We have no published result from a Canadian client yet, so every number on this page is agency-wide. What this page covers is the national picture: how sales tax works, what the privacy and anti-spam rules mean for tracking and email, what to check before a US brand ships north, and how the calendar differs. Tax and privacy points here are general information, not legal or tax advice. For city detail, see our Toronto and Vancouver pages.`,
    sections: [
      {
        id: 'sales-tax-by-province',
        h2: 'GST, HST and provincial sales tax: one country, several rates',
        content: `Canada does not have one sales tax rate. There is a 5 percent federal GST. Some provinces combine it with their own tax into a single HST. Others add a separate provincial tax on top. The rate a buyer pays depends on where the order is delivered, not where the store is based. The rates below were checked on 7 December 2026.

For an ad account this matters in two ways. First, the same C$100 basket costs the buyer C$105 in Alberta and C$115 in New Brunswick, so a free shipping threshold or bundle price does not feel the same everywhere. Second, the tax is not your revenue, so targets must be built on the pre-tax figure.`,
        table: {
          headers: ['Where the order ships', 'Tax system', 'Combined rate'],
          rows: [
            ['Alberta, Yukon, Northwest Territories, Nunavut', 'GST only', '5%'],
            ['Ontario', 'HST', '13%'],
            ['Nova Scotia', 'HST (lowered on 1 April 2025)', '14%'],
            ['New Brunswick, Newfoundland and Labrador, Prince Edward Island', 'HST', '15%'],
            ['British Columbia', 'GST 5% plus PST 7%', '12%'],
            ['Manitoba', 'GST 5% plus provincial tax 7%', '12%'],
            ['Saskatchewan', 'GST 5% plus PST 6%', '11%'],
            ['Quebec', 'GST 5% plus QST 9.975%', '14.975%']
          ]
        },
        sources: [
          { href: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html', text: 'Canada Revenue Agency: Charge and collect the GST/HST, which rate to charge' },
          { href: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html', text: 'Canada Revenue Agency: GST/HST calculator and rates' },
          { href: 'https://www.taxtips.ca/salestaxes/sales-tax-rates-2026.htm', text: 'TaxTips.ca: 2026 sales tax rates by province' }
        ]
      },
      {
        id: 'cad-pricing',
        h2: 'CAD prices shown before tax, and what that does to ROAS',
        content: `Canadian stores normally show prices in Canadian dollars before sales tax, and the tax is added at checkout. The Competition Bureau's rules against drip pricing make an exception for charges that the government imposes on the buyer, such as sales tax. Every other mandatory fee has to be in the advertised price.

We set break-even ROAS on pre-tax revenue, and we check what purchase value your store sends to Meta and Google. If the value includes tax, platform ROAS is overstated by a different amount in each province. We also judge the account on blended numbers from Shopify, such as MER, so a reporting quirk is not mistaken for performance.`,
        list: [
          'Ads, product pages and offers priced in CAD, not converted from USD at checkout',
          'Break-even ROAS built on revenue before GST, HST, PST or QST',
          'Free shipping thresholds tested against the highest and lowest tax provinces',
          'Fees such as handling shown inside the advertised price, not added late'
        ],
        sources: [
          { href: 'https://competition-bureau.canada.ca/en/node/662', text: 'Competition Bureau Canada: Drip pricing' }
        ]
      },
      {
        id: 'privacy-casl',
        h2: 'PIPEDA, provincial privacy laws and CASL',
        content: `PIPEDA is the federal law for personal information collected in the course of commercial activity. Alberta, British Columbia and Quebec have their own private sector privacy laws that have been deemed substantially similar, and those apply inside each province instead. Information that crosses a provincial or national border still falls under PIPEDA. For a store that sells nationwide, that means the privacy notice and consent setup should be reviewed with all of these in mind.

Email and SMS are covered by Canada's anti-spam legislation, CASL. The CRTC sets out three requirements for a commercial electronic message: consent from the recipient, either express or implied, clear identification of the sender with contact information, and a working unsubscribe mechanism. Text messages are covered too. In practice we build Klaviyo sign-up forms with plain consent wording, keep a record of when and how each subscriber joined, and set up the Conversions API alongside your consent tool.`,
        sources: [
          { href: 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/r_o_p/prov-pipeda/', text: 'Office of the Privacy Commissioner of Canada: Provincial laws that may apply instead of PIPEDA' },
          { href: 'https://crtc.gc.ca/eng/com500/faq500.htm', text: "CRTC: Frequently asked questions about Canada's anti-spam legislation" }
        ]
      },
      {
        id: 'quebec-french',
        h2: 'Quebec and French',
        content: `Quebec's Charter of the French Language treats websites and social media used to market products as commercial publications, and it requires a French version for enterprises it covers. Legal commentary notes that the language office focuses on businesses with an establishment in Quebec, so whether the rule applies to you is a question for a lawyer, not for an agency.

The commercial case is simpler. If Quebec is a real share of your sales, plan French ads, a French store and French emails, and run them as separate campaigns. Brand Scaling works in English. French copy needs a native writer or reviewer on your side, and we build the testing structure around it.`,
        sources: [
          { href: 'https://educaloi.qc.ca/en/understanding-the-law/language-legislation-does-your-website-comply', text: 'Educaloi: Language legislation, does your website comply?' },
          { href: 'https://www.smartbiggar.ca/insights/publication/french-language-requirements-quebec-language-commercial-publications-websites-social-media', text: 'Smart and Biggar: French language requirements for commercial publications, websites and social media' }
        ]
      },
      {
        id: 'us-brands-shipping-north',
        h2: 'Selling into Canada from the US',
        content: `Many of the brands that ask us about Canada are American. The first thing we check is landed cost. Under the Canada-United States-Mexico Agreement, courier shipments from the US or Mexico get relief from customs duties up to C$150 and from taxes up to C$40, checked on 7 December 2026. The Canada Border Services Agency states that postal shipments were not changed by the agreement, and a lower C$20 threshold applies to courier shipments from other countries. So the carrier you choose changes what your customer pays at the door.

A fee at the door is one of the fastest ways to lose a repeat customer. Before scaling Canadian spend we look at whether duties and taxes can be collected at checkout, whether stock should sit with a Canadian fulfilment partner, and what delivery time the ad can honestly promise. Whether you need to register for GST/HST as a non-resident depends on your setup, and the Canada Revenue Agency has specific rules for digital economy businesses and for goods held in Canadian fulfilment warehouses. Confirm that with a tax adviser before launch.`,
        sources: [
          { href: 'https://www.cbsa-asfc.gc.ca/services/cusma-aceum/lvs-efv-eng.html', text: 'Canada Border Services Agency: CUSMA, what importers need to know about low value shipments' },
          { href: 'https://cbsa-asfc.gc.ca/publications/dm-md/d8/d8-2-16-eng.html', text: 'Canada Border Services Agency: Memorandum D8-2-16, Courier Imports Remission' },
          { href: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/digital-economy.html', text: 'Canada Revenue Agency: GST/HST for digital economy businesses, overview' }
        ]
      },
      {
        id: 'calendar-and-process',
        h2: 'The Canadian calendar and how an engagement runs',
        content: `The Canadian retail year is close to the American one, with three differences worth planning for. Canada Day is 1 July. Thanksgiving is the second Monday of October, which is 11 October in 2027, more than six weeks before the American one. Boxing Day on 26 December is a major sale day. Black Friday falls on 26 November 2027, so Q4 for a Canadian brand runs from early October to the end of December. Our BFCM planning for Canadian accounts includes a separate Boxing Day offer and creative.

Every engagement starts with a free Brand Growth Audit with Gaurav over video. Then four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90, and Scale from day 90. Pricing is quoted after the audit. We work with brands spending at least $10K to $20K a month on ads, or the CAD equivalent.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide, not Canada-specific', href: '/meta-ads-agency' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend, full year', note: 'Agency-wide result, not a Canadian client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Canada?',
        answer: 'No. Our only office is in New York, at 27 W 24th Street, Suite 702. We have no office, team or in-person meetings in Canada. We work with Canadian brands remotely over video and shared reports. Toronto shares Eastern time with New York, and Vancouver is two to three hours behind, so live calls fit inside a normal working day.'
      },
      {
        question: 'Have you published a result for a Canadian brand?',
        answer: 'No. We have no published result from Canada yet, and we will not imply one. Our proof is agency-wide: $50M+ in Meta ad spend managed, $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year, and $146,184 in 27 days at 3.64x ROAS for a skincare brand. The audit shows whether we fit.'
      },
      {
        question: 'Which sales tax rate applies to an online order in Canada?',
        answer: 'It depends on where the order is delivered. Checked on 7 December 2026, the combined rate is 5 percent in Alberta, 13 percent in Ontario, 12 percent in British Columbia, 14 percent in Nova Scotia and 14.975 percent in Quebec. Prices are normally shown before tax. This is general information, not tax advice, so confirm your own obligations with an accountant.'
      },
      {
        question: 'Does CASL apply to our Klaviyo emails and SMS?',
        answer: 'If you send commercial email or text messages to people in Canada, plan for it. The CRTC lists three requirements: consent from the recipient, clear identification of the sender, and a working unsubscribe mechanism. We build sign-up forms and flows around those points and keep consent records. This is general information, not legal advice, so have a lawyer review your setup.'
      },
      {
        question: 'Do you write French ads for Quebec?',
        answer: 'No. We work in English. If Quebec matters to your sales, French ads, a French store and French emails need a native writer or reviewer on your side. We plan the angles, build separate French and English campaigns, and read the results, so each language is judged on its own numbers and not blended into one average.'
      }
    ],
    related: ['/locations', '/locations/toronto', '/locations/vancouver', '/locations/new-york', '/meta-ads-agency', '/klaviyo-email-sms-agency', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit for your Canadian store',
      text: 'Meet Gaurav on a video call. We review your ad account, creative, store and pre-tax unit economics in CAD, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands selling in Canada'
  },
  {
    path: '/locations/vancouver',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency vancouver',
    location: { city: 'Vancouver', region: 'British Columbia', country: 'CA' },
    published: '2026-12-07',
    updated: '2026-12-07',
    titleTag: 'Ecommerce Marketing Agency Vancouver | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Vancouver DTC brands can work with remotely from New York: live calls on Pacific time, B.C. PST and GST, and B.C. holidays.',
    h1: 'Ecommerce Marketing Agency Vancouver: Paid Growth on Pacific Time',
    eyebrow: 'Vancouver and British Columbia',
    quickAnswer: {
      question: 'How does a New York agency work with a Vancouver ecommerce brand?',
      answer: 'Remotely, with most of the working day shared. Since British Columbia stopped changing its clocks in 2026, Vancouver is two hours behind New York in winter and three in summer. Brand Scaling runs paid ads, creative and retention from New York, set up for the 7 percent B.C. PST, the 5 percent GST and B.C. holidays.'
    },
    intro: `If you are searching for an ecommerce marketing agency Vancouver founders can work with in real time, here is the plain version. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York. We have no office, team or meetings in Vancouver or anywhere in British Columbia. We work remotely, and we have no published result from a Canadian client yet, so the proof on this page is agency-wide.

This page covers only what is specific to Vancouver and B.C.: the clock, the provincial tax, the provincial holidays and the provincial privacy law. The national rules, including CASL, cross-border shipping and Quebec French, are on our Canada page. Tax and privacy points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'pacific-time-overlap',
        h2: 'Pacific time after the 2026 change: two hours in winter, three in summer',
        content: `British Columbia moved its clocks forward for the last time on 8 March 2026 and now stays on year-round Pacific time, seven hours behind UTC. The province did not turn clocks back on 1 November 2026. New York still changes twice a year, so the gap is no longer fixed. Checked on 7 December 2026, Vancouver is two hours behind New York. From 14 March 2027, when New York moves to daylight time, the gap is three hours until November.

Either way, most of your day overlaps with ours. A 9am Vancouver call is 11am in New York in winter and noon in summer. The part to plan for is your late afternoon, when New York has finished. We schedule creative approvals and budget decisions before 2pm Pacific so nothing waits overnight. A few communities in eastern B.C. keep mountain time, but Vancouver does not.`,
        table: {
          headers: ['Period', 'Vancouver vs New York', '9am in Vancouver is', '6pm in New York is'],
          rows: [
            ['Now until 14 March 2027', '2 hours behind', '11am in New York', '4pm in Vancouver'],
            ['14 March to 7 November 2027', '3 hours behind', '12 noon in New York', '3pm in Vancouver']
          ]
        },
        sources: [
          { href: 'https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time', text: "Government of British Columbia: B.C.'s new time zone (Pacific time)" },
          { href: 'https://news.gov.bc.ca/releases/2026AG0013-000209', text: 'BC Gov News: B.C. adopts permanent daylight time' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight saving time rules in the United States' }
        ]
      },
      {
        id: 'bc-pst-gst',
        h2: 'B.C. charges two taxes, not one',
        content: `Ontario has a single 13 percent HST. British Columbia does not. An order delivered in B.C. carries the 5 percent federal GST plus a separate 7 percent provincial sales tax, 12 percent in total on most goods, checked on 7 December 2026. They are two taxes with two sets of rules, and what one taxes the other may not.

That difference matters for some categories. The B.C. government lists children-sized clothing, bicycles, books and food for human consumption among the items exempt from PST. The exemption is provincial, so GST is a separate question. If you sell kidswear or bikes, your B.C. customer may pay less tax at checkout than the same customer in another province, and that can be worth saying in the ad.

Sellers outside B.C. are not automatically out of scope. The province says a business located outside B.C. may still need to register to collect PST, and the tests are in its Bulletin PST 001. If your store is not based in B.C. but you advertise to B.C. buyers, read that bulletin with your accountant before scaling. We build break-even targets on revenue before both taxes.`,
        list: [
          'Break-even ROAS for B.C. orders built on revenue before GST and PST',
          'Tax settings checked so PST exempt products are not overcharged at checkout',
          'Bundle prices tested with the 12 percent total in mind',
          'B.C. results read separately when the province is a large share of sales'
        ],
        sources: [
          { href: 'https://www2.gov.bc.ca/gov/content/taxes/sales-taxes/pst', text: 'Government of British Columbia: B.C. provincial sales tax (PST)' },
          { href: 'https://www2.gov.bc.ca/gov/content/taxes/sales-taxes/pst/exemptions', text: 'Government of British Columbia: PST exemptions' },
          { href: 'https://www2.gov.bc.ca/gov/content/taxes/sales-taxes/pst/register', text: 'Government of British Columbia: Register to collect PST' },
          { href: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html', text: 'Canada Revenue Agency: Charge and collect the GST/HST, which rate to charge' }
        ]
      },
      {
        id: 'bc-holidays',
        h2: 'B.C. statutory holidays and what they mean for launches',
        content: `British Columbia has 11 statutory holidays under its employment standards rules. Two things stand out for campaign planning. B.C. Day, the first Monday of August, creates a summer long weekend. And Boxing Day is not a statutory holiday in B.C., and neither is Easter Monday, according to the provincial government. Boxing Day is still a major sale day for shoppers, so your team is likely to be working on 26 December while the offer is live.

We plan launches around your team's days off, because approvals stall on a long weekend. Key 2027 dates are below.`,
        table: {
          headers: ['B.C. statutory holiday', '2027 date', 'Planning note'],
          rows: [
            ['Family Day', 'Monday 15 February', 'Approvals needed by the Friday before'],
            ['Victoria Day', 'Monday 24 May', 'Long weekend, creative scheduled ahead'],
            ['Canada Day', 'Thursday 1 July', 'Offer and creative agreed in June'],
            ['B.C. Day', 'Monday 2 August', 'Summer long weekend'],
            ['National Day for Truth and Reconciliation', 'Thursday 30 September', 'Statutory in B.C., not a day for promotions'],
            ['Thanksgiving', 'Monday 11 October', 'Start of the Q4 run'],
            ['Remembrance Day', 'Thursday 11 November', 'Statutory in B.C., two weeks before Black Friday']
          ]
        },
        sources: [
          { href: 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays', text: 'Government of British Columbia: Statutory holidays in B.C.' }
        ]
      },
      {
        id: 'bc-pipa',
        h2: 'B.C. has its own privacy law',
        content: `A Toronto brand deals with the federal privacy law, PIPEDA. A Vancouver brand has one more layer. British Columbia's Personal Information Protection Act, known as PIPA, has been deemed substantially similar to PIPEDA, and it applies to how organizations collect, use and disclose personal information inside the province. The federal law still covers information that crosses provincial or national borders, which is most ecommerce data. The Office of the Privacy Commissioner of Canada notes that which law applies has to be decided case by case.

For the ad account, the practical work is the same: a clear privacy notice, a consent tool that works, and server-side events sent through the Conversions API so Meta receives reliable purchase data. Email and SMS consent falls under the national anti-spam law, which we cover on the Canada page.`,
        sources: [
          { href: 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/r_o_p/prov-pipeda/', text: 'Office of the Privacy Commissioner of Canada: Provincial laws that may apply instead of PIPEDA' }
        ]
      },
      {
        id: 'west-coast-delivery',
        h2: 'Delivery promises from the west coast',
        content: `Vancouver sits on the Pacific coast, a long way from the Ontario and Quebec buyers who make up much of the Canadian market. If you ship from Vancouver, your delivery promise to Toronto or Montreal is not the same as your promise in the Lower Mainland. If you ship into B.C. from a warehouse in the east or in the US, the reverse applies.

We do not guess at transit times. In the Foundation phase we ask for your real delivery data by region, then write the delivery promise in ads and on product pages to match it. Where B.C. buyers get faster delivery, we test local creative that says so. Duties and thresholds for US stock are on the Canada page.`
      },
      {
        id: 'vancouver-engagement',
        h2: 'How a Vancouver engagement runs',
        content: `It starts with a free Brand Growth Audit with Gaurav over video, booked in your morning. Then four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90, and Scale from day 90. A weekly live call sits in your morning, and a written report covers spend, revenue, MER and what we changed.

Pricing is quoted after the audit. We work with brands spending at least $10K to $20K a month on ads, or the CAD equivalent.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide, not Vancouver-specific', href: '/meta-ads-agency' },
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS, skincare', note: 'Agency-wide result, not a Canadian client', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Vancouver?',
        answer: 'No. Our only office is in New York, at 27 W 24th Street, Suite 702. We have no office, team or in-person meetings in Vancouver or elsewhere in British Columbia. We work with Vancouver brands remotely, with live video calls in the Pacific morning, when both teams are at their desks, and written reports in between.'
      },
      {
        question: 'What is the time difference between Vancouver and New York now?',
        answer: 'Checked on 7 December 2026, Vancouver is two hours behind New York. British Columbia stopped changing its clocks after 8 March 2026 and stays seven hours behind UTC all year. New York still moves to daylight time, on 14 March in 2027, and from then until November the gap is three hours.'
      },
      {
        question: 'How is sales tax in B.C. different from Ontario?',
        answer: 'Ontario charges one 13 percent HST. British Columbia charges the 5 percent GST plus a separate 7 percent PST, 12 percent in total on most goods, checked on 7 December 2026. B.C. also exempts some items from PST, such as children-sized clothing and bicycles. This is general information, not tax advice, so confirm your products with an accountant.'
      },
      {
        question: 'Is Boxing Day a statutory holiday in British Columbia?',
        answer: 'No. The B.C. government states that Boxing Day, Easter Sunday and Easter Monday are not statutory holidays in the province. Shoppers still treat 26 December as a sale day, so we plan the Boxing Day offer and creative in advance and keep budgets live, and your team can decide who covers the day.'
      },
      {
        question: 'Have you worked with Vancouver or B.C. brands before?',
        answer: 'We have no published result from a Canadian client yet, so we will not claim one for Vancouver or B.C. Our proof is agency-wide: $50M+ in Meta ad spend managed, $146,184 in 27 days at 3.64x ROAS for a skincare brand, and 30 to 50+ new ad creatives a month. The free audit shows whether we are a fit.'
      }
    ],
    related: ['/locations/canada', '/locations/toronto', '/locations', '/locations/new-york', '/meta-ads-agency', '/creative-strategy-agency', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit in your Pacific morning',
      text: 'Meet Gaurav on a video call before lunch your time. We review your ad account, creative, store and margins before GST and PST, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Vancouver and British Columbia'
  },
  {
    path: '/locations/germany',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency germany',
    location: { region: 'Germany', country: 'DE' },
    published: '2026-12-07',
    updated: '2026-12-07',
    titleTag: 'Ecommerce Marketing Agency Germany | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Germany DTC brands can work with in English, remotely from New York: Meta and Shopify growth built for 19% VAT and consent.',
    h1: 'Ecommerce Marketing Agency Germany: Paid Growth, Run in English from New York',
    eyebrow: 'Germany',
    quickAnswer: {
      question: 'Can a New York agency run ecommerce marketing for a brand in Germany?',
      answer: 'Yes, in English. Brand Scaling works with brands in Germany remotely from its one office in New York. We run Meta, TikTok and Google ads, Shopify CRO and retention, set up for EUR prices that include 19 percent VAT, cookie consent rules and 14-day returns. German copy needs a native writer on your side.'
    },
    intro: `If you are looking for an ecommerce marketing agency Germany based teams can work with in English, here is what we are and what we are not. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings in Germany. The work is remote, from New York.

We work in English only. Strategy, media buying, creative direction and reporting are in English. We do not write German ad copy, and German-language ads, pages and emails need a native writer or reviewer on your side. We also have no published result from a German client yet, so the numbers on this page are agency-wide. Tax and privacy points below are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'vat-inclusive-pricing',
        h2: 'EUR prices include VAT, and the margin maths changes',
        content: `The standard German VAT rate is 19 percent and the reduced rate is 7 percent, which covers items such as food and books. These rates were checked on 7 December 2026. Under the Price Indication Ordinance, the price shown to a consumer must be the total price including VAT, and that applies to advertising that quotes a price too.

So a €119 product is not €119 of revenue. At the standard rate, €19 is VAT and the business keeps €100 before product cost, shipping, returns and ad spend. We build break-even ROAS on the ex-VAT figure, because the purchase value sent to Meta usually includes VAT. An account that looks profitable at a 2.5x platform ROAS can be losing money once VAT comes out.`,
        list: [
          'Ads and product pages priced in EUR with VAT included',
          'Break-even ROAS calculated on revenue after VAT, not the platform figure',
          'Reduced-rate products given their own targets',
          'Return rates built into the unit economics before budgets go up'
        ],
        sources: [
          { href: 'https://verwaltung.bund.de/leistungsverzeichnis/EN/leistung/99102168002000/herausgeber/HE-8959210/region/06', text: 'German federal administration portal: VAT, general information and rates' },
          { href: 'https://www.gesetze-im-internet.de/pangv_2022/__3.html', text: 'Price Indication Ordinance (PAngV), section 3, total price' },
          { href: 'https://www.ihk.de/berlin/pangv', text: 'IHK Berlin: Price indications to consumers' }
        ]
      },
      {
        id: 'consent-and-email',
        h2: 'GDPR, the TDDDG and email consent',
        content: `Two layers govern tracking. The GDPR covers the processing of personal data. A German law, the TDDDG, known as the TTDSG until it was renamed in May 2024, covers access to the device. Under section 25, storing information on a visitor's device, or reading it, generally needs consent unless it is strictly necessary for the service the visitor asked for. Advertising pixels do not meet that exception. Visitors who decline are not seen by the browser pixel.

That is why the Foundation phase for a German account sets up the consent tool and the Conversions API together, with consent choices respected. We then judge the account on blended Shopify numbers such as MER, so a drop in reported conversions is not mistaken for a drop in sales.

Email is stricter than many American brands expect. Under section 7 of the Act Against Unfair Competition, advertising by email generally needs the recipient's prior express consent, with a narrow exception for existing customers. German chambers of commerce recommend double opt-in as proof. We build Klaviyo flows on that basis.`,
        sources: [
          { href: 'https://www.gesetze-im-internet.de/ttdsg/__25.html', text: 'TDDDG, section 25, protection of privacy in terminal equipment' },
          { href: 'https://www.ihk.de/hannover/hauptnavigation/recht/e-business-recht/newsletter-rechtliche-voraussetzungen-5205352', text: 'IHK Hannover: Newsletters, legal requirements' },
          { href: 'https://www.frankfurt-main.ihk.de/recht/uebersicht-alle-rechtsthemen/wettbewerbsrecht/unlauterer-wettbewerb/unzumutbare-belaestigung/e-mail-werbung-5196268', text: 'IHK Frankfurt am Main: Email advertising' }
        ]
      },
      {
        id: 'returns-and-packaging',
        h2: 'Fourteen-day returns and the packaging register',
        content: `Consumers who buy online have a statutory right to withdraw from the purchase within 14 days. If the store does not inform them properly, that right can run for up to 12 months and 14 days. For an ad account this is a unit economics point. Returns come out of revenue after the platform has already counted the purchase, so we ask for your real return rate by product and build it into the targets before scaling.

Packaging is the rule foreign brands most often miss. Online retailers abroad that ship to German households must register in the LUCID Packaging Register, and that registration cannot be delegated. Since 12 August 2026, companies with no branch in Germany that sell packaged goods directly to German consumers must also appoint an authorised representative. This is a compliance task for you and your advisers, but we raise it in the audit because marketplaces must block unregistered sellers.`,
        sources: [
          { href: 'https://www.justiz.nrw/BS/Verbraucherschutz/widerruf', text: 'Justice portal of North Rhine-Westphalia: Consumer withdrawal rights' },
          { href: 'https://www.verpackungsregister.org/en/i-am-a-mail-order-company-or-online-retailer', text: 'Central Agency Packaging Register (ZSVR): Mail order companies and online retailers' },
          { href: 'https://www.verpackungsregister.org/en/ppwr/authorised-representative', text: 'Central Agency Packaging Register (ZSVR): Appointing an authorised representative' }
        ]
      },
      {
        id: 'us-brands-entering-germany',
        h2: 'Selling into Germany from the US',
        content: `For a US brand, the old assumption that small parcels enter the EU free of duty no longer holds. The customs duty exemption for consignments worth up to €150 ended on 30 June 2026. Since 1 July 2026 the EU applies a temporary customs duty of €3 per item on low-value ecommerce consignments, and the European Commission says it will run until 1 July 2028. Import VAT is due as well. How the charge applies to your products is a question for a customs adviser.

What we handle is the commercial side. Prices are in EUR with VAT included. Taxes and duty are collected at checkout so the customer pays nothing at the door. The delivery promise in the ad matches the real transit time. And German buyers get their own campaigns, because the break-even point is not the same as in your US store.`,
        sources: [
          { href: 'https://commission.europa.eu/news-and-media/news/ensuring-fairness-and-safety-eur3-customs-duty-low-value-parcels-2026-06-29_en', text: 'European Commission: Ensuring fairness and safety, €3 customs duty on low-value parcels' },
          { href: 'https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en', text: 'European Commission, Taxation and Customs Union: Guidance on the temporary flat fee for low-value imports' }
        ]
      },
      {
        id: 'calendar-and-hours',
        h2: 'The German calendar and the time difference',
        content: `Germany is normally six hours ahead of New York, so our morning is your afternoon. The day-by-day working pattern is on our Berlin page.

Public holidays are mostly set by the 16 states. Only the Day of German Unity on 3 October is set by federal law, and nine holidays are observed in every state. Both 25 and 26 December are public holidays. Black Friday falls on 26 November in 2027, and our BFCM planning for a German account starts in October, as it does for US accounts.`,
        table: {
          headers: ['Date in 2027', 'Day', 'Why it matters'],
          rows: [
            ['26 and 29 March', 'Good Friday and Easter Monday', 'Public holidays in every state'],
            ['6 May', 'Ascension Day', 'Public holiday in every state, a Thursday'],
            ['3 October', 'Day of German Unity', 'The one holiday set by federal law'],
            ['26 November', 'Black Friday', 'Start of the BFCM peak'],
            ['25 and 26 December', 'Christmas', 'Two public holidays']
          ]
        },
        sources: [
          { href: 'https://www.trade.gov/german-holidays', text: 'US International Trade Administration: German holidays' },
          { href: 'https://www.officeholidays.com/countries/germany/2027', text: 'Office Holidays: Public holidays in Germany in 2027' }
        ]
      },
      {
        id: 'how-we-work-germany',
        h2: 'How a German engagement runs, and who writes the German',
        content: `Every engagement starts with a free Brand Growth Audit with Gaurav over video, in English. Then four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90, and Scale from day 90.

The split of work is simple. We own strategy, account structure, media buying, creative concepts, testing and reporting. Your native German writer or reviewer owns the final wording of ads, landing pages and emails. Pricing is quoted after the audit. We work with brands spending at least $10K to $20K a month on ads, or the EUR equivalent.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide, not Germany-specific', href: '/meta-ads-agency' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend, full year', note: 'Agency-wide result, not a German client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Germany?',
        answer: 'No. Our only office is in New York, at 27 W 24th Street, Suite 702. We have no office, team or in-person meetings in Germany. We work with brands in Germany remotely, in English, with live video calls in the German afternoon when New York starts its day, and written reports in between.'
      },
      {
        question: 'Do you write ad copy in German?',
        answer: 'No. We work in English only and do not claim German copy capability. We plan the angles, hooks and testing structure in English. The final German wording of ads, landing pages and emails needs a native writer or reviewer on your side. Machine translation alone is not a plan we would recommend for paid traffic.'
      },
      {
        question: 'Have you published a result for a German brand?',
        answer: 'No. We have no published result from Germany yet. Our one published European result is a UK skincare brand. For Germany we point to agency-wide proof: $50M+ in Meta ad spend managed, $2.3M in sales at 11.6x ROAS on $200K of Meta spend, and $146,184 in 27 days at 3.64x ROAS for a skincare brand.'
      },
      {
        question: 'Do prices in ads for German shoppers need to include VAT?',
        answer: 'Yes, for consumers. The Price Indication Ordinance requires the total price including VAT, and that covers advertising that quotes a price. The standard rate is 19 percent, checked on 7 December 2026. We set break-even ROAS on revenue after VAT. This is general information, not legal or tax advice.'
      },
      {
        question: 'How does cookie consent in Germany affect Meta ads?',
        answer: 'Under section 25 of the TDDDG, advertising pixels generally need consent before they fire. Visitors who decline are invisible to the browser pixel, so Meta reports fewer purchases than Shopify records. We set up the consent tool with the Conversions API, respect consent choices, and judge the account on blended revenue and MER, not on platform ROAS alone.'
      }
    ],
    related: ['/locations', '/locations/berlin', '/locations/united-kingdom', '/locations/london', '/meta-ads-agency', '/glossary/conversions-api', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit, in English',
      text: 'Meet Gaurav on a video call in your afternoon. We review your ad account, creative, store and margins after VAT and returns, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing in English for brands selling in Germany'
  },
  {
    path: '/locations/berlin',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency berlin',
    location: { city: 'Berlin', region: 'Berlin', country: 'DE' },
    published: '2026-12-07',
    updated: '2026-12-07',
    titleTag: 'Ecommerce Marketing Agency Berlin | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Berlin DTC teams can work with in English, remotely from New York: afternoon calls, Berlin holidays and one clear split of work.',
    h1: 'Ecommerce Marketing Agency Berlin: English-Language Paid Growth from New York',
    eyebrow: 'Berlin',
    quickAnswer: {
      question: 'How does a New York agency work with a Berlin ecommerce brand?',
      answer: 'Remotely and in English. Berlin is normally six hours ahead of New York, so live calls sit between 3pm and 6pm Berlin time and a written report is ready each morning. Brand Scaling plans around Berlin public holidays, including 8 March. We have no Berlin office, and German copy needs a native writer on your side.'
    },
    intro: `If you are searching for an ecommerce marketing agency Berlin teams can work with in English, here is the plain version. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York. We have no office, team or meetings in Berlin or anywhere in Germany. We work remotely, in English, and we have no published result from a German client yet, so the proof on this page is agency-wide.

This page covers what is specific to Berlin: the working day we share, the city's own public holidays, its data protection authority and its local business tax. The national rules on VAT, cookie consent, returns and packaging are on our Germany page. Tax and privacy points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'berlin-working-day',
        h2: 'The Berlin afternoon is the New York morning',
        content: `Berlin is normally six hours ahead of New York. A 9am New York start is 3pm in Berlin, so the live window is your late afternoon. That window is short, and we plan around it. Calls and decisions go into the Berlin afternoon. Everything else is written.

The pattern works like this. Our team works on the account through your evening. A written report covers spend, revenue, MER, winning and losing creatives, and what we changed, and it is waiting when you start your day. Questions you send in your morning are answered when New York opens.

Twice a year the gap is five hours for a short time. The US changes its clocks on the second Sunday of March and the first Sunday of November. The EU changes on the last Sunday of March and the last Sunday of October. In 2027 that means 14 to 28 March and 31 October to 7 November. We move recurring calls in those weeks so they do not shift on you.`,
        table: {
          headers: ['New York time', 'Berlin time (normal gap)', 'What happens'],
          rows: [
            ['9am', '3pm', 'New York opens, morning questions answered'],
            ['10am to 12 noon', '4pm to 6pm', 'Weekly call, creative reviews, budget decisions'],
            ['12 noon to 6pm', '6pm to midnight', 'Launches, changes and analysis while Berlin is offline'],
            ['After 6pm', 'Overnight', 'Report sent, ready for the Berlin morning']
          ]
        },
        sources: [
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight saving time rules in the United States' },
          { href: 'https://time.is/DST_2027', text: 'Time.is: Daylight saving time changes in 2027' }
        ]
      },
      {
        id: 'berlin-public-holidays',
        h2: "Berlin's holiday calendar is not Munich's",
        content: `German public holidays are set by each state, and Berlin has ten, among the fewest of any state. One of them is distinctive. International Women's Day on 8 March has been a public holiday in Berlin since 2019. It is a normal working day in most of Germany, so on 8 March your Berlin team is off while your customers in most other states are not, and your ads keep running.

In 2027, 8 March is a Monday, which makes a long weekend. We collect approvals by the Thursday before any Berlin holiday so launches do not stall. Berlin also does not observe several holidays that other states have, such as Reformation Day on 31 October, so do not assume a calendar built for another state fits your team.`,
        table: {
          headers: ['Berlin public holiday', '2027 date', 'Note'],
          rows: [
            ["New Year's Day", 'Friday 1 January', 'Nationwide'],
            ["International Women's Day", 'Monday 8 March', 'Berlin, not most other states'],
            ['Good Friday', 'Friday 26 March', 'Nationwide'],
            ['Easter Monday', 'Monday 29 March', 'Nationwide'],
            ['Labour Day', 'Saturday 1 May', 'Nationwide'],
            ['Ascension Day', 'Thursday 6 May', 'Nationwide'],
            ['Whit Monday', 'Monday 17 May', 'Nationwide'],
            ['Day of German Unity', 'Sunday 3 October', 'Nationwide'],
            ['Christmas Day and 26 December', 'Saturday and Sunday', 'Nationwide']
          ]
        },
        sources: [
          { href: 'https://www.berlin.de/sen/inneres/buerger-und-staat/verfassungs-und-verwaltungsrecht/artikel.1435639.php', text: 'Berlin Senate Department for the Interior: Sunday and public holiday law' },
          { href: 'https://www.berlin.de/kultur-und-tickets/tipps/frauentag/', text: "Berlin.de: International Women's Day, a public holiday in Berlin since 2019" },
          { href: 'https://www.feiertage-deutschland.de/bundesland/berlin/', text: 'Feiertage Deutschland: Public holidays in Berlin' }
        ]
      },
      {
        id: 'berlin-data-protection',
        h2: 'Your data protection authority is in Berlin',
        content: `Data protection in Germany is supervised state by state. Private companies with their seat in Berlin fall under the Berlin Commissioner for Data Protection and Freedom of Information. A brand registered in another state answers to a different authority, even though the underlying law is the same.

We are not your privacy counsel, and we do not give legal advice. What we do is build tracking that a careful reviewer can sign off: a consent tool that blocks advertising tags until the visitor agrees, server-side events that respect that choice, and a written record of what fires and when. If your data protection officer wants changes, we make them before spend goes up. The consent rules themselves are explained on the Germany page.`,
        sources: [
          { href: 'https://www.berlin.de/sen/inneres/buerger-und-staat/datenschutz-und-informationsfreiheit/datenschutz/artikel.30301.php', text: 'Berlin Senate Department for the Interior: Data protection supervision in Berlin' },
          { href: 'https://www.datenschutz-berlin.de/', text: 'Berlin Commissioner for Data Protection and Freedom of Information' }
        ]
      },
      {
        id: 'berlin-local-tax',
        h2: 'VAT is national, trade tax is local',
        content: `VAT does not change with your address. A Berlin store charges the same rates as a store anywhere else in Germany, and the pricing rules are on the Germany page.

The tax that does vary by location is trade tax, which each municipality sets through its own multiplier. Berlin's multiplier is 410 percent, and it has been unchanged since 1999, checked on 7 December 2026. The Berlin chamber of commerce reported in November 2026 that an increase to 470 percent was under discussion, with no decision confirmed at the time of writing. Trade tax is charged on profit, not on sales, so it does not alter your break-even ROAS. It does affect what is left after a profitable month, which is a conversation for your tax adviser.`,
        sources: [
          { href: 'https://www.berlin.de/sen/finanzen/steuern/informationen-fuer-steuerzahler-/faq-steuern/artikel.9362.php', text: 'Berlin Senate Department for Finance: Trade tax FAQ' },
          { href: 'https://www.ihk.de/berlin/politische-positionen-und-statistiken-channel/recht-und-steuerpolitik/gewerbesteuer-rechner-berlin-7238958', text: 'IHK Berlin: Trade tax in Berlin' },
          { href: 'https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/hebesaetze-187116', text: 'DIHK: Municipal trade tax multipliers' }
        ]
      },
      {
        id: 'english-and-german',
        h2: 'English with us, German with your writer',
        content: `We work with your team in English. That covers calls, briefs, reports and creative direction. We do not write German ad copy.

For a Berlin brand that sells to German shoppers, the split is this. We set the angles, hooks, formats and test plan. Your native German writer or reviewer turns the brief into final wording and signs it off. We launch, read the results and report back in English. If you also sell in English to other markets, we write that copy ourselves.`,
        list: [
          'Brand Scaling: strategy, account structure, media buying, creative concepts, testing and reporting, in English',
          'Your side: final German wording for ads, landing pages, emails and SMS',
          'Both: a weekly call in the Berlin afternoon and a shared testing log'
        ]
      },
      {
        id: 'berlin-engagement',
        h2: 'How a Berlin engagement runs',
        content: `It starts with a free Brand Growth Audit with Gaurav over video, booked in your afternoon. Then four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90, and Scale from day 90.

Pricing is quoted after the audit. We work with brands spending at least $10K to $20K a month on ads, or the EUR equivalent.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide, not Berlin-specific', href: '/meta-ads-agency' },
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS, skincare', note: 'Agency-wide result, not a German client', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Berlin?',
        answer: 'No. Our only office is in New York, at 27 W 24th Street, Suite 702. We have no office, team or in-person meetings in Berlin or elsewhere in Germany. We work with Berlin brands remotely and in English, with live video calls in the Berlin afternoon and a written report ready each morning.'
      },
      {
        question: 'What hours can we reach you from Berlin?',
        answer: 'Live, between about 3pm and 6pm Berlin time, which is the New York morning. Outside that window we work in writing: a report is ready when your day starts, and questions sent in your morning are answered when New York opens. For a few weeks around the March and autumn clock changes the gap is five hours, not six.'
      },
      {
        question: "Is International Women's Day a working day for a Berlin team?",
        answer: 'No. 8 March has been a public holiday in Berlin since 2019, and in 2027 it falls on a Monday. It is a normal working day in most other German states, so your ads keep running to customers who are at work. We collect approvals by the Thursday before, so nothing waits on a closed office.'
      },
      {
        question: 'Have you worked with Berlin brands before?',
        answer: 'We have no published result from a German client yet, so we will not claim one for Berlin. Our proof is agency-wide: $50M+ in Meta ad spend managed, $146,184 in 27 days at 3.64x ROAS for a skincare brand, and 30 to 50+ new ad creatives a month. The free audit shows whether we are a fit.'
      },
      {
        question: 'Can you run German-language campaigns for a Berlin brand?',
        answer: 'We can run them, but we do not write them. We work in English and plan the angles, structure and tests. The German wording needs a native writer or reviewer on your side, who signs off every ad, page and email before launch. We then manage the campaigns and report the results in English.'
      }
    ],
    related: ['/locations/germany', '/locations', '/locations/london', '/locations/new-york', '/meta-ads-agency', '/creative-strategy-agency', '/glossary/mer'],
    cta: {
      heading: 'Book a free Brand Growth Audit in your Berlin afternoon',
      text: 'Meet Gaurav on a video call, in English, between 3pm and 6pm your time. We review your ad account, creative, store and margins, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing in English for brands in Berlin'
  }
];
