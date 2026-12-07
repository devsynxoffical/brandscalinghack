// International location pages, batch 3 (7 December 2026): United Arab Emirates (country) and Dubai (city).
// Brand Scaling has one office, in New York. These pages say so plainly. No UAE client result exists, so proof is agency-wide.
// Local facts were checked on 7 December 2026 and each section lists its sources.

export default [
  {
    path: '/locations/united-arab-emirates',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency uae',
    location: { region: 'United Arab Emirates', country: 'AE' },
    published: '2026-12-07',
    updated: '2026-12-07',
    titleTag: 'Ecommerce Marketing Agency UAE | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency UAE brands can hire remotely from New York: Meta, TikTok and Shopify growth, in English, built for 5% VAT, AED and Ramadan.',
    h1: 'Ecommerce Marketing Agency UAE: Paid Growth for DTC Brands in the Emirates',
    eyebrow: 'United Arab Emirates',
    quickAnswer: {
      question: 'Can a New York agency run ecommerce marketing for a UAE brand?',
      answer: 'Yes, with clear limits. Brand Scaling works remotely from New York, in English only, and has no UAE office or published UAE result yet. We run Meta, TikTok and Google ads, Shopify CRO and Klaviyo retention, set up for AED pricing, 5 percent VAT, the federal data protection law and a calendar built around Ramadan and White Friday.'
    },
    intro: `If you are looking for an ecommerce marketing agency UAE founders can work with on paid growth, start with the facts. Brand Scaling has one office: 27 W 24th Street, Suite 702, New York. We have no office, team or meetings in the United Arab Emirates. All work is remote, and all of it is in English.

We have no published result from a UAE brand yet, so every number on this page is agency-wide. What follows is what changes when an account sells to buyers in the Emirates: tax and pricing, privacy, the working week and the sales calendar. Tax and privacy points here are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'time-and-working-week',
        h2: 'Time difference and the UAE working week',
        content: `The UAE keeps Gulf Standard Time, four hours ahead of UTC, all year. It does not change its clocks. New York does, so the gap moves: the UAE is nine hours ahead of New York in winter and eight hours ahead when New York is on daylight saving time.

The working week lines up with ours. Since 1 January 2022 the federal government has worked Monday to Thursday plus a half day on Friday, with Saturday and Sunday as the weekend. Private companies can set their own days, and many follow the same pattern. So we share four full working days and a short Friday.

The honest picture: our morning is your evening. Live calls happen at the end of your day, and most other work is written and asynchronous. The Dubai page shows how a week runs hour by hour.`,
        sources: [
          { href: 'https://www.timeanddate.com/time/zone/united-arab-emirates', text: 'timeanddate.com: time zone in the United Arab Emirates' },
          { href: 'https://u.ae/en/information-and-services/jobs/working-in-uae-government-sector/working-hours-in-the-public-sector', text: 'UAE Government portal: working hours in the public sector' }
        ]
      },
      {
        id: 'vat-aed-pricing',
        h2: 'AED pricing and 5 percent VAT',
        content: `VAT has applied across the UAE since 1 January 2018, at a standard rate of 5 percent (checked on 7 December 2026). The Federal Tax Authority has said that prices shown to consumers must include VAT, so the price in the ad and on the product page is the price the buyer pays.

The margin effect is smaller than in Europe but still real. A product priced at AED 105 carries AED 5 of VAT, so the business keeps AED 100 before product cost, shipping and ad spend. We build break-even ROAS on the figure after VAT, because the purchase value sent to Meta usually includes it.

The Ministry of Finance says a business must register for VAT when its taxable supplies and imports pass AED 375,000. Registration rules for sellers based outside the UAE differ, so a US brand should confirm its own position with a tax adviser.

Currency is simple for an American team. The dirham is pegged to the US dollar, and the Central Bank of the UAE publishes the rate at AED 3.6725 to the dollar. Reporting in USD and AED therefore stays consistent month to month.`,
        table: {
          headers: ['Point', 'United Arab Emirates', 'Checked on 7 December 2026 with'],
          rows: [
            ['VAT standard rate', '5 percent, since 1 January 2018', 'UAE Ministry of Finance'],
            ['Consumer prices', 'Displayed inclusive of VAT', 'Federal Tax Authority statement, via WAM'],
            ['Mandatory VAT registration', 'Taxable supplies and imports above AED 375,000', 'UAE Ministry of Finance'],
            ['Currency', 'UAE dirham (AED), AED 3.6725 to the US dollar', 'Central Bank of the UAE'],
            ['Time zone', 'UTC+4 all year, 8 or 9 hours ahead of New York', 'timeanddate.com']
          ]
        },
        sources: [
          { href: 'https://mof.gov.ae/en/public-finance/tax/vat/', text: 'UAE Ministry of Finance: Value Added Tax' },
          { href: 'https://www.wam.ae/en/article/hszr6ptm-fta-businesses-must-display-prices-inclusive-vat', text: 'WAM (Emirates News Agency): FTA says businesses must display VAT inclusive prices' },
          { href: 'https://centralbank.ae/media/s1hdr5ms/fx_sep26_en.pdf', text: 'Central Bank of the UAE: published exchange rates, September 2026' },
          { href: 'https://taxsummaries.pwc.com/united-arab-emirates/corporate/other-taxes', text: 'PwC Worldwide Tax Summaries: United Arab Emirates, other taxes' }
        ]
      },
      {
        id: 'data-protection',
        h2: 'The federal data protection law and tracking',
        content: `The UAE has a federal privacy law: Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data, often called the PDPL. The UAE Government portal says it came into force on 2 January 2022. A separate decree set up the UAE Data Office as the federal regulator. Two financial free zones, DIFC in Dubai and ADGM in Abu Dhabi, have their own data protection laws instead.

Legal summaries of the PDPL describe consent as the default basis for processing personal data, with listed exceptions, and say the law can reach businesses outside the UAE that process the data of people who live there. That matters for a US brand running pixels and email flows for UAE buyers.

Our part is the marketing setup, not the legal sign-off. In the Foundation phase we set up the Conversions API next to your consent tool, keep email and SMS sign-up wording clear, and judge the account on blended Shopify revenue, so a gap in platform tracking is not read as a drop in sales. Your own counsel should confirm what the law requires of your business.`,
        sources: [
          { href: 'https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws', text: 'UAE Government portal: data protection laws' },
          { href: 'https://uaelegislation.gov.ae/en/legislations/1972/download', text: 'UAE Legislation portal: Federal Decree-Law No. 45 of 2021 (text)' },
          { href: 'https://www.dlapiperdataprotection.com/?t=law&c=AE', text: 'DLA Piper Data Protection Laws of the World: UAE' }
        ]
      },
      {
        id: 'national-calendar',
        h2: 'The national sales calendar: Ramadan, Eid and White Friday',
        content: `The UAE year does not peak where the American year does, and the biggest dates move. Ramadan and the two Eid holidays follow the Islamic lunar calendar, so they fall about ten or eleven days earlier each year and are confirmed by moon sighting. UAE press reports of astronomical calculations put the start of Ramadan 2027 around 8 February, with Eid Al Fitr around 9 to 11 March and Eid Al Adha around 18 May. Treat those as expected dates, not fixed ones.

November has its own name. Amazon.ae calls its event the White Friday Sale, and in 2026 it ran from 19 to 30 November. Noon runs a rival event called Yellow Friday. Eid Al Etihad, the national day, follows on 2 and 3 December.

For planning, this means two things. First, the calendar has to be rebuilt every year, because a Ramadan plan copied from last year will be about ten days late. Second, the year has more than one peak. A UAE account can have a Ramadan and Eid season in the first half of the year and a White Friday season in November, each with its own offer, creative and budget. We plan each of these in advance, with offers that are ready before the date is confirmed.`,
        list: [
          'Ramadan: expected to start around 8 February 2027, subject to moon sighting',
          'Eid Al Fitr: expected around 9 to 11 March 2027',
          'Eid Al Adha: expected around 18 May 2027',
          'White Friday: late November, 19 to 30 November in 2026 on Amazon.ae',
          'Eid Al Etihad (national day): 2 and 3 December'
        ],
        sources: [
          { href: 'https://u.ae/information-and-services/public-holidays-and-religious-affairs/public-holidays', text: 'UAE Government portal: public holidays' },
          { href: 'https://gulfnews.com/living-in-uae/ask-us/uae-public-holidays-2027-1.500638729', text: 'Gulf News: UAE public holidays 2027, expected dates' },
          { href: 'https://www.khaleejtimes.com/uae/uae-holidays-2027-possible-6-day-break-multiple-long-weekends-expected', text: 'Khaleej Times: UAE holidays 2027, expected dates' },
          { href: 'https://gulfnews.com/uae/amazonaes-white-friday-sale-epic-deals-savings-fast-delivery-and-ai-powered-shopping-1.500754566', text: 'Gulf News: Amazon.ae White Friday Sale, 19 to 30 November 2026' }
        ]
      },
      {
        id: 'english-only',
        h2: 'Language: we work in English only',
        content: `Our strategy, ad copy, landing pages, emails and reports are written in English. We do not write Arabic copy and we will not claim to. If your brand needs Arabic ads, an Arabic storefront or Arabic customer emails, that copy needs a native writer or reviewer on your side. We can brief it, structure the tests and run the campaigns, but a native speaker has to own the words.

In practice this suits brands whose UAE buyers already shop in English, and US brands testing the market with English creative first. If Arabic is central to your audience, tell us in the audit and we will say honestly whether we are the right fit.

The same applies to cultural review. Creative for Ramadan and Eid should be checked by someone who knows the market from the inside, and that person should be on your team or hired by you. We bring the testing method, the media buying and the numbers.`
      },
      {
        id: 'how-we-work-uae',
        h2: 'How a UAE engagement runs',
        content: `Every engagement starts with a free Brand Growth Audit with Gaurav over video, covering your ad account, creative, store and unit economics. The four phases are the same as for any client: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

Pricing is quoted after the audit. Most brands we work with already spend at least $10K to $20K a month on ads, which is roughly AED 37,000 to AED 73,000 at the pegged rate. If your brand is based in Dubai, the Dubai page covers the city's own calendar, licensing context and delivery expectations.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide. No UAE result published yet', href: '/meta-ads-agency' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend', note: 'Full-year DTC case study, not a UAE brand', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in the UAE?',
        answer: 'No. Our only office is in New York, at 27 W 24th Street, Suite 702. We have no office, team or in-person meetings in Dubai, Abu Dhabi or anywhere else in the Emirates. We work with UAE brands remotely over video and written updates, and we would rather say that plainly than imply a local presence.'
      },
      {
        question: 'Have you worked with UAE ecommerce brands before?',
        answer: 'We have no published result from a UAE brand yet, and we will not invent one. The proof on this page is agency-wide: more than $50M in Meta ad spend managed, and case studies such as $2.3M in sales at 11.6x ROAS. Ask us in the audit which published case is closest to your category.'
      },
      {
        question: 'Do you write ads in Arabic?',
        answer: 'No. We work in English only, and that covers strategy, ad copy, landing pages, email and reporting. If you need Arabic creative, it should come from a native writer or reviewer on your side. We can brief the angles, set up the tests and manage the campaigns, but we do not claim Arabic copywriting ability.'
      },
      {
        question: 'How does 5 percent VAT change our ROAS targets?',
        answer: 'UAE consumer prices include VAT, so the purchase value your store reports to Meta usually includes tax you do not keep. On a price of AED 105, AED 5 is VAT. We calculate break-even ROAS on revenue after VAT, shipping and product cost. This is general information, not tax advice, so confirm details with your accountant.'
      },
      {
        question: 'When should a UAE brand start planning Ramadan campaigns?',
        answer: 'Early, because the dates move. Ramadan follows the lunar calendar and is expected to begin around 8 February 2027, subject to moon sighting. We would want offers, creative and landing pages ready weeks before that, with a separate plan for the Eid Al Fitr holiday that follows, expected around 9 to 11 March 2027.'
      }
    ],
    related: ['/locations', '/locations/dubai', '/locations/united-kingdom', '/locations/new-york', '/meta-ads-agency', '/creative-strategy-agency', '/shopify-marketing-agency'],
    cta: {
      heading: 'Book a free Brand Growth Audit',
      text: 'Meet Gaurav on a video call at the end of your working day. We review your ad account, creative, store and margins after VAT, in English, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in the United Arab Emirates'
  },
  {
    path: '/locations/dubai',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency dubai',
    location: { city: 'Dubai', region: 'Dubai', country: 'AE' },
    published: '2026-12-07',
    updated: '2026-12-07',
    titleTag: 'Ecommerce Marketing Agency Dubai | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Dubai brands can hire remotely from New York: paid ads and Shopify growth planned around Dubai Shopping Festival and delivery.',
    h1: 'Ecommerce Marketing Agency Dubai: Remote Paid Growth from New York',
    eyebrow: 'Dubai, United Arab Emirates',
    quickAnswer: {
      question: 'How does a New York ecommerce marketing agency work with a Dubai brand?',
      answer: 'Remotely, and mostly in writing. Dubai is eight or nine hours ahead of New York, so live calls happen in the Dubai evening and reports arrive before your next morning. Brand Scaling has no Dubai office and no published Dubai result yet. We plan around Dubai Shopping Festival, same-day delivery expectations and your licence setup.'
    },
    intro: `If you are searching for an ecommerce marketing agency Dubai brands can trust with ad spend, you should know where we are. Brand Scaling is in New York, at 27 W 24th Street, Suite 702. We have no office, no staff and no meetings in Dubai. We work in English, remotely, and we have no published result from a Dubai or UAE brand yet.

This page covers what is specific to Dubai: how a working week runs across the time gap, the city's own retail calendar, the mainland and free zone question, and delivery. National rules such as VAT and the data protection law are on our UAE page. Nothing here is legal or tax advice.`,
    sections: [
      {
        id: 'dubai-new-york-week',
        h2: 'How a week runs between Dubai and New York',
        content: `Dubai is nine hours ahead of New York from early November to mid March, and eight hours ahead for the rest of the year, because New York changes its clocks and Dubai does not. A 9am call in New York is 6pm in Dubai in winter and 5pm in summer. That is the live window, and it is narrow.

So we design the engagement around writing. You get one live call a week at the end of your day. Reports, creative for review and questions arrive overnight, ready when you start. Your replies during the Dubai day are waiting for us at 9am. Dubai government offices close at midday on Friday, and many private teams finish early too, so we keep Friday free of calls and deadlines.

One advantage is real: budget checks and launches that we do in the New York afternoon happen while Dubai sleeps, so changes are live before your morning traffic.

The limit is just as real. If something breaks in your store at 10am in Dubai, it is 1am or 2am in New York. We agree in the Foundation phase what your team can pause or change without us, and we set account rules and alerts so a problem does not wait eight hours for a reply.`,
        table: {
          headers: ['New York time', 'Dubai time, November to mid March', 'Dubai time, mid March to early November', 'What happens'],
          rows: [
            ['9:00am', '6:00pm', '5:00pm', 'Weekly live call, Monday to Thursday'],
            ['10:00am to 12:00pm', '7:00pm to 9:00pm', '6:00pm to 8:00pm', 'Messages answered live if your team is still online'],
            ['1:00pm to 6:00pm', '10:00pm to 3:00am', '9:00pm to 2:00am', 'Launches, budget changes and reports, done while Dubai sleeps'],
            ['Overnight', '9:00am to 5:00pm', '9:00am to 5:00pm', 'Your team reviews and replies in writing']
          ]
        },
        sources: [
          { href: 'https://www.timeanddate.com/time/zone/united-arab-emirates/dubai', text: 'timeanddate.com: time zone in Dubai' },
          { href: 'https://www.mediaoffice.ae/en/news/2021/December/07-12/The-changes-to-the-working-week-system', text: 'Government of Dubai Media Office: changes to the working week system' }
        ]
      },
      {
        id: 'dubai-retail-calendar',
        h2: 'Dubai Shopping Festival and the city retail calendar',
        content: `Dubai has a retail calendar of its own, run by Dubai Festivals and Retail Establishment (DFRE), part of the Dubai Department of Economy and Tourism. The headline event is Dubai Shopping Festival. Its 32nd edition runs for 45 days, from 4 December 2026 to 17 January 2027 (checked on 7 December 2026), so it is live as this page is published.

For an online brand that changes December. In the US, demand drops after Cyber Monday and returns for a short post-Christmas sale. In Dubai, a citywide festival keeps shoppers in a buying mood through mid January. We would rather hold budget and fresh creative for that stretch than spend everything in late November. Your offers also compete with mall promotions and prize draws across the city, so a plain discount code is rarely enough. The offer, the delivery promise and the creative all need to give a reason to buy online this week.

DFRE has also published its 2027 retail calendar, reported as 19 festivals and events. Reported dates include a new Electronics Festival in April 2027, Eid in Dubai from 13 to 23 May 2027 around Eid Al Adha, and Eid Al Etihad celebrations from 29 November to 3 December 2027. Dubai Summer Surprises fills the quiet summer months. Dates can change, so we confirm each one with the organiser before building a campaign around it.`,
        list: [
          'Dubai Shopping Festival, 32nd edition: 4 December 2026 to 17 January 2027',
          'Electronics Festival: 10 days in April 2027 (new for 2027)',
          'Eid in Dubai, Eid Al Adha: 13 to 23 May 2027',
          'Dubai Summer Surprises: summer, dates to confirm with the organiser',
          'Eid Al Etihad celebrations: 29 November to 3 December 2027'
        ],
        sources: [
          { href: 'https://www.wam.ae/en/article/c36ot7t-dubai-shopping-festival-launch-32nd-edition-4th', text: 'WAM (Emirates News Agency): Dubai Shopping Festival to launch 32nd edition on 4 December' },
          { href: 'https://www.wam.ae/en/article/c3kz7md-dubai-unveils-its-2027-retail-calendar', text: 'WAM (Emirates News Agency): Dubai unveils its 2027 Retail Calendar' },
          { href: 'https://www.dubaidet.gov.ae/en/newsroom/press-releases/31st-edition-of-dubai-shopping-festival', text: 'Dubai Department of Economy and Tourism: Dubai Shopping Festival press release (organiser)' }
        ]
      },
      {
        id: 'mainland-free-zone',
        h2: 'Mainland or free zone: why we ask in the audit',
        content: `Dubai businesses are licensed in one of two ways. A mainland licence comes from the Dubai Department of Economy and Tourism. A free zone licence comes from the authority of that zone, under its own rules. Dubai CommerCity is a free zone built for ecommerce, and the UAE Government portal lists it among the ecommerce licence options.

We are not a company formation adviser and this is general context only. We ask because the setup shapes the marketing plan. Published guidance from free zones says a free zone company generally cannot sell straight to mainland consumers without a distributor or a similar arrangement, while a mainland licence allows direct sales across the Emirates. That affects which buyers your ads can target profitably, where stock sits and how fast it arrives.

Tell us in the audit how you are licensed and where you ship from. We build the geographic targeting and the delivery promise around that, and we leave licensing questions to your own advisers.`,
        sources: [
          { href: 'https://u.ae/en/information-and-services/business/ecommerce', text: 'UAE Government portal: ecommerce licences and options' },
          { href: 'https://dmcc.ae/blog/how-to-start-an-e-commerce-business-in-dubai', text: 'DMCC (Dubai free zone authority): how to start an ecommerce business in Dubai' }
        ]
      },
      {
        id: 'delivery-and-customs',
        h2: 'Delivery speed and shipping into Dubai',
        content: `Dubai shoppers are used to fast delivery. Local press and courier companies describe same-day delivery as a normal expectation in the city, with next-day common for the rest of the country. An ad can win the click and still lose the order if checkout shows a week of shipping.

For a Dubai brand with local stock, we put the delivery promise in the creative and on the product page, and we check that it holds in peak weeks such as White Friday and Dubai Shopping Festival. The promise in the ad should be the one your carrier can keep on the busiest day, not the best day. Late orders show up later as refunds and weak repeat purchase, which is why we track repeat rate next to ROAS.

For a US brand shipping in, one rule changed this year. Dubai Customs Notice 16/2026 exempts cross-border ecommerce goods valued at AED 1,000 or less from customs duty, from 3 August 2026 (checked on 7 December 2026). The earlier limit was AED 300. Tobacco, nicotine and alcohol products are excluded. The notice covers customs duty only, so confirm VAT and other charges with your carrier or customs broker before you promise a landed price.`,
        sources: [
          { href: 'https://www.dubaicustoms.gov.ae/en/PoliciesAndNotices/Notices/CN16_2026.pdf', text: 'Dubai Customs: Customs Notice 16/2026' },
          { href: 'https://www.khaleejtimes.com/business/dubai-customs-exempt-goods-import-duty-amendments', text: 'Khaleej Times: Dubai Customs exempts goods worth up to Dh1,000 from import duty' },
          { href: 'https://www.khaleejtimes.com/business-technology-review/uae-retail-revolution-same-day-delivery-is-the-new-standard', text: 'Khaleej Times: same-day delivery is the new standard in UAE retail' }
        ]
      },
      {
        id: 'how-we-work-dubai',
        h2: 'What we do for a Dubai brand, and what we do not',
        content: `We run Meta, TikTok and Google ads, produce 30 to 50+ new ad creatives a month, and work on Shopify conversion rate and Klaviyo retention. Every engagement starts with a free Brand Growth Audit with Gaurav over video, then follows four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90. Pricing is quoted after the audit, and most brands we work with spend at least $10K to $20K a month on ads.

What we do not do: meet in person in Dubai, write Arabic copy, or advise on licensing, tax or customs. Arabic creative needs a native writer or reviewer on your side.

For VAT, AED pricing, the federal data protection law and the Ramadan and Eid calendar, see our UAE page. Those rules are national and we have not repeated them here.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide. No Dubai result published yet', href: '/meta-ads-agency' },
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS', note: 'Skincare case study, not a Dubai brand', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Dubai?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York. We have no Dubai office, no staff in the city and we do not hold in-person meetings there. Work with Dubai brands is fully remote, with one live video call a week in the Dubai evening and written updates in between.'
      },
      {
        question: 'What time would our weekly call be in Dubai?',
        answer: 'Usually 6pm Dubai time from early November to mid March, and 5pm for the rest of the year, which is 9am in New York. Dubai does not change its clocks and New York does, so the slot moves by an hour twice a year. We avoid Fridays because many Dubai teams finish early.'
      },
      {
        question: 'Have you run campaigns for Dubai Shopping Festival before?',
        answer: 'No, and we have no published Dubai or UAE result yet. What we bring is the planning method we use for long sale periods such as Black Friday through Christmas: offers staged in advance, fresh creative each week and budgets tied to margin. The 32nd festival runs from 4 December 2026 to 17 January 2027.'
      },
      {
        question: 'Does it matter if our company is in a free zone?',
        answer: 'It matters for the marketing plan. Free zone and mainland companies are licensed by different bodies, and published free zone guidance says a free zone company generally needs a distributor or similar route to sell to mainland consumers. That affects targeting and delivery. We are not licensing advisers, so check your own position with a qualified adviser.'
      },
      {
        question: 'Can a US brand test Dubai before setting up locally?',
        answer: 'Often yes, with care. Dubai Customs Notice 16/2026 exempts cross-border ecommerce goods worth AED 1,000 or less from customs duty, as checked on 7 December 2026, but VAT and carrier charges are separate. We would start with a small English-language test campaign, an honest delivery time in the ad, and a landed price confirmed by your carrier.'
      }
    ],
    related: ['/locations/united-arab-emirates', '/locations', '/locations/new-york', '/locations/london', '/meta-ads-agency', '/creative-strategy-agency', '/tiktok-ads-agency'],
    cta: {
      heading: 'Book a free Brand Growth Audit from Dubai',
      text: 'Meet Gaurav on a video call at 5pm or 6pm Dubai time. We review your ad account, creative, store and delivery promise, in English, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Dubai'
  }
];
