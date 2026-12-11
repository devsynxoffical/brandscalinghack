// Location pages, global batch 6: Seattle, Boston, Atlanta (US city pages). Data only.
// Brand Scaling's only office is New York. These cities are served remotely from New York.
// There are no state pages for Washington, Massachusetts or Georgia, so each page also carries the key state rules.
// Local facts (sales tax rates, nexus thresholds, privacy laws, tax holidays, time offsets) were checked on 11 December 2026; sources sit in each section.
export default [
  {
    path: '/locations/seattle',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency seattle',
    secondaryKeywords: ['shopify agency seattle', 'meta ads agency seattle'],
    location: { city: 'Seattle', region: 'Washington', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Seattle | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency for Seattle DTC brands, run remotely from New York: Meta and TikTok ads, creative and Shopify CRO. Book a free audit.',
    h1: 'Ecommerce Marketing Agency Seattle Brands Can Work With Remotely',
    eyebrow: 'Seattle',
    quickAnswer: {
      question: 'Is there an ecommerce marketing agency for Seattle DTC brands?',
      answer: 'Brand Scaling works with Seattle DTC brands remotely from New York. We have no Seattle office. Seattle is three hours behind New York, so calls run from 9am to 3pm Pacific. We run Meta and TikTok ads, produce the creative and improve the Shopify store for brands spending at least $10K to $20K a month on ads.'
    },
    intro: `Brand Scaling is an ecommerce marketing agency that works with Seattle DTC brands from New York. We want to be plain about presence: our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or in-person meetings in Seattle or anywhere in Washington. All work is remote.

This page covers what is specific to Seattle and Washington State: the three-hour gap to New York, the sales tax rate inside the city, the state's rule for out-of-state sellers, and a health data law that changes how some brands can run ads. Washington has no page of its own on this site, so the state rules are here. The tax and privacy points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'seattle-time-zone',
        h2: 'Pacific time: how the working day lines up with New York',
        content: `Seattle is on Pacific time and New York is on Eastern time. Both follow the same US daylight saving dates, so Seattle is three hours behind New York all year. That is the largest gap we work with inside the continental US, and it shapes the week more than anything else on this page.

Our New York day runs 9am to 6pm Eastern. That leaves six shared hours. We book the weekly call in the Seattle morning, and anything sent from Seattle after 3pm Pacific is picked up the next morning in New York, before the Seattle day starts.`,
        table: {
          headers: ['Seattle (Pacific)', 'New York (Eastern)', 'What happens'],
          rows: [
            ['6am', '9am', 'Our day starts: account checks and budget changes'],
            ['9am to 12 noon', '12 noon to 3pm', 'Best window for weekly calls'],
            ['12 noon to 3pm', '3pm to 6pm', 'Creative approvals and same-day replies'],
            ['After 3pm', 'After 6pm', 'Requests are handled the next New York morning']
          ]
        },
        sources: [
          { href: 'https://www.time.gov/', text: 'NIST time.gov: official US time by zone' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight saving time rules in the United States' }
        ]
      },
      {
        id: 'seattle-sales-tax',
        h2: 'Sales tax in Seattle: 10.55% combined',
        content: `Washington's Department of Revenue lists Seattle under location code 1726. For the quarter running 1 October to 31 December 2026, the combined retail sales tax rate is 10.55%, checked on 11 December 2026. The Department's 2025 third-quarter flyer showed 10.35% for Seattle, so the rate rose with a local increase that took effect on 1 January 2026.

Local rates in Washington differ by location and can change each quarter, so a Shopify store should take rates from a tax app or the Department's own rate lookup, not from a fixed number on a page like this one. A double-digit tax line at checkout is worth testing for: show the tax early in the cart so the total at the last step is not a surprise.`,
        table: {
          headers: ['Part of the rate', 'Rate'],
          rows: [
            ['Washington State', '6.5%'],
            ['Local (Seattle, code 1726)', '4.05%'],
            ['Combined in Seattle', '10.55%']
          ]
        },
        sources: [
          { href: 'https://dor.wa.gov/sites/default/files/2026-08/Q426_LSU-flyer-by-county.pdf', text: 'Washington Department of Revenue: local sales and use tax rates, quarter 4 2026' },
          { href: 'https://dor.wa.gov/taxes-rates/sales-use-tax-rates/local-sales-use-tax/local-sales-use-tax-rate-table', text: 'Washington Department of Revenue: local sales and use tax rate table' }
        ]
      },
      {
        id: 'washington-remote-sellers',
        h2: 'Selling into Washington from another state',
        content: `This matters for two kinds of brand: a Seattle brand with a sister company elsewhere, and an out-of-state brand whose ads work well in Washington. Checked on 11 December 2026, the Department of Revenue says a business with no physical presence in the state must act once it has more than $100,000 in combined gross receipts sourced to Washington in the current or prior year.`,
        list: [
          'The same $100,000 test triggers two duties: registering for the business and occupation (B&O) tax and collecting retail sales tax.',
          'The test counts receipts, not a number of orders.',
          'Sales made through a marketplace count toward the $100,000, along with exempt sales.',
          'A seller that crosses the line mid-year starts collecting on the first day of the month that is at least 30 days later.',
          'A physical presence in Washington creates the duty regardless of the dollar figure.'
        ],
        sources: [
          { href: 'https://dor.wa.gov/taxes-rates/retail-sales-tax/marketplace-fairness-leveling-playing-field/remote-sellers', text: 'Washington Department of Revenue: remote sellers' },
          { href: 'https://dor.wa.gov/doing-business/business-types/out-state-businesses', text: 'Washington Department of Revenue: out-of-state businesses' }
        ]
      },
      {
        id: 'washington-health-data',
        h2: 'Privacy: the My Health My Data Act',
        content: `Washington has no comprehensive consumer privacy law of the kind California has. A November 2026 legal guide and the Attorney General's August 2026 data privacy report both describe the state as still without one. What it does have is the My Health My Data Act, chapter 19.373 of the Revised Code of Washington, and it is in force.

The Act covers any business that operates in Washington or targets Washington consumers and collects, shares or sells consumer health data. It is not limited to medical providers. Consent has to be a clear affirmative act for a stated purpose, and sharing needs its own separate consent. Selling the data needs a signed authorization. Most businesses had to comply from 31 March 2024 and small businesses from 30 June 2024. A violation counts as a violation of the state Consumer Protection Act, which the Attorney General and private parties can enforce.

For a supplement, wellness, fitness or skincare brand, this touches pixels, quiz funnels and audience lists. We raise it in the audit. Your lawyer decides how it applies to your store.`,
        sources: [
          { href: 'https://app.leg.wa.gov/RCW/default.aspx?cite=19.373&full=true', text: 'Washington State Legislature: chapter 19.373 RCW, My Health My Data Act' },
          { href: 'https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy', text: 'Washington Attorney General: protecting personal health data and privacy' },
          { href: 'https://practiceguides.chambers.com/practice-guides/data-protection-privacy-2026/usa-washington/trends-and-developments', text: 'Chambers Data Protection and Privacy 2026: Washington' }
        ]
      },
      {
        id: 'seattle-calendar',
        h2: 'No tax holiday to plan around',
        content: `Some states run a sales tax holiday weekend that brands build a promotion on. We found none for Washington in the 2026 state-by-state lists we checked on 11 December 2026. So the Seattle calendar is the national one: Black Friday and Cyber Monday, the December gift run, and the category peaks your own order data shows.

Because of the three-hour gap, a sale that starts at midnight Eastern starts at 9pm the evening before in Seattle. We set launch times and countdown timers in the time zone where most of your customers are, and we agree that before the creative is made.`,
        sources: [
          { href: 'https://taxadmin.org/?p=13228', text: 'Federation of Tax Administrators: 2026 state-by-state sales tax holiday data' }
        ]
      },
      {
        id: 'seattle-how-we-work',
        h2: 'What we run, and what we cannot claim',
        content: `We have no published result from a Seattle or Washington brand yet. The numbers on this page are agency-wide and each links to its source.

The work is the same four phases for every partner: Foundation in days 1 to 14 (tracking, offer and landing pages), Test in days 15 to 45, Optimize in days 45 to 90, and Scale from day 90. We work with brands spending at least $10K to $20K a month on ads. Pricing is quoted after a free Brand Growth Audit.`,
        list: [
          'Meta ads on Facebook and Instagram as the main acquisition channel',
          'TikTok ads for products that demo well on video',
          '30 to 50+ new ad creatives a month',
          'Shopify conversion work on product pages, cart and checkout'
        ]
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide, not Seattle-specific', href: '/meta-ads-agency' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend, full year', note: 'Agency-wide result, not a Washington client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      { question: 'Do you have an office in Seattle?', answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, staff or in-person meetings in Seattle or anywhere else in Washington State. Seattle brands work with us remotely over video calls, a shared reporting dashboard and a shared channel for creative approvals.' },
      { question: 'How does the three-hour time difference work in practice?', answer: 'Seattle is three hours behind New York all year. Our day runs 9am to 6pm Eastern, which is 6am to 3pm Pacific. Weekly calls are booked between 9am and 12 noon Pacific. Requests sent after 3pm Pacific are handled the next New York morning, usually before the Seattle working day begins.' },
      { question: 'What is the sales tax rate in Seattle?', answer: 'The Washington Department of Revenue lists a combined rate of 10.55% for Seattle for 1 October to 31 December 2026: 6.5% state plus 4.05% local. We checked this on 11 December 2026. Local rates can change each quarter, so your store should use a tax app or the official rate lookup. This is general information, not tax advice.' },
      { question: 'Does the My Health My Data Act affect our ads?', answer: 'It can. The Act applies to businesses that target Washington consumers and collect or share consumer health data, and it requires clear consent. Brands in health, wellness, supplements or fitness should have a lawyer review their pixels, quizzes and audience lists. We flag the areas to review in the audit, but we do not give legal advice.' },
      { question: 'Do you have case studies from Seattle brands?', answer: 'No. We have no published result from a Seattle or Washington brand yet, and we will not imply one. The results we show are agency-wide: $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year, and $146,184 in 27 days at 3.64x ROAS for a skincare brand.' }
    ],
    related: ['/locations', '/locations/san-francisco', '/locations/los-angeles', '/locations/san-diego', '/locations/california', '/meta-ads-agency', '/shopify-agency'],
    cta: {
      heading: 'Book a free Brand Growth Audit',
      text: 'Book a video audit with Gaurav in the Seattle morning, between 9am and 12 noon Pacific. We review your ad account, creative, Shopify store and unit economics and tell you what to fix first.'
    },
    serviceType: 'Ecommerce marketing agency for brands in Seattle'
  },
  {
    path: '/locations/boston',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency boston',
    secondaryKeywords: ['shopify agency boston', 'meta ads agency boston'],
    location: { city: 'Boston', region: 'Massachusetts', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Boston | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency for Boston DTC brands. Same time zone as our New York office. Meta ads, creative, Shopify CRO and email. Book a free audit.',
    h1: 'Ecommerce Marketing Agency Boston: Same Time Zone, Run From New York',
    eyebrow: 'Boston',
    quickAnswer: {
      question: 'Which ecommerce marketing agency works with Boston DTC brands?',
      answer: 'Brand Scaling works with Boston DTC brands remotely from its New York office. We have no Boston office. Both cities are on Eastern time, so the full working day overlaps. We run Meta ads, creative, Shopify conversion work and Klaviyo email for brands spending at least $10K to $20K a month on ads.'
    },
    intro: `Brand Scaling is an ecommerce marketing agency in New York that works with Boston brands. To be clear about where we are: our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We do not have a Boston office, a Massachusetts team or in-person meetings there. The work is done remotely from New York.

Massachusetts has no state page on this site, so this page carries the state rules a Boston brand should know: one statewide sales tax rate, a clothing exemption that changes how apparel is priced, an August tax-free weekend, and a data security regulation. Tax and privacy points here are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'boston-time-zone',
        h2: 'Eastern time: no gap to manage',
        content: `Boston and New York are both on Eastern time and change their clocks on the same dates. There is no time difference at any point in the year. Our 9am to 6pm day is your 9am to 6pm day.

In practice that means a weekly call at any hour you like, same-day creative approvals, and budget changes during a sale made while both sides are at their desks. On Black Friday and Cyber Monday the store, the ad account and our team all run on one clock.`,
        sources: [
          { href: 'https://www.time.gov/', text: 'NIST time.gov: official US time by zone' }
        ]
      },
      {
        id: 'massachusetts-sales-tax',
        h2: 'Sales tax: one 6.25% rate, in Boston and statewide',
        content: `The Massachusetts Department of Revenue states the sales tax as 6.25% of the sales price of tangible goods, checked on 11 December 2026. Its guide lists that single statewide rate. The only local option it mentions is on restaurant meals, which does not apply to shipped products. So an order delivered in Boston is taxed at 6.25%, the same as one delivered anywhere else in the state.

Clothing is the exception that matters to DTC brands. Under state law an item of clothing or footwear priced at $175 or less is exempt, and above that only the amount over $175 is taxed. Items designed for athletic or protective use are excluded from the exemption.`,
        table: {
          headers: ['Order delivered in Massachusetts', 'Sales tax'],
          rows: [
            ['General goods at $100', '6.25% of $100'],
            ['A clothing item at $150', 'None, it is under $175'],
            ['A clothing item at $250', '6.25% of the $75 above $175'],
            ['Athletic or protective clothing', 'Taxed, the clothing exemption does not apply']
          ]
        },
        sources: [
          { href: 'https://www.mass.gov/guides/sales-and-use-tax', text: 'Massachusetts Department of Revenue: sales and use tax guide' },
          { href: 'https://budget.digital.mass.gov/govbudget/fy25/tax-expenditure-budget/sales-tax/exempt-products-services/3-103/', text: 'Commonwealth of Massachusetts tax expenditure budget: exemption for clothing' }
        ]
      },
      {
        id: 'massachusetts-remote-sellers',
        h2: 'The $100,000 rule for out-of-state sellers',
        content: `A brand based outside Massachusetts with no physical presence there is a remote seller. The Department of Revenue's remote seller FAQ, checked on 11 December 2026, says a remote seller must register, collect the tax and send it to the Department once its Massachusetts sales in the prior or current calendar year exceed $100,000. The FAQ states the threshold as a dollar amount.

For a marketplace seller, only its own direct sales count toward its $100,000. Sales where the marketplace already collected the tax do not. A Boston brand with a physical presence in the state collects on Massachusetts orders regardless of the threshold.`,
        sources: [
          { href: 'https://www.mass.gov/info-details/remote-vendors-frequently-asked-questions', text: 'Massachusetts Department of Revenue: remote seller and marketplace facilitator FAQs' },
          { href: 'https://www.mass.gov/regulations/830-CMR-64h19-remote-retailers-and-marketplace-facilitators', text: '830 CMR 64H.1.9: remote retailers and marketplace facilitators' }
        ]
      },
      {
        id: 'massachusetts-tax-holiday',
        h2: 'The August sales tax holiday',
        content: `Massachusetts runs a two-day sales tax holiday in August. In 2026 the Legislature set it for Saturday 8 August and Sunday 9 August. We have not seen 2027 dates published, so we plan around them only once they are set.`,
        list: [
          'Most retail items priced up to $2,500 and bought for personal use are exempt on those two days.',
          'Online orders qualify when the item is ordered and paid for during the holiday, even if it is delivered later.',
          'Business purchases do not qualify.',
          'Meals, motor vehicles, motorboats, tobacco, marijuana, alcohol, telecommunications, gas, steam and electricity stay taxable.',
          'A single item priced over $2,500 stays taxable.'
        ],
        sources: [
          { href: 'https://www.mass.gov/info-details/massachusetts-sales-tax-holiday-frequently-asked-questions', text: 'Massachusetts Department of Revenue: sales tax holiday FAQs' },
          { href: 'https://malegislature.gov/PressRoom/Detail?pressReleaseId=1409', text: 'Massachusetts Legislature: sales tax-free weekend set for August 8 and 9' },
          { href: 'https://www.mass.gov/regulations/830-CMR-64h18-sales-tax-holiday', text: '830 CMR 64H.1.8: sales tax holiday' }
        ]
      },
      {
        id: 'massachusetts-privacy',
        h2: 'Privacy and data security in Massachusetts',
        content: `We found no comprehensive consumer privacy law in force in Massachusetts when we checked on 11 December 2026. A bill, the Massachusetts Data Privacy Act, passed the Senate in 2025 and the House in June 2026 in different versions. It went to a conference committee that met in July 2026. We could not confirm a signed law, so ask your lawyer for the current status.

One rule is in force and applies well beyond Boston. Regulation 201 CMR 17.00 covers any person or business that owns or licenses personal information about a Massachusetts resident. It requires a written information security program with administrative, technical and physical safeguards, reviewed at least once a year. A Shopify brand holding customer records for Massachusetts buyers should check that it has one.`,
        sources: [
          { href: 'https://malegislature.gov/Bills/194/S2619', text: 'Massachusetts Legislature: Bill S.2619, Massachusetts Data Privacy Act' },
          { href: 'https://www.mass.gov/doc/201-cmr-17-standards-for-the-protection-of-personal-information-of-residents-of-the-commonwealth/download', text: '201 CMR 17.00: standards for the protection of personal information' },
          { href: 'https://www.mass.gov/info-details/201-cmr-1700-compliance-checklist', text: 'Commonwealth of Massachusetts: 201 CMR 17.00 compliance checklist' }
        ]
      },
      {
        id: 'boston-how-we-work',
        h2: 'How the work runs for a Boston brand',
        content: `No Boston or Massachusetts result is published on this site, because we do not have one to publish yet. The proof below is agency-wide.

Every partner goes through four phases. Foundation, days 1 to 14: tracking checked against Shopify orders, the offer and the landing pages. Test, days 15 to 45: new hooks and angles each week, from the 30 to 50+ creatives we produce a month. Optimize, days 45 to 90. Scale, from day 90. We take on brands spending at least $10K to $20K a month on ads, and we quote the fee after a free Brand Growth Audit.

For apparel brands the $175 line is a pricing input. A product at $169 carries no Massachusetts sales tax and one at $189 carries tax on $14. We note it when we review bundles and price tests, and your accountant confirms the treatment.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide, not Boston-specific', href: '/meta-ads-agency' },
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS', note: 'Skincare brand, agency-wide result, not a Massachusetts client', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      { question: 'Do you have an office in Boston?', answer: 'No. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010. We have no Boston office, no Massachusetts staff and no in-person meetings there. Boston brands work with us over video calls and shared dashboards, and because both cities are on Eastern time the working hours are identical.' },
      { question: 'Is there a time difference between Boston and your team?', answer: 'No. Boston and New York are both on Eastern time and switch to and from daylight saving time on the same dates. Our 9am to 6pm working day matches yours exactly, so calls, approvals and budget changes during a sale all happen in real time with no handover delay.' },
      { question: 'What sales tax applies to orders shipped to Boston?', answer: 'Massachusetts charges a single statewide sales tax of 6.25%, checked on 11 December 2026, and the state guide lists no general local add-on for shipped goods. Clothing and footwear priced at $175 or less per item are exempt, with only the amount above $175 taxed. This is general information, not tax advice.' },
      { question: 'Can you plan a campaign around the Massachusetts sales tax holiday?', answer: 'Yes, once the dates are set. In 2026 it fell on 8 and 9 August and covered most personal-use items up to $2,500, including online orders placed and paid for on those days. We would plan the offer and creative about four weeks ahead. Dates for 2027 were not published when we checked.' },
      { question: 'Do you have results from Boston brands?', answer: 'No, and we say so plainly. We have no published case study from Boston or Massachusetts yet. The results on this page are agency-wide, such as $146,184 in 27 days at 3.64x ROAS for a skincare brand and $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year.' }
    ],
    related: ['/locations', '/locations/new-york', '/locations/new-york-state', '/locations/chicago', '/locations/atlanta', '/klaviyo-agency', '/for/apparel-fashion'],
    cta: {
      heading: 'Book a free Brand Growth Audit',
      text: 'Book a video audit with Gaurav at any time in the Eastern working day. We go through your ad account, creative, Shopify store and margins, and you leave with a list of what to fix first.'
    },
    serviceType: 'Ecommerce marketing agency for brands in Boston'
  },
  {
    path: '/locations/atlanta',
    kind: 'location',
    primaryKeyword: 'shopify agency atlanta',
    secondaryKeywords: ['ecommerce marketing agency atlanta', 'facebook ads agency atlanta'],
    location: { city: 'Atlanta', region: 'Georgia', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Shopify Agency Atlanta for DTC Growth | Brand Scaling',
    metaDescription: 'Shopify agency for Atlanta DTC brands, run remotely from New York on Eastern time. Shopify CRO, Meta ads, Google Shopping and creative. Book a free audit.',
    h1: 'Shopify Agency Atlanta DTC Brands Use for Paid Growth',
    eyebrow: 'Atlanta',
    quickAnswer: {
      question: 'Is there a Shopify agency for Atlanta DTC brands?',
      answer: 'Brand Scaling is a New York agency that works with Atlanta Shopify brands remotely. We have no Atlanta office. Atlanta and New York share Eastern time. We improve product pages, offers and checkout, and run the Meta and Google ads that send the traffic, for brands spending at least $10K to $20K a month on ads.'
    },
    intro: `Brand Scaling is a Shopify agency for growth, not for custom development. We work on the parts of an Atlanta brand's store that decide whether paid traffic buys, and we run the ads that bring that traffic.

One thing first. We are not in Atlanta. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010, and we have no office, team or in-person meetings in Georgia. Everything is remote. Georgia has no state page on this site, so the state rules a store owner asks about are covered here: how sales tax stacks up inside the city, when an out-of-state seller has to collect, and where Georgia stands on privacy law. These points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'atlanta-shopify-work',
        h2: 'What a Shopify growth agency does for an Atlanta store',
        content: `Most stores we audit lose paid traffic in the same few places, so that is where the first two weeks go.`,
        list: [
          'Product page: the first screen rebuilt so the offer, price and proof are visible without scrolling',
          'Offer: bundles and quantity breaks set against your margin, not against a round discount',
          'Cart and checkout: tax and shipping shown early, fewer steps, post-purchase offers',
          'Tracking: Meta and Google numbers checked against real Shopify orders',
          'Traffic: Meta ads, Google Shopping and 30 to 50+ new ad creatives a month'
        ]
      },
      {
        id: 'atlanta-sales-tax',
        h2: 'Sales tax in Atlanta: a 4% state rate with local taxes on top',
        content: `Georgia's state sales and use tax rate is 4%. Counties and some cities add their own taxes, and the Department of Revenue publishes a new jurisdiction rate chart every quarter. Its guidance says tax is generally due at the rate of the county where the customer takes delivery, and that a city tax generally applies as well when delivery is inside the City of Atlanta.

Atlanta sits in two counties, so the Department's charts carry separate codes for the Fulton and DeKalb parts of the city. The 2026 rate guides we checked on 11 December 2026 put the combined Atlanta rate at 8.9%, and the Department's general rate chart has listed 8.9% for both Atlanta codes. We could not open the current quarterly chart directly, so confirm the figure there before relying on it.`,
        table: {
          headers: ['Layer', 'Rate', 'Source'],
          rows: [
            ['Georgia state rate', '4%', 'Department of Revenue'],
            ['County and City of Atlanta taxes', 'The balance, set locally', 'Quarterly rate chart'],
            ['Combined in Atlanta', '8.9%', '2026 rate guides, confirm on the current chart']
          ]
        },
        sources: [
          { href: 'https://dor.georgia.gov/sales-tax-rates-general', text: 'Georgia Department of Revenue: sales tax rates, general' },
          { href: 'https://dor.georgia.gov/tax-rates', text: 'Georgia Department of Revenue: tax rates' },
          { href: 'https://dor.georgia.gov/historical-sales-tax-chart', text: 'Georgia Department of Revenue: historical sales tax chart' },
          { href: 'https://stripe.com/resources/more/georgia-sales-tax-rate', text: 'Stripe: Georgia sales tax rates explained' }
        ]
      },
      {
        id: 'georgia-remote-sellers',
        h2: 'When a seller outside Georgia has to collect',
        content: `Georgia uses two tests, and meeting either one is enough. Under Department of Revenue Policy Bulletin SUT-2019-02, checked on 11 December 2026, a remote seller must collect and remit state and local tax if, in the previous or current calendar year, it had gross revenue of more than $100,000 from retail sales delivered in Georgia, or made 200 or more separate retail sales there. The rule has applied since 1 January 2020.

The order count is the part that catches DTC brands. A store with a $40 product reaches 200 Georgia orders at $8,000 in revenue, far below the dollar test. If paid social is working in Georgia, check the count early. Marketplace facilitators have their own $100,000 test and collect on the sales they facilitate.`,
        sources: [
          { href: 'https://dor.georgia.gov/taxes/sales-use-tax/out-state-sellers', text: 'Georgia Department of Revenue: out-of-state sellers' },
          { href: 'https://dor.georgia.gov/document/document-sut-pb/sut-2019-02/download', text: 'Georgia Department of Revenue: Policy Bulletin SUT-2019-02, remote sellers' },
          { href: 'https://dor.georgia.gov/marketplace-facilitators', text: 'Georgia Department of Revenue: marketplace facilitators' }
        ]
      },
      {
        id: 'georgia-privacy-and-holidays',
        h2: 'Privacy law and tax holidays: what Georgia does not have',
        content: `Two things a brand might expect are absent in Georgia, as far as we could confirm on 11 December 2026.

First, we found no comprehensive consumer privacy law in force. A bill titled the Georgia Consumer Privacy Protection Act passed the state Senate in March 2025. A May 2026 legal analysis reports that the House replaced its text with unrelated tax credit provisions, so no privacy law came out of the 2026 session. Federal rules and other states' laws still apply to a store that sells nationally, so your consent setup is usually driven by California and similar states, not by Georgia.

Second, we found no general sales tax holiday for Georgia in the 2026 state lists we checked. There is no tax-free weekend to build a promotion on, so the calendar is the national one.`,
        sources: [
          { href: 'https://legiscan.com/GA/bill/SB111', text: 'LegiScan: Georgia SB 111, 2025 to 2026 regular session' },
          { href: 'https://www.jdsupra.com/legalnews/southeastern-privacy-laws-taking-shape-6041158/', text: 'JD Supra: Southeastern privacy laws taking shape (May 2026)' },
          { href: 'https://taxadmin.org/?p=13228', text: 'Federation of Tax Administrators: 2026 state-by-state sales tax holiday data' }
        ]
      },
      {
        id: 'atlanta-time-zone',
        h2: 'Same clock as New York',
        content: `Atlanta is on Eastern time, the same as our New York office, and both change clocks on the same dates. Our working day is 9am to 6pm Eastern, which is 9am to 6pm in Atlanta. Weekly calls can sit anywhere in the day. A checkout test or a budget change can go live while you are on the call.`,
        sources: [
          { href: 'https://www.time.gov/', text: 'NIST time.gov: official US time by zone' }
        ]
      },
      {
        id: 'atlanta-proof-and-pricing',
        h2: 'Proof and pricing, stated plainly',
        content: `We have not published a result from an Atlanta or Georgia brand, so we do not quote one. The figures below come from across the agency and link to their case studies.

The engagement runs in four phases: Foundation (days 1 to 14), Test (days 15 to 45), Optimize (days 45 to 90) and Scale (from day 90). We work with brands spending at least $10K to $20K a month on ads. The fee is quoted after a free Brand Growth Audit, and your ad spend is paid directly to the platforms. For theme builds or custom apps, we work alongside your developer.`
      }
    ],
    proof: [
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend, full year', note: 'Agency-wide result, not a Georgia client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS', note: 'Skincare brand, agency-wide, not Atlanta-specific', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' }
    ],
    faqs: [
      { question: 'Do you have an office in Atlanta?', answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. There is no Atlanta office, no Georgia team and no in-person meetings. Atlanta brands work with us remotely by video call, with a shared dashboard for numbers and a shared channel for creative approvals. Both cities are on Eastern time.' },
      { question: 'Are you a Shopify development agency?', answer: 'Not for custom builds. We are a Shopify agency for growth: product pages, offers, bundles, cart and checkout, tested against paid traffic, plus the Meta and Google ads that send that traffic. If you need a new theme or a custom app, we work alongside your developer and brief the changes that affect conversion.' },
      { question: 'What is the sales tax rate in Atlanta?', answer: 'Georgia charges a 4% state rate and local taxes are added by county and city. The 2026 rate guides we checked on 11 December 2026 show 8.9% combined for Atlanta. Rates are republished every quarter, so confirm against the current Georgia Department of Revenue chart. This is general information, not tax advice.' },
      { question: 'When does an out-of-state brand have to collect Georgia sales tax?', answer: 'Under Georgia Department of Revenue guidance, a remote seller collects once it has more than $100,000 in gross revenue from Georgia retail sales, or 200 or more separate retail sales, in the previous or current calendar year. Either test is enough. Low-priced products can reach 200 orders quickly, so ask your accountant to track both.' },
      { question: 'Do you have Atlanta case studies?', answer: 'No. We have no published result from Atlanta or anywhere in Georgia yet. We show agency-wide results only, including $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year. In the free Brand Growth Audit we tell you what we would expect to change in your own account first.' }
    ],
    related: ['/locations', '/locations/miami', '/locations/florida', '/locations/dallas', '/locations/boston', '/shopify-agency', '/cro-agency', '/google-shopping-ads-agency'],
    cta: {
      heading: 'Book a free Brand Growth Audit',
      text: 'Book a video audit with Gaurav during the Eastern working day. We review your Shopify store, ad account, creative and unit economics, and tell you which fixes come first.'
    },
    serviceType: 'Shopify growth and paid ads agency for brands in Atlanta'
  }
];
