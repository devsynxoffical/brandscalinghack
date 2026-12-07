// Location pages, global batch 1: United Kingdom, Manchester, Australia, Melbourne. Data only.
// Brand Scaling's only office is New York. These markets are served remotely from New York.
// Local facts (tax rates, privacy rules, holidays, clock changes, carriers) were checked on 7 December 2026
// and are cited in each section's sources. Plain text only, no em dashes.
export default [
  {
    path: '/locations/united-kingdom',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency uk',
    location: { region: 'United Kingdom', country: 'GB' },
    published: '2026-12-07',
    updated: '2026-12-07',
    titleTag: 'Ecommerce Marketing Agency UK | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency UK brands can hire remotely from New York: Meta, TikTok and Shopify growth planned around 20% VAT, PECR consent and GBP pricing.',
    h1: 'Ecommerce Marketing Agency UK: Paid Growth for British DTC Brands',
    eyebrow: 'United Kingdom',
    quickAnswer: {
      question: 'Can a US agency run ecommerce marketing for a UK brand?',
      answer: 'Yes. Brand Scaling runs Meta, TikTok and Google ads, Shopify CRO and Klaviyo retention for UK brands remotely from New York. We have no UK office. Accounts are planned around VAT-inclusive GBP prices, UK consent rules for ad tracking and the British retail calendar. Our published UK result is €118,000 in a skincare brand\'s first month.'
    },
    intro: `If you are searching for an ecommerce marketing agency UK brands can trust with paid growth, start with the facts. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York. We have no office, team or meetings anywhere in the United Kingdom. UK work is done remotely from New York, in English, and we have one published UK result: a skincare brand that did €118,000 in its first month with us.

This page covers the national rules that shape a UK ad account: VAT, selling into the UK from the US, consent for tracking and email, and the retail calendar. Tax and privacy points here are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'uk-vat-pricing',
        h2: 'VAT and how UK prices must be shown',
        content: `The standard rate of UK VAT is 20 percent, as listed by GOV.UK when we checked on 7 December 2026. Some goods carry a reduced rate of 5 percent or a zero rate, so confirm the rate for your own products with an accountant.

UK advertising rules expect prices aimed at consumers to include VAT. The Advertising Standards Authority says quoted prices in ads should include VAT unless everyone the ad addresses pays no VAT or can recover it. For a DTC brand that means the price in the ad, on the product page and at checkout is one VAT-inclusive GBP figure.

That changes the margin math. At 20 percent, one sixth of a VAT-inclusive price is tax. A £60 order leaves £50 before product cost, shipping and ad spend. Meta usually receives the VAT-inclusive order value, so reported ROAS overstates what the business keeps. We set break-even ROAS on the figure after VAT.`,
        list: [
          'One VAT-inclusive GBP price in ads, on product pages and at checkout',
          'Break-even ROAS built on revenue after VAT',
          'Offers and free-shipping thresholds set in round GBP amounts'
        ],
        sources: [
          { href: 'https://www.gov.uk/vat-rates', text: 'GOV.UK: VAT rates' },
          { href: 'https://www.asa.org.uk/advice-online/compulsory-costs-and-charges-vat.html', text: 'ASA: Compulsory costs and charges, VAT' }
        ]
      },
      {
        id: 'selling-into-uk-from-us',
        h2: 'Selling into the UK from the United States',
        content: `US brands often test the UK from an American warehouse. HMRC guidance sets a threshold that matters here. For goods outside the UK sold directly to customers in Great Britain, consignments worth £135 or less have UK VAT charged by the seller at the point of sale, and overseas sellers are generally required to register for UK VAT. Above £135, normal import VAT and customs rules apply. Northern Ireland follows a different model. These rules were as described by GOV.UK on 7 December 2026.

The government has also consulted on reforming the customs treatment of low value imports, so check the current position with your customs broker before you scale.

For the ad account the lesson is simple. A British buyer who is asked for extra money at the door rarely orders again. We look at how tax is collected and what delivery time the ad can honestly promise before UK spend goes up.`,
        sources: [
          { href: 'https://www.gov.uk/guidance/vat-and-overseas-goods-sold-directly-to-customers-in-the-uk', text: 'GOV.UK: VAT and overseas goods sold directly to customers in the UK' },
          { href: 'https://www.gov.uk/government/consultations/reforming-the-customs-treatment-of-low-value-imports-into-the-united-kingdom/reforming-the-customs-treatment-of-low-value-imports-into-the-united-kingdom', text: 'GOV.UK: Reforming the customs treatment of low value imports' }
        ]
      },
      {
        id: 'uk-consent-rules',
        h2: 'UK GDPR, PECR and consent for ads and email',
        content: `Two sets of rules sit behind UK tracking and email: UK GDPR and the Privacy and Electronic Communications Regulations, known as PECR. The regulator is the Information Commissioner's Office, the ICO.

The ICO published its final guidance on storage and access technologies on 29 April 2026. It covers cookies, tracking pixels and similar tools, and reflects the Data (Use and Access) Act 2025. That Act added some narrow exceptions to consent, but the ICO guidance keeps consent as the rule for online advertising purposes, including ad measurement. In practice the Meta pixel and similar tags still wait for a yes. We checked this on 7 December 2026.

Email and SMS have their own rule. The ICO says you need consent to send marketing email or texts to individuals, with a soft opt-in exception for your own customers that has conditions attached. Klaviyo forms and flows for UK lists should be built with that in mind.

On our side, the Foundation phase pairs the consent tool with the Conversions API, and we judge the account on blended Shopify numbers rather than platform reports alone.`,
        sources: [
          { href: 'https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/04/final-storage-and-access-technologies-guidance-published', text: 'ICO: Final storage and access technologies guidance published' },
          { href: 'https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-the-rules-apply-to-online-advertising/', text: 'ICO: How do the rules apply to online advertising?' },
          { href: 'https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/', text: 'ICO: Electronic mail marketing' }
        ]
      },
      {
        id: 'uk-retail-calendar',
        h2: 'The UK retail calendar for 2027',
        content: `The British year has dates an American calendar misses. The biggest is Mother's Day. In the UK it is Mothering Sunday, which falls in March, not May. A US brand that reuses its May campaign arrives two months late.

Bank holidays also differ inside the UK. England and Wales, Scotland and Northern Ireland each have their own list on GOV.UK, so a promotion tied to a long weekend may not be a long weekend everywhere.

Black Friday and Cyber Monday work much as they do in the US, on the same dates. The British addition is the period after Christmas. Boxing Day, 26 December, is a traditional sale day, and in 2027 the substitute bank holidays stretch the break to Tuesday 28 December. We plan that week as its own campaign, with its own offer, creative and budget, instead of letting the account idle after the last Christmas delivery date. The dates below were checked on 7 December 2026.`,
        table: {
          headers: ['Date in 2027', 'Event', 'What we plan'],
          rows: [
            ['Sunday 7 March', 'Mothering Sunday', 'Gifting creative live in February, two months before the US date'],
            ['Friday 26 March and Monday 29 March', 'Good Friday and Easter Monday (England and Wales)', 'Long weekend offer, dispatch dates stated clearly'],
            ['Friday 26 November', 'Black Friday', 'BFCM plan and creative started in October'],
            ['Monday 27 and Tuesday 28 December', 'Substitute bank holidays for Christmas Day and Boxing Day', 'Post-Christmas sale with its own offer and creative']
          ]
        },
        sources: [
          { href: 'https://www.gov.uk/bank-holidays', text: 'GOV.UK: UK bank holidays' },
          { href: 'https://www.officeholidays.com/holidays/united-kingdom/mothering-sunday', text: 'Office Holidays: Mothering Sunday in the United Kingdom, 2027' }
        ]
      },
      {
        id: 'uk-time-currency',
        h2: 'Currency, clocks and where the city pages fit',
        content: `UK accounts run in pounds sterling, with budgets, targets and reports in GBP. The whole of the UK keeps one time zone. New York is five hours behind for most of the year. GOV.UK lists the 2027 clock changes as 28 March and 31 October. US clocks change on different Sundays, so for a short spell in spring and autumn the gap is four hours.

How that works day to day is covered on the city pages. See /locations/london for London and /locations/manchester for Manchester and the North West, including the 2027 bank holiday dates for England.`,
        sources: [
          { href: 'https://www.gov.uk/when-do-the-clocks-change', text: 'GOV.UK: When do the clocks change?' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'uk-engagement',
        h2: 'How a UK engagement runs',
        content: `Every engagement starts with a free Brand Growth Audit with Gaurav Kapoor on a video call. We review the ad account, creative, store and unit economics in GBP. Then four phases follow: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

For a UK account, Foundation has three extra checks. Is every price VAT-inclusive and in GBP? Does the consent tool pass choices to the pixel and the Conversions API correctly? Does the delivery promise in the ads match what the warehouse does? Problems in any of these make ad results look worse than they are, so we fix them before testing creative.

We work with brands that already spend at least $10K to $20K a month on ads, or the GBP equivalent. Pricing is quoted after the audit. All work is in English, written by our team in New York.`
      }
    ],
    proof: [
      { value: '€118,000', label: 'First month for a UK skincare brand', note: 'Our only published UK result', href: '/cases/118k-first-month-scaling-uk-skincare-brand' },
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in the UK?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no UK office, no UK team and we do not hold meetings in the UK. British brands work with us remotely, with live video calls in the UK afternoon while New York is in its morning.'
      },
      {
        question: 'Have you worked with UK ecommerce brands?',
        answer: 'Yes. Our published UK result is a skincare brand that did €118,000 in its first month with us, and the case study is on this site. It is the only UK result we have published. For other categories we point to agency-wide figures, such as $50M+ in Meta spend managed, and we do not claim UK results we cannot show.'
      },
      {
        question: 'Do UK ads have to show prices including VAT?',
        answer: 'For consumer ads, yes in almost every case. The Advertising Standards Authority says quoted prices should include VAT unless everyone the ad addresses pays no VAT or can recover it. The standard rate is 20 percent, checked on 7 December 2026. This is general information, not tax or legal advice, so confirm your own position with an adviser.'
      },
      {
        question: 'Does the Meta pixel need consent in the UK?',
        answer: 'Yes. ICO guidance published on 29 April 2026 keeps consent as the rule when cookies, pixels and similar tools are used for online advertising, including ad measurement. Some visitors decline, so Meta reports fewer purchases than Shopify. We set up the Conversions API alongside your consent tool and judge results on blended revenue. This is general information, not legal advice.'
      },
      {
        question: 'How much does it cost to work with you from the UK?',
        answer: 'Pricing is quoted after a free Brand Growth Audit, because the right model depends on your spend and margin. We work with brands that already spend at least $10K to $20K a month on ads, or the GBP equivalent. The audit is a video call with Gaurav, and you leave with a list of what to fix first.'
      }
    ],
    related: ['/locations', '/locations/london', '/locations/manchester', '/case-studies', '/meta-ads-agency', '/glossary/conversions-api', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit for your UK brand',
      text: 'Meet Gaurav on a video call in your afternoon. We review your ad account, creative, store and margins after VAT, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in the United Kingdom'
  },
  {
    path: '/locations/manchester',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency manchester',
    location: { city: 'Manchester', region: 'England', country: 'GB' },
    published: '2026-12-07',
    updated: '2026-12-07',
    titleTag: 'Ecommerce Marketing Agency Manchester | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Manchester brands can work with remotely from New York: afternoon calls, England bank holiday planning and North West dispatch.',
    h1: 'Ecommerce Marketing Agency Manchester: Remote Paid Growth From New York',
    eyebrow: 'Manchester and the North West',
    quickAnswer: {
      question: 'Is Brand Scaling an ecommerce marketing agency in Manchester?',
      answer: 'No. Brand Scaling is a New York agency with no Manchester office or team. We work with Manchester brands remotely. A 9am New York call is 2pm in Manchester, so calls and reports land inside your working day. We plan campaigns around England\'s bank holidays and the dispatch times your warehouse can actually keep.'
    },
    intro: `If you want an ecommerce marketing agency Manchester founders can meet for coffee, we are not it. Brand Scaling's only office is at 27 W 24th Street, Suite 702, New York. We have no office, no staff and no meetings in Manchester or anywhere in the UK. We work with Manchester brands remotely, over video, in English.

This page is about the practical side of that for a brand in Greater Manchester: which hours overlap, which 2027 dates close your warehouse, and how dispatch from the North West shapes what an ad can promise. National rules such as VAT and consent are on our United Kingdom page at /locations/united-kingdom. Tax and privacy points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'manchester-hours',
        h2: 'Manchester hours and New York hours',
        content: `Manchester is five hours ahead of New York for most of the year. Our 9am is your 2pm. Our noon is your 5pm. That gives a live window of about three hours every weekday, in your afternoon.

We use that window for the things that need two teams at once: the weekly call, creative reviews and budget decisions. Work that does not need you, such as building campaigns and editing ads, happens after you have gone home. It is ready when you start the next morning.

Twice a year the gap narrows to four hours, because UK and US clocks change on different Sundays. GOV.UK lists the 2027 UK changes as 28 March and 31 October. US clocks change on the second Sunday in March and the first Sunday in November, which in 2027 are 14 March and 7 November. Checked on 7 December 2026.`,
        table: {
          headers: ['Period in 2027', 'Gap', '9am in New York is'],
          rows: [
            ['1 January to 13 March', '5 hours', '2pm in Manchester'],
            ['14 March to 27 March', '4 hours', '1pm in Manchester'],
            ['28 March to 30 October', '5 hours', '2pm in Manchester'],
            ['31 October to 6 November', '4 hours', '1pm in Manchester'],
            ['7 November to 31 December', '5 hours', '2pm in Manchester']
          ]
        },
        sources: [
          { href: 'https://www.gov.uk/when-do-the-clocks-change', text: 'GOV.UK: When do the clocks change?' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'england-bank-holidays-2027',
        h2: 'England bank holidays in 2027 and your dispatch dates',
        content: `Manchester follows the bank holiday list for England and Wales. Scotland and Northern Ireland have different lists, which matters if you ship to Glasgow or Belfast from a Manchester warehouse. The 2027 dates below are from GOV.UK and the Privy Council proclamation for 2027, checked on 7 December 2026.

A bank holiday is a sales opportunity and an operations problem at the same time. Shoppers have a long weekend to browse. Your warehouse may be closed. So for each date we agree two things with you in advance: the offer, and the last order time for dispatch before the break. Both go into the ad copy, so the delivery promise is one you can keep.

Christmas needs the most care in 2027. Christmas Day is a Saturday, so the substitute bank holidays run to Tuesday 28 December. That is four days in a row without a normal working day.`,
        table: {
          headers: ['Date in 2027', 'Bank holiday in England'],
          rows: [
            ['Friday 1 January', 'New Year\'s Day'],
            ['Friday 26 March', 'Good Friday'],
            ['Monday 29 March', 'Easter Monday'],
            ['Monday 3 May', 'Early May bank holiday'],
            ['Monday 31 May', 'Spring bank holiday'],
            ['Monday 30 August', 'Summer bank holiday'],
            ['Monday 27 December', 'Christmas Day, substitute day'],
            ['Tuesday 28 December', 'Boxing Day, substitute day']
          ]
        },
        sources: [
          { href: 'https://www.gov.uk/bank-holidays', text: 'GOV.UK: UK bank holidays' },
          { href: 'https://privycouncil.independent.gov.uk/wp-content/uploads/2026/07/2026-07-08-Proclamation-England-Wales-and-Northern-Ireland-Bank-Holiday.pdf', text: 'Privy Council: Proclamation appointing bank holidays for 2027' }
        ]
      },
      {
        id: 'manchester-no-local-tax',
        h2: 'No Manchester tax to plan for',
        content: `American founders sometimes ask whether an English city or region adds its own sales tax, the way a US state or city does. It does not. VAT is a UK-wide tax, so a Manchester brand charges the same VAT in Manchester, Cardiff and Edinburgh. There is one price for the whole country.

That keeps the ad account simple: one GBP price list and one break-even ROAS for the UK. The VAT rate, the rule on VAT-inclusive prices and the margin math are on the United Kingdom page at /locations/united-kingdom, so we will not repeat them here.`,
        sources: [
          { href: 'https://www.gov.uk/vat-rates', text: 'GOV.UK: VAT rates' }
        ]
      },
      {
        id: 'north-west-dispatch',
        h2: 'Dispatch from the North West and the delivery promise',
        content: `Most Manchester brands we would work with ship from a warehouse or a fulfillment partner in the North West. What matters to the ad is the service you use and your cut-off time.

Royal Mail's business services are a common choice. Its business price guide says Tracked 24 aims to deliver the next working day and Tracked 48 aims to deliver most items within two working days. Other Royal Mail pages quote two to three days for Tracked 48. The Tracked 24 and 48 services need a business account and a minimum of 1,000 items a year per site. We checked these details on Royal Mail's site on 7 December 2026.

We write delivery claims from your real numbers, not the carrier's best case. If your cut-off is 2pm and you use a 48 hour service, the ad says "order by 2pm, delivered in two to three working days". An honest promise costs a few clicks and saves refunds and bad reviews.`,
        list: [
          'Delivery wording in ads taken from your carrier service and cut-off time',
          'Last order dates before each bank holiday agreed a month ahead',
          'Delivery complaints tracked next to ad results, so a courier problem is not blamed on the creative'
        ],
        sources: [
          { href: 'https://www.royalmail.com/business/shipping/uk-services/tracked-24-48', text: 'Royal Mail: Tracked 24 and Tracked 48 for business' },
          { href: 'https://www.royalmail.com/sites/royalmail.com/files/2026-09/business-price-guide-october-2026-v2-ta.pdf', text: 'Royal Mail: Business price guide, October 2026' }
        ]
      },
      {
        id: 'greater-manchester-targeting',
        h2: 'Greater Manchester in the ad account',
        content: `Greater Manchester is ten council areas: Bolton, Bury, Manchester, Oldham, Rochdale, Salford, Stockport, Tameside, Trafford and Wigan. That is how the Greater Manchester Combined Authority describes it.

For an online brand, where you are based and who you sell to are different questions. Most DTC products sell across the whole UK, so we normally target nationally and let the platform find buyers. Narrowing delivery to Greater Manchester only makes sense when something is local: a showroom, a pop-up, same-day local delivery or an event. In those cases we run a small separate campaign for the area, so its results do not blur the national numbers.`,
        sources: [
          { href: 'https://www.greatermanchester-ca.gov.uk/who-we-are/', text: 'Greater Manchester Combined Authority: Who we are' }
        ]
      },
      {
        id: 'manchester-engagement',
        h2: 'Starting from Manchester',
        content: `The first step is a free Brand Growth Audit with Gaurav Kapoor, on video, in your afternoon. After that the work runs in four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

A normal week looks like this. You get a written report before your working day ends, covering spend, revenue, the creatives that won and lost, and what we changed. One live call sits between 2pm and 5pm your time. Messages you send in the morning are answered when New York starts, which is early afternoon for you. New creative that needs sign-off is sent the day before it is due to launch.

We work with brands spending at least $10K to $20K a month on ads, or the GBP equivalent. Pricing is quoted after the audit. Our one published UK result is a skincare brand that did €118,000 in its first month. We have no published result from a Manchester brand, and we will not suggest otherwise.`
      }
    ],
    proof: [
      { value: '€118,000', label: 'First month for a UK skincare brand', note: 'Our only published UK result, not a Manchester client', href: '/cases/118k-first-month-scaling-uk-skincare-brand' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend', note: 'Full year, agency-wide result, not a UK client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS', note: 'Skincare, agency-wide result, not a UK client', href: '/cases/skincare-case-study-146184-in-27-days' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Manchester?',
        answer: 'No. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings in Manchester or anywhere else in the UK. Manchester brands work with us remotely over video and written reports. If meeting your agency in person matters to you, a local agency will suit you better.'
      },
      {
        question: 'What time are calls for a Manchester brand?',
        answer: 'In your afternoon. Manchester is five hours ahead of New York for most of the year, so a 9am New York call is 2pm for you. For about two weeks in March and one week around the start of November the gap is four hours, because UK and US clocks change on different dates. We move the call so it stays in your working day.'
      },
      {
        question: 'Do you have results from Manchester brands?',
        answer: 'No. We have not published a result from a Manchester brand. Our one published UK result is a skincare brand that did €118,000 in its first month with us. Beyond that, our proof is agency-wide: $50M+ in Meta ad spend managed and 30 to 50+ new ad creatives a month for partner brands.'
      },
      {
        question: 'Should a Manchester brand target ads only at Manchester?',
        answer: 'Usually not. An online brand based in Manchester can ship anywhere in the UK, so we normally target the whole country and let Meta or TikTok find buyers. A separate Greater Manchester campaign is worth running only when there is a local reason, such as a showroom, a pop-up, an event or same-day local delivery.'
      },
      {
        question: 'How do bank holidays change our ad plan?',
        answer: 'Each England bank holiday gets two decisions made ahead of time: the offer, and the last order time for dispatch before the break. Both go into the ad copy. In 2027 the Christmas break has substitute bank holidays on Monday 27 and Tuesday 28 December, so we plan post-Christmas delivery promises with extra care.'
      }
    ],
    related: ['/locations/united-kingdom', '/locations/london', '/locations', '/klaviyo-email-sms-agency', '/bfcm-ads-management', '/creative-strategy-agency', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit from Manchester',
      text: 'Meet Gaurav on a video call at 2pm your time or later. We review your ad account, creative, store and delivery promise, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Manchester and the North West of England'
  },
  {
    path: '/locations/australia',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency australia',
    location: { region: 'Australia', country: 'AU' },
    published: '2026-12-07',
    updated: '2026-12-07',
    titleTag: 'Ecommerce Marketing Agency Australia | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Australia brands can hire remotely from New York. Meta, TikTok and Shopify growth planned around 10% GST, the Spam Act and EOFY.',
    h1: 'Ecommerce Marketing Agency Australia: Remote Growth for Australian DTC Brands',
    eyebrow: 'Australia',
    quickAnswer: {
      question: 'Can a New York agency run ecommerce marketing for an Australian brand?',
      answer: 'Yes, remotely. Brand Scaling has no office or team in Australia and no published Australian result yet. From New York we run Meta, TikTok and Google ads, Shopify CRO and Klaviyo retention, planned around GST-inclusive AUD prices, Spam Act consent, Australian time zones and a sales year with a June peak as well as November.'
    },
    intro: `If you are weighing up an ecommerce marketing agency Australia wide, here is our position in plain words. Brand Scaling's only office is at 27 W 24th Street, Suite 702, New York. We have no office, team or meetings in Australia. We work with Australian brands remotely, in English. We also have no published result from an Australian brand yet, so every number on this page is agency-wide.

What follows are the national rules that shape an Australian ad account: GST and price display, selling in from overseas, privacy and spam law, time zones and the calendar. Tax and privacy points here are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'au-gst-price-display',
        h2: 'GST and the single total price',
        content: `Australia's goods and services tax is 10 percent. The Australian Taxation Office describes the GST in a price as one eleventh of the amount you charge. On an A$110 order, A$10 is GST and A$100 is left before product, freight and ad costs. Checked on 7 December 2026.

Price display has its own rule. The consumer regulator, the ACCC, says that if you show part of a price, you must also show the total as a single figure, at least as prominently, and that the total must include GST and other compulsory charges. For a DTC brand the safe pattern is one GST-inclusive AUD price in the ad and on the product page.

Ad platforms usually receive the GST-inclusive order value, so reported ROAS looks better than the margin really is. We build break-even ROAS on the ex-GST figure.`,
        list: [
          'One GST-inclusive AUD price in ads and on product pages',
          'Break-even ROAS built on revenue after GST',
          'Compulsory fees included in the headline price, not added at checkout'
        ],
        sources: [
          { href: 'https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/gst-for-non-resident-businesses/how-australian-gst-works', text: 'ATO: How Australian GST works' },
          { href: 'https://www.accc.gov.au/publications/advertising-selling/advertising-and-selling-guide/pricing/component-pricing', text: 'ACCC: Advertising and selling guide, component pricing' }
        ]
      },
      {
        id: 'selling-into-australia',
        h2: 'Selling into Australia from the US',
        content: `A US brand can ship to Australian customers without a local company, but two thresholds apply. Both come from Australian government guidance checked on 7 December 2026.

The first is A$1,000. The ATO treats imported goods with a customs value of A$1,000 or less as low value goods, and GST on them is collected by the seller at the point of sale rather than at the border. The Australian Border Force says most goods at or under that value attract no duty at the border, with alcohol and tobacco as exceptions. Above A$1,000, GST and any duty are paid at the border.

The second is A$75,000. A business outside Australia must register for GST once its sales connected with Australia reach A$75,000 over a 12 month period.

For the ad account, this decides whether the price a shopper sees is the price they pay. We ask how GST is being handled before Australian spend scales, and we suggest confirming your position with an Australian tax adviser.`,
        table: {
          headers: ['Threshold', 'What it means', 'Source'],
          rows: [
            ['A$1,000 customs value or less', 'Low value goods: seller charges GST at the point of sale', 'ATO'],
            ['More than A$1,000', 'GST and any duty paid at the border', 'ATO and Australian Border Force'],
            ['A$75,000 in Australian sales in 12 months', 'Overseas business must register for GST', 'ATO']
          ]
        },
        sources: [
          { href: 'https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/gst-on-imported-goods-and-services/gst-on-low-value-imported-goods', text: 'ATO: GST on low value imported goods' },
          { href: 'https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/non-resident-businesses-and-gst', text: 'ATO: Non-resident businesses and GST' },
          { href: 'https://www.abf.gov.au/buying-online/buying-online', text: 'Australian Border Force: Buying online' }
        ]
      },
      {
        id: 'au-privacy-spam',
        h2: 'The Privacy Act and the Spam Act',
        content: `Two laws matter most to a DTC marketing setup in Australia.

The Privacy Act 1988 and its Australian Privacy Principles cover how organizations handle personal information. The regulator, the OAIC, says small businesses with annual turnover of A$3 million or less are generally exempt, with several exceptions. Do not assume you are exempt without checking.

The Spam Act 2003 covers commercial email and SMS, and it is the one Klaviyo setups run into. The communications regulator, the ACMA, sets out three requirements: you need consent before you send, each message must identify the sender, and each message must carry a working unsubscribe that is honored within five working days. The ACMA also says you cannot send a message to ask for consent. We checked both regulators on 7 December 2026.

In practice we build sign-up forms with clear consent wording, keep proof of consent in Klaviyo, and set up the Conversions API so purchase data reaches the ad platforms reliably.`,
        sources: [
          { href: 'https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business', text: 'OAIC: Privacy guidance for small business' },
          { href: 'https://www.acma.gov.au/avoid-sending-spam', text: 'ACMA: Avoid sending spam' }
        ]
      },
      {
        id: 'au-time-zones',
        h2: 'One country, several clocks',
        content: `Australia has three main time zones. Eastern time covers Queensland, New South Wales, Victoria, Tasmania and the ACT. Central time covers South Australia and the Northern Territory. Western time covers Western Australia.

Daylight saving splits them further. New South Wales, Victoria, South Australia, Tasmania and the ACT observe it, from the first Sunday in October to the first Sunday in April. Queensland, the Northern Territory and Western Australia do not. So in summer Brisbane is an hour behind Sydney and Melbourne.

For ads, this matters when you schedule a sale. "Ends midnight tonight" means a different moment in Perth than in Sydney. We set sale start and end times by the time zone your store runs on and say so in the copy.

Every Australian city is more than half a day ahead of New York, so the work is mostly asynchronous with one live call a week. The city pages explain how: /locations/sydney and /locations/melbourne.`,
        sources: [
          { href: 'https://info.australia.gov.au/about-australia/facts-and-figures/time-zones-and-daylight-saving', text: 'Australian Government: Time zones and daylight saving' }
        ]
      },
      {
        id: 'au-calendar',
        h2: 'The national sales calendar',
        content: `The Australian income year runs from 1 July to 30 June, according to the ATO. That is why end of financial year sales cluster in June, and why June is a second peak for many Australian stores.

Public holidays are partly national and partly set by each state. The Fair Work Ombudsman lists New Year's Day, Australia Day, Good Friday, Easter Monday, Anzac Day, the King's Birthday, Christmas Day and Boxing Day as the national set. States add their own days, and even the King's Birthday falls on different dates in different states. Black Friday in 2027 is 26 November. Christmas Day 2027 is a Saturday, so most states add holidays on Monday 27 and Tuesday 28 December.

We plan the year around three pushes: June, late November and the days after Christmas. State holidays are handled on the city pages.`,
        sources: [
          { href: 'https://www.ato.gov.au/individuals-and-families/your-tax-return/before-you-prepare-your-tax-return/preparing-your-tax-return', text: 'ATO: Preparing your tax return, income year dates' },
          { href: 'https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays', text: 'Fair Work Ombudsman: 2027 public holidays' }
        ]
      },
      {
        id: 'au-engagement',
        h2: 'How we work with Australian brands',
        content: `It starts with a free Brand Growth Audit with Gaurav Kapoor on a video call, held in your morning. The work then runs in four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

We work with brands that spend at least $10K to $20K a month on ads, or the AUD equivalent. Pricing is quoted after the audit. We have no published Australian result yet. Until we do, judge us on the agency-wide numbers below and on what the audit finds.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend', note: 'Full year, agency-wide result, not an Australian client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Australia?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings in Australia. Australian brands work with us remotely, through written reports that arrive before your morning and one live video call a week in your morning, which is our late afternoon.'
      },
      {
        question: 'Have you worked with Australian ecommerce brands?',
        answer: 'We have no published result from an Australian brand yet, so we do not claim one. Our proof is agency-wide: $50M+ in Meta ad spend managed, 30 to 50+ new ad creatives a month, and a published full-year case of $2.3M in sales at 11.6x ROAS. The free audit is the honest way to test whether we fit.'
      },
      {
        question: 'Do prices in Australian ads need to include GST?',
        answer: 'Yes, for consumers. The ACCC says a total price shown as a single figure must include GST and other compulsory charges, and it must be at least as prominent as any part price. GST is 10 percent, or one eleventh of the total. Checked on 7 December 2026. This is general information, not legal or tax advice.'
      },
      {
        question: 'Does a US brand need to register for Australian GST?',
        answer: 'It may. The ATO says a business outside Australia must register once its sales connected with Australia reach A$75,000 in a 12 month period, and that GST on imported goods worth A$1,000 or less is charged by the seller at the point of sale. Confirm your own position with an Australian tax adviser. This is general information only.'
      },
      {
        question: 'What consent do we need for email and SMS in Australia?',
        answer: 'Under the Spam Act, the ACMA says you need consent before sending commercial email or SMS, each message must identify your business, and each must include a working unsubscribe that is honored within five working days. You cannot send a message asking for consent. We build Klaviyo forms and flows around those rules. General information, not legal advice.'
      }
    ],
    related: ['/locations', '/locations/sydney', '/locations/melbourne', '/meta-ads-agency', '/klaviyo-email-sms-agency', '/tools/break-even-roas-calculator', '/bfcm-ads-management'],
    cta: {
      heading: 'Book a free Brand Growth Audit for your Australian brand',
      text: 'Meet Gaurav on a video call in your morning. We review your ad account, creative, store and margins after GST, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Australia'
  },
  {
    path: '/locations/melbourne',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency melbourne',
    location: { city: 'Melbourne', region: 'Victoria', country: 'AU' },
    published: '2026-12-07',
    updated: '2026-12-07',
    titleTag: 'Ecommerce Marketing Agency Melbourne | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Melbourne brands can work with remotely from New York: morning calls, Victorian public holidays and honest delivery promises.',
    h1: 'Ecommerce Marketing Agency Melbourne: Remote Paid Growth From New York',
    eyebrow: 'Melbourne and Victoria',
    quickAnswer: {
      question: 'Is Brand Scaling an ecommerce marketing agency in Melbourne?',
      answer: 'No. Brand Scaling is based in New York and has no Melbourne office, team or published Victorian result. We work with Melbourne brands remotely. Melbourne is 14 to 16 hours ahead of New York, so our late afternoon is your morning. Campaigns are planned around Victoria\'s own public holidays and real delivery times from Melbourne.'
    },
    intro: `If you want an ecommerce marketing agency Melbourne based, with people you can meet in the CBD, we are the wrong choice. Brand Scaling's only office is at 27 W 24th Street, Suite 702, New York. We have no office, staff or meetings in Melbourne or anywhere in Australia, and we have no published result from an Australian brand yet. We work with Melbourne brands remotely, in English.

This page covers what is specific to Melbourne and Victoria: the exact hour gap through 2027, the Victorian public holidays other states do not share, and delivery times from a Melbourne warehouse. National rules such as GST, the Spam Act and the June sales peak are on our Australia page at /locations/australia. Tax points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'melbourne-hour-gap',
        h2: 'The Melbourne and New York gap, date by date',
        content: `The gap between Melbourne and New York is not fixed. Both cities use daylight saving, in opposite seasons and on different dates, so the gap moves between 14 and 16 hours.

Victoria's daylight saving ends on Sunday 4 April 2027 and, by the first Sunday in October rule, starts again on 3 October 2027. New York's starts on the second Sunday in March, 14 March 2027, and ends on the first Sunday in November, 7 November 2027. Checked on 7 December 2026.

The useful overlap is our late afternoon and your morning. We hold the weekly call there. The rest of our working day falls in your night, so changes to budgets and creative are made while your store is quiet, and the written report is in your inbox when you start work.`,
        table: {
          headers: ['Period', 'Melbourne is ahead by', '5pm in New York is'],
          rows: [
            ['Now to 13 March 2027', '16 hours', '9am next day in Melbourne'],
            ['14 March to 3 April 2027', '15 hours', '8am next day in Melbourne'],
            ['4 April to 2 October 2027', '14 hours', '7am next day in Melbourne'],
            ['3 October to 6 November 2027', '15 hours', '8am next day in Melbourne'],
            ['From 7 November 2027', '16 hours', '9am next day in Melbourne']
          ]
        },
        sources: [
          { href: 'https://business.vic.gov.au/business-information/daylight-saving', text: 'Business Victoria: Daylight saving' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'victorian-public-holidays-2027',
        h2: 'Victorian public holidays that other states do not have',
        content: `Victoria has public holidays the rest of Australia does not share, and two of them are tied to sport. The dates below are from Business Victoria and the Fair Work Ombudsman, checked on 7 December 2026.

Melbourne Cup Day, Tuesday 2 November 2027, sits about three weeks before Black Friday. Pre-BFCM testing is usually running by then, so we plan that week knowing Melbourne has a day off in the middle of it. Regional councils outside Melbourne can swap the day for a local one.

The Friday before the AFL Grand Final is also a public holiday. Business Victoria says the 2027 date depends on the AFL schedule and has not been confirmed, so we do not print one here.

For each of these days we agree the offer and the last dispatch time in advance. A holiday in Victoria is a normal working day in New South Wales and Queensland, so customers there still expect their parcel to move.`,
        table: {
          headers: ['Date in 2027', 'Victorian public holiday', 'Shared nationally?'],
          rows: [
            ['Monday 8 March', 'Labour Day', 'No, other states use other dates'],
            ['Monday 14 June', 'King\'s Birthday', 'Partly, Queensland and Western Australia differ'],
            ['Date to be confirmed', 'Friday before the AFL Grand Final', 'No, Victoria only'],
            ['Tuesday 2 November', 'Melbourne Cup Day', 'No, Victoria only'],
            ['Monday 27 and Tuesday 28 December', 'Additional days for Christmas Day and Boxing Day', 'Yes, in most states']
          ]
        },
        sources: [
          { href: 'https://business.vic.gov.au/business-information/public-holidays/victorian-public-holidays-2027', text: 'Business Victoria: Victorian public holidays 2027' },
          { href: 'https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays', text: 'Fair Work Ombudsman: 2027 public holidays' }
        ]
      },
      {
        id: 'victoria-no-state-sales-tax',
        h2: 'No Victorian sales tax on top of GST',
        content: `Founders who have sold in the US or Canada sometimes expect a state rate on top of the national one. Australia does not work that way for online retail. GST is a single national tax at 10 percent, and a Melbourne brand charges the same GST on an order to Perth as on an order to Fitzroy.

So a Melbourne brand needs one AUD price list and one break-even ROAS for the whole country. The GST math, the rule on showing a total price and the thresholds for overseas sellers are on the Australia page at /locations/australia.`,
        sources: [
          { href: 'https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/gst-for-non-resident-businesses/how-australian-gst-works', text: 'ATO: How Australian GST works' }
        ]
      },
      {
        id: 'melbourne-delivery',
        h2: 'Delivery from a Melbourne warehouse',
        content: `Where your stock sits decides what your ads can promise. Australia Post publishes its own estimates, which we checked on 7 December 2026. Parcel Post is listed at 2 to 4 business days within the same state and 3 to 6 business days interstate. Express Post is listed at 1 to 2 or more business days within the same state and 1 to 3 or more interstate. Its next business day network runs between capital cities, with exclusions such as Darwin, and for Perth only into the CBD.

For a Melbourne brand, that means a customer in Victoria and a customer in Western Australia get very different experiences from the same ad. We handle it in three ways.`,
        list: [
          'Delivery wording in ads uses your carrier\'s published range, not its best case',
          'Victorian and interstate delivery estimates shown separately on the product page when they differ a lot',
          'Refund and "where is my order" rates tracked by state, next to ad results'
        ],
        sources: [
          { href: 'https://auspost.com.au/business/shipping/speeds-and-coverage', text: 'Australia Post: Delivery speeds and coverage for business' }
        ]
      },
      {
        id: 'melbourne-working-day',
        h2: 'What our working day looks like on a Melbourne clock',
        content: `It helps to see our hours in your time. In December, with the gap at 16 hours, a New York day of 9am to 5pm runs from 1am to 9am in Melbourne. You arrive at work as we finish. The report is already written, and the live call can happen in that last hour.

From April to early October the gap is 14 hours. The same New York day runs from 11pm to 7am in Melbourne. We finish before most Melbourne teams start, so the weekly call moves to the end of our day, at 5pm or 6pm New York time, which is 7am or 8am for you.

Your working day is our evening and night. Messages you send at 10am arrive after our office has closed, and they are answered first thing in our morning, which is the middle of your night. In practice a question asked on Tuesday in Melbourne has a written answer waiting on Wednesday morning. If you need a same-day answer during a sale, tell us before the sale starts, so we can plan cover for those hours.`
      },
      {
        id: 'melbourne-engagement',
        h2: 'Starting from Melbourne',
        content: `The first step is a free Brand Growth Audit with Gaurav Kapoor on video. It is booked for your morning, which is our late afternoon the day before. After that the work runs in four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

One habit makes the time gap easy. Anything that needs your approval, such as new creative or an offer, is sent a full day ahead. Then a launch never waits on a reply that is asleep.

We work with brands spending at least $10K to $20K a month on ads, or the AUD equivalent. Pricing is quoted after the audit. We have no published result from a Melbourne or Australian brand, so the proof below is agency-wide.`
      }
    ],
    proof: [
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS', note: 'Skincare, agency-wide result, not an Australian client', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Melbourne?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings in Melbourne or anywhere in Australia. Melbourne brands work with us remotely, with a written report each morning and a weekly video call. If in-person meetings matter to you, choose a local agency.'
      },
      {
        question: 'What time would our weekly call be in Melbourne?',
        answer: 'In your morning. Melbourne is 14 to 16 hours ahead of New York depending on the time of year. A 5pm New York call is 9am the next day in Melbourne in December, 8am in late March and October, and 7am from April to early October. We adjust the slot when either city changes its clocks.'
      },
      {
        question: 'Do you have results from Melbourne or Victorian brands?',
        answer: 'No. We have no published result from a Melbourne brand, a Victorian brand or any Australian brand yet. Our proof is agency-wide: $50M+ in Meta ad spend managed, 30 to 50+ new ad creatives a month, and a published skincare case of $146,184 in 27 days at 3.64x ROAS. We will not present those as Australian results.'
      },
      {
        question: 'Is there a Victorian sales tax as well as GST?',
        answer: 'Not on ordinary online retail sales. GST is a national tax at 10 percent and applies the same way in every state, so a Melbourne brand uses one AUD price list for the whole country. Details are on our Australia page. This is general information, not tax advice, so check your own position with an accountant.'
      },
      {
        question: 'How do Melbourne Cup Day and the AFL Grand Final holiday affect ads?',
        answer: 'They are Victorian public holidays, so your team and warehouse may be off while customers in other states expect normal dispatch. Melbourne Cup Day is Tuesday 2 November 2027, about three weeks before Black Friday. The 2027 Grand Final Friday date is not confirmed yet. We agree offers and last dispatch times for both in advance.'
      }
    ],
    related: ['/locations/australia', '/locations/sydney', '/locations', '/creative-strategy-agency', '/meta-ads-agency', '/bfcm-ads-management', '/tools/mer-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit in your morning',
      text: 'Meet Gaurav on a video call in the Melbourne morning. We review your ad account, creative, store and delivery promise, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Melbourne and Victoria'
  }
];
