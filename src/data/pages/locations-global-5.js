// US city location pages, phase 2 (11 December 2026): San Francisco, San Diego and Chicago.
// Brand Scaling has one office, in New York. These pages say so plainly. No client result exists for any of these cities, so proof is agency-wide.
// Local facts were checked on 11 December 2026 and each section lists its sources. State rules live on /locations/california and /locations/illinois.

const CDTFA_RATES = { href: 'https://cdtfa.ca.gov/taxes-and-fees/rates.aspx', text: 'CDTFA: California City and County Sales and Use Tax Rates (effective 1 October 2026)' };
const CDTFA_INFO = { href: 'https://www.cdtfa.ca.gov/taxes-and-fees/sales-use-tax-rates.htm', text: 'CDTFA: California city and county sales and use tax rate information and address lookup' };
const NIST_DST = { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' };
const DOT_TIME = { href: 'https://www.transportation.gov/regulations/time-act', text: 'US Department of Transportation: Uniform Time Act' };
const ECFR_ZONES = { href: 'https://www.ecfr.gov/current/title-49/subtitle-A/part-71', text: 'eCFR: 49 CFR Part 71, Standard Time Zone Boundaries' };

const PROOF = [
  { value: '$50M+', label: 'Meta ad spend managed', note: 'Agency-wide, all markets', href: '/meta-ads-agency' },
  { value: '11.6x', label: 'ROAS on $200K Meta spend', note: '$2.3M in sales over a full year, DTC brand', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
  { value: '$146,184', label: 'Sales in 27 days at 3.64x ROAS', note: 'Skincare brand', href: '/cases/skincare-case-study-146184-in-27-days' }
];

export default [
  {
    path: '/locations/san-francisco',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency san francisco',
    location: { city: 'San Francisco', region: 'California', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency San Francisco | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency San Francisco brands work with remotely from New York: six shared hours a day, the 8.625% city sales tax and a free audit.',
    h1: 'Ecommerce Marketing Agency San Francisco: Paid Growth Run From New York',
    eyebrow: 'San Francisco',
    quickAnswer: {
      question: 'Is Brand Scaling an ecommerce marketing agency in San Francisco?',
      answer: 'No. Brand Scaling is a New York agency with no San Francisco office or team. We work with San Francisco DTC brands remotely. New York is three hours ahead of Pacific time all year, so the two working days share about six hours. We run Meta and TikTok ads, creative and Shopify conversion work.'
    },
    intro: `If you are looking for an ecommerce marketing agency San Francisco founders can visit in person, we are not that. Brand Scaling's only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, no staff and no meetings in San Francisco or anywhere in California. The work is done remotely from New York, over video and shared dashboards.

This page covers what that means in practice for a brand based in San Francisco: which hours of the day we share, what the city's combined sales tax rate is today, and how an engagement starts. State rules, such as California's privacy law and its threshold for remote sellers, are on our California page. Tax and privacy points here are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'san-francisco-hours',
        h2: 'Three hours apart, every week of the year',
        content: `San Francisco is in the Pacific time zone. New York is in the Eastern time zone, three hours ahead. Both cities move their clocks on the same federal dates, the second Sunday in March and the first Sunday in November. In 2027 those are 14 March and 7 November. So the gap never changes: it is three hours in every week of the year. Checked on 11 December 2026.

If both teams keep a 9am to 6pm day, the shared window is 9am to 3pm in San Francisco. That is six hours, and it sits in your morning and early afternoon. We put the weekly call, creative reviews and budget decisions in that window.

The gap also works in your favor. New York starts three hours before you do. Overnight results are read, and routine account changes are made, before your day begins.`,
        table: {
          headers: ['New York time', 'San Francisco time', 'What fits'],
          rows: [
            ['9am to 12pm', '6am to 9am', 'Our morning: reporting and account checks before you start'],
            ['12pm to 6pm', '9am to 3pm', 'Shared hours: calls, creative reviews, approvals'],
            ['6pm to 9pm', '3pm to 6pm', 'Your afternoon: requests are picked up the next New York morning']
          ]
        },
        sources: [NIST_DST, DOT_TIME, ECFR_ZONES]
      },
      {
        id: 'san-francisco-sales-tax',
        h2: 'San Francisco sales tax: 8.625% today',
        content: `The combined sales and use tax rate in San Francisco is 8.625%. That is the figure in the California Department of Tax and Fee Administration (CDTFA) rate table that took effect on 1 October 2026, checked on 11 December 2026. It is made up of California's 7.25% statewide base rate plus 1.375% in local district taxes.

San Francisco is a combined city and county, so the same rate applies across the whole city. That is simpler than most of California, where the rate can change from one city to the next inside a single county.

One change is on the way. In November 2026, Bay Area voters backed a Regional Transit Measure. News reports say it adds a 1% sales tax in San Francisco for 14 years, starting on 1 April 2027. We could not open CDTFA's own notice for that change today, so treat the date as reported, not confirmed, and check the CDTFA rate page before April.

We do not file or calculate sales tax. That is a job for your accountant and your Shopify tax settings. We care about it for one reason: the price in an ad is the pre-tax price, and the total a San Francisco shopper sees at checkout is higher. Offers and free shipping thresholds should be planned with the full checkout total in mind.`,
        list: [
          'Combined rate in San Francisco: 8.625% (CDTFA table effective 1 October 2026)',
          'Statewide base rate inside that figure: 7.25%',
          'District taxes inside that figure: 1.375%',
          'Reported change: a further 1% from 1 April 2027, after the November 2026 Regional Transit Measure'
        ],
        sources: [
          CDTFA_RATES,
          CDTFA_INFO,
          { href: 'https://www.kqed.org/elections/results/california/regional-measure-rtm', text: 'KQED: Regional Transit Measure results, November 2026' },
          { href: 'https://www.paloaltoonline.com/transportation/2026/11/18/public-transit-sales-tax-poised-to-pass-preventing-regional-service-cuts/', text: 'Palo Alto Online: transit sales tax to begin 1 April 2027 (18 November 2026)' }
        ]
      },
      {
        id: 'san-francisco-services',
        h2: 'What we run for a San Francisco brand',
        content: `We are a paid growth agency for DTC brands. Everything below is done remotely, and none of it needs us in the same city as you.`,
        list: [
          'Meta ads on Facebook and Instagram, usually the main acquisition channel',
          'TikTok ads and TikTok Shop for products that demonstrate well on video',
          'Ad creative: 30 to 50+ new creatives a month',
          'Shopify conversion work on product pages, offers and checkout',
          'Google Shopping and Klaviyo email where they pay back'
        ]
      },
      {
        id: 'san-francisco-fit',
        h2: 'Who this is for, and how it starts',
        content: `We work with brands that already spend at least $10K to $20K a month on ads. Below that level there is rarely enough data to test creative at the pace we work at.

Pricing is quoted after a free Brand Growth Audit. In the audit we review your ad account, creative, store and unit economics over video, and tell you what we would fix first. After that the work runs in four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90, and Scale from day 90.`
      },
      {
        id: 'san-francisco-proof',
        h2: 'Results: none from San Francisco yet',
        content: `We have no published result from a San Francisco brand, and we will not imply one. The results we can show are agency-wide. We have managed more than $50M in Meta ad spend. One DTC brand made $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year. One skincare brand made $146,184 in 27 days at 3.64x ROAS. Each links to the full case study below.`
      },
      {
        id: 'san-francisco-california',
        h2: 'California rules are on the California page',
        content: `State sales tax rules for remote sellers, California's consumer privacy law and other statewide points are covered on our California page, so we do not repeat them here. If you are comparing cities, we also have pages for Los Angeles and San Diego. The time difference is the same in all three. The local tax rate is not.`
      }
    ],
    proof: PROOF,
    faqs: [
      { question: 'Do you have an office in San Francisco?', answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or in-person meetings in San Francisco or anywhere in California. We work with San Francisco brands remotely, over video calls and shared dashboards, during the six hours our working days overlap.' },
      { question: 'What is the time difference between San Francisco and New York?', answer: 'New York is three hours ahead of San Francisco all year. Both cities change their clocks on the same dates, so the gap never shifts. A noon call in New York is 9am in San Francisco. With a 9am to 6pm day on each side, the shared window is 9am to 3pm Pacific time.' },
      { question: 'What is the sales tax rate in San Francisco?', answer: 'The combined rate is 8.625%, from the CDTFA rate table effective 1 October 2026, checked on 11 December 2026. News reports say a voter-approved transit measure adds 1% from 1 April 2027. Confirm the current rate on the CDTFA website. This is general information, not tax advice.' },
      { question: 'Have you worked with a San Francisco brand?', answer: 'We have no published result from San Francisco, so we do not claim one. Our published case studies are agency-wide. They include $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a year, and $146,184 in 27 days at 3.64x ROAS for a skincare brand.' },
      { question: 'How much does it cost to work with you from San Francisco?', answer: 'Pricing is quoted after a free Brand Growth Audit, because the scope depends on your channels, creative needs and store. Being in San Francisco does not change the price. We work with brands spending at least $10K to $20K a month on ads, and ad spend is paid directly to the platforms.' }
    ],
    related: ['/locations/california', '/locations/los-angeles', '/locations/san-diego', '/locations', '/meta-ads-agency', '/creative-strategy-agency', '/shopify-marketing-agency'],
    cta: {
      heading: 'Book a free Brand Growth Audit',
      text: 'Book a video audit with Gaurav at a time inside the 9am to 3pm Pacific window. We review your ad account, creative, store and unit economics and tell you what to fix first.'
    },
    serviceType: 'Ecommerce marketing agency for brands in San Francisco, delivered remotely from New York'
  },
  {
    path: '/locations/san-diego',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency san diego',
    location: { city: 'San Diego', region: 'California', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency San Diego | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency San Diego DTC brands can hire remotely: Meta ads, creative and Shopify CRO from New York, plus the 7.75% city sales tax.',
    h1: 'Ecommerce Marketing Agency San Diego Brands Can Work With Remotely',
    eyebrow: 'San Diego',
    quickAnswer: {
      question: 'Can a San Diego DTC brand work with Brand Scaling?',
      answer: 'Yes, remotely. Brand Scaling is based in New York and has no San Diego office, team or meetings. We run Meta and TikTok ads, ad creative and Shopify conversion work for DTC brands spending at least $10K to $20K a month on ads. Pricing is quoted after a free Brand Growth Audit over video.'
    },
    intro: `Brand Scaling is an ecommerce marketing agency San Diego brands can hire, with one thing stated up front: we are not in San Diego. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, no staff and no meetings in San Diego or anywhere else in California. Every part of the work is remote.

Two local facts shape how that works. The first is the sales tax a San Diego shopper pays at checkout, which differs from city to city inside San Diego County and is reported to be going up in 2027. The second is Pacific time, three hours behind New York. Both are set out below. Statewide rules are on our California page. Tax and privacy points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'san-diego-sales-tax',
        h2: 'What a San Diego shopper pays at checkout',
        content: `The combined sales and use tax rate in the City of San Diego is 7.75%. That figure is from the California Department of Tax and Fee Administration (CDTFA) rate table effective 1 October 2026, checked on 11 December 2026. It is California's 7.25% statewide base rate plus 0.5% in district tax.

"San Diego" on a shipping label does not always mean 7.75%. Other cities in San Diego County have added their own district taxes, and their combined rates are higher. CDTFA says rates should be looked up by street address, because tax boundaries do not follow ZIP codes.

A change has been reported for 2027. In November 2026, San Diego County voters approved Measure B, a countywide half-cent sales tax. Local news reports say it starts in spring 2027. A half-cent on top of 7.75% would make the city rate 8.25%. CDTFA had not published that new rate in the table we checked, so treat it as reported, not confirmed.

Why an ad agency raises this: the price in your ad is the pre-tax price. A shopper in San Diego sees a higher total at checkout than a shopper in a state with no sales tax. We do not set up or file tax. Your accountant and your Shopify tax settings do that. We plan offers, bundles and free shipping thresholds knowing the checkout total is higher than the ad price.`,
        table: {
          headers: ['Where the order ships', 'Combined rate', 'Status on 11 December 2026'],
          rows: [
            ['City of San Diego', '7.75%', 'In force, CDTFA table effective 1 October 2026'],
            ['City of San Diego after Measure B', '8.25%', 'Reported for spring 2027, not yet in the CDTFA table we checked'],
            ['Other cities in San Diego County', 'Varies by city', 'Look up the street address with CDTFA']
          ]
        },
        sources: [
          CDTFA_RATES,
          CDTFA_INFO,
          { href: 'https://www.10news.com/news/local-news/coalition-celebrates-passage-of-measure-b-half-cent-sales-tax-increase-approved-by-san-diego-county-voters', text: 'ABC 10News San Diego: Measure B half-cent sales tax approved by county voters' },
          { href: 'https://www.kpbs.org/news/politics/2026/10/01/measure-b-san-diego-county-health-safety-act', text: 'KPBS: Measure B, San Diego County sales tax measure explained' }
        ]
      },
      {
        id: 'san-diego-working-week',
        h2: 'A working week on Pacific time',
        content: `San Diego is on Pacific time and New York is on Eastern time, three hours ahead. Both follow the same federal daylight saving dates, so the gap is three hours all year. Checked on 11 December 2026.

Here is how a normal week is laid out around that gap.`,
        list: [
          'Before 9am Pacific: New York has been at work for three hours. Overnight numbers are already reviewed.',
          '9am to 3pm Pacific (12pm to 6pm in New York): the shared window. The weekly call, creative reviews and approvals go here.',
          'After 3pm Pacific: New York has closed. Anything you send is handled the next morning, before your day starts.',
          'Weekly: one scheduled video call and a shared reporting dashboard.',
          'In person: nothing. We do not travel to San Diego for meetings or shoots.'
        ],
        sources: [NIST_DST, ECFR_ZONES]
      },
      {
        id: 'san-diego-audit',
        h2: 'What to bring to the audit',
        content: `Every engagement starts with a free Brand Growth Audit over video. It is a working session, not a sales deck. To make it useful, have these ready:

Read access to your Meta ad account, and TikTok if you use it. Your Shopify numbers for the last 90 days: revenue, orders, conversion rate and average order value. Your product margin after cost of goods and shipping. And your current monthly ad spend. We work with brands spending at least $10K to $20K a month on ads.

After the audit you get a quote. If you go ahead, the work runs in four phases.`,
        table: {
          headers: ['Phase', 'Days', 'Focus'],
          rows: [
            ['Foundation', '1 to 14', 'Tracking, offer and landing pages'],
            ['Test', '15 to 45', 'New creative and audiences each week'],
            ['Optimize', '45 to 90', 'Budget moves to what works'],
            ['Scale', 'From day 90', 'Higher spend while efficiency holds']
          ]
        }
      },
      {
        id: 'san-diego-proof',
        h2: 'Proof, and what we cannot show',
        content: `We have no published result from a San Diego brand. Saying otherwise would be invented. What we can show is agency-wide: more than $50M in Meta ad spend managed, 30 to 50+ new ad creatives produced a month, and two published case studies. One DTC brand reached $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year. One skincare brand made $146,184 in 27 days at 3.64x ROAS.`
      },
      {
        id: 'san-diego-california',
        h2: 'Statewide rules and other California cities',
        content: `This page stays local on purpose. California's rules for remote sellers and its consumer privacy law are on our California page. We also have pages for Los Angeles and San Francisco. All three cities share Pacific time, but each has a different combined sales tax rate, so do not copy a rate from one page to another.`
      }
    ],
    proof: PROOF,
    faqs: [
      { question: 'Do you have an office in San Diego?', answer: 'No. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, employees or in-person meetings in San Diego or elsewhere in California. San Diego brands work with us remotely, with a weekly video call and a shared dashboard inside the hours both cities are at work.' },
      { question: 'What is the sales tax rate in San Diego?', answer: 'The combined rate in the City of San Diego is 7.75%, per the CDTFA table effective 1 October 2026, checked on 11 December 2026. County voters approved a half-cent increase, Measure B, reported to start in spring 2027. Other cities in the county have higher rates. This is general information, not tax advice.' },
      { question: 'When can we talk if you are in New York?', answer: 'Any time between 9am and 3pm Pacific, which is 12pm to 6pm in New York. The gap is three hours all year, because both cities change clocks on the same dates. Requests sent after 3pm Pacific are picked up the next New York morning, which is before 9am in San Diego.' },
      { question: 'Do you have case studies from San Diego brands?', answer: 'No. We have no published result from San Diego and we will not suggest one. Our case studies are agency-wide: $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year, and $146,184 in 27 days at 3.64x ROAS for a skincare brand. Both are linked on this page.' },
      { question: 'What size of San Diego brand do you take on?', answer: 'DTC brands that already spend at least $10K to $20K a month on ads. That level gives enough data to test 30 to 50+ new creatives a month. Pricing is quoted after the free Brand Growth Audit, and the work then follows four phases from Foundation in the first 14 days to Scale from day 90.' }
    ],
    related: ['/locations/california', '/locations/los-angeles', '/locations/san-francisco', '/locations', '/meta-ads-agency', '/cro-agency', '/tiktok-ads-agency'],
    cta: {
      heading: 'Book a free Brand Growth Audit',
      text: 'Pick a video slot between 9am and 3pm Pacific. Gaurav reviews your ad account, creative, store and margins with you and says what to fix first. No travel, no cost.'
    },
    serviceType: 'Ecommerce marketing agency for brands in San Diego, delivered remotely from New York'
  },
  {
    path: '/locations/chicago',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency chicago',
    location: { city: 'Chicago', region: 'Illinois', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Chicago | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Chicago DTC brands work with remotely from New York, one hour ahead. Covers the 10.5% Chicago sales tax and how we start.',
    h1: 'Ecommerce Marketing Agency Chicago: One Hour From Our New York Desk',
    eyebrow: 'Chicago',
    quickAnswer: {
      question: 'Is there an ecommerce marketing agency for Chicago DTC brands that works remotely?',
      answer: 'Brand Scaling works with Chicago DTC brands remotely from New York. We have no Chicago office or team. New York is one hour ahead of Chicago all year, so the working days overlap almost fully. We run Meta and TikTok ads, ad creative and Shopify conversion work, priced after a free audit.'
    },
    intro: `Brand Scaling is an ecommerce marketing agency Chicago brands can work with, but not one they can walk into. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, no team and no meetings in Chicago or anywhere in Illinois. We work remotely, in a time zone one hour ahead of yours.

That one hour makes Chicago one of the easier cities for us to work with. The harder local detail is sales tax. Chicago's combined rate went up on 1 August 2026 and now stands at 10.5%. This page covers both, then explains who we work with and how the first 90 days run. Illinois state rules are on our Illinois page. Tax and privacy points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'chicago-sales-tax',
        h2: 'Chicago sales tax is 10.5% since 1 August 2026',
        content: `The combined sales tax rate on general merchandise in Chicago is 10.5%. It was 10.25% until 31 July 2026.

The change came from one layer of the rate. The Illinois Department of Revenue's Informational Bulletin FY 2026-34 says the Northern Illinois Transit Authority (NITA) tax, formerly the Regional Transportation Authority tax, rose by 0.25% on 1 August 2026 in Cook, DuPage, Kane, Lake, McHenry and Will counties. In Cook County, which includes Chicago, the NITA rate on general merchandise is now 1.25%. The state rate did not change. Checked on 11 December 2026.

The department's own advice is to confirm any address in the MyTax Illinois Tax Rate Finder. Groceries, drugs and vehicles follow different rates, and we do not cover them here.`,
        table: {
          headers: ['Layer', 'Rate on general merchandise'],
          rows: [
            ['State of Illinois', '6.25%'],
            ['Cook County', '1.75%'],
            ['City of Chicago', '1.25%'],
            ['Northern Illinois Transit Authority (NITA), Cook County', '1.25%'],
            ['Combined in Chicago', '10.5%']
          ]
        },
        sources: [
          { href: 'https://tax.illinois.gov/research/publications/bulletins/fy-2026-34.html', text: 'Illinois Department of Revenue: Informational Bulletin FY 2026-34, NITA rate change effective 1 August 2026' },
          { href: 'https://tax.illinois.gov/research/news/fy-2026-34-news.html', text: 'Illinois Department of Revenue: FY 2026-34 news notice' },
          { href: 'https://civicfed.org/sites/default/files/2026-05/ChicagoConsumerTaxReport2026_0.pdf', text: 'Civic Federation: Selected Consumer Taxes in the City of Chicago, 2026 (rates before the August change)' }
        ]
      },
      {
        id: 'chicago-tax-and-ads',
        h2: 'What a double-digit tax rate means for your ads',
        content: `We are not tax advisers and we do not touch your tax setup. But a 10.5% rate matters to the marketing, and we plan for it in three places.

First, the gap between ad price and checkout total. A $60 product in an ad is $66.30 at checkout for a Chicago shopper, before shipping. Shoppers in states with no sales tax see $60. If a large share of your customers are local, your checkout drop-off will reflect that.

Second, free shipping thresholds and bundles. A threshold set just above your average order value works on the pre-tax subtotal. We check that the offer still feels fair once tax is added.

Third, reporting. Shopify can report sales with or without tax. We match ad platform revenue to Shopify net sales, so ROAS is not inflated by tax you collect and pass on.`
      },
      {
        id: 'chicago-hours',
        h2: 'One hour apart, all year',
        content: `Chicago is in the Central time zone. New York is in the Eastern time zone, one hour ahead. Both cities change clocks on the same federal dates, the second Sunday in March and the first Sunday in November, so the gap stays at one hour in every week of the year. Checked on 11 December 2026.

With a 9am to 6pm day on each side, the shared window is 9am to 5pm in Chicago. That is eight of your nine working hours. In practice this means a question asked in the morning is usually answered the same morning, and a creative review can be booked for the same day. There is no handover between time zones to manage.`,
        sources: [NIST_DST, DOT_TIME, ECFR_ZONES]
      },
      {
        id: 'chicago-fit',
        h2: 'Who we work with in Chicago',
        content: `We work with DTC brands that sell online and already advertise. The fit is usually clear from four points.`,
        list: [
          'You spend at least $10K to $20K a month on ads.',
          'Meta is, or should be, your main acquisition channel. We have managed $50M+ in Meta ad spend.',
          'You need more creative than you can make in-house. We produce 30 to 50+ new ad creatives a month.',
          'Your store is on Shopify, or you are willing to have conversion work done on it.'
        ]
      },
      {
        id: 'chicago-first-90-days',
        h2: 'The first 90 days',
        content: `It starts with a free Brand Growth Audit over video. We review the ad account, creative, store and unit economics, and you get a quote afterwards. Pricing is not published because scope varies.

Then the work runs in four phases. Foundation, days 1 to 14: tracking, offer and landing pages are fixed before budgets move. Test, days 15 to 45: new creative goes live every week. Optimize, days 45 to 90: budget shifts to the winners. Scale, from day 90: spend rises while efficiency holds.`
      },
      {
        id: 'chicago-proof',
        h2: 'No Chicago result to show, and where to read more',
        content: `We have no published result from a Chicago or Illinois brand. The proof on this page is agency-wide: $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year, and $146,184 in 27 days at 3.64x ROAS for a skincare brand.

For state-level rules, including how Illinois treats remote sellers, see our Illinois page. Our own city is covered on the New York page.`
      }
    ],
    proof: PROOF,
    faqs: [
      { question: 'Do you have an office in Chicago?', answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, staff or in-person meetings in Chicago or anywhere in Illinois. We work with Chicago brands remotely over video and shared dashboards, and New York is only one hour ahead of Chicago.' },
      { question: 'What is the sales tax rate in Chicago?', answer: 'The combined rate on general merchandise is 10.5%, checked on 11 December 2026. It rose from 10.25% on 1 August 2026, when the Northern Illinois Transit Authority tax in Cook County went up by 0.25%. Confirm any address in the MyTax Illinois Tax Rate Finder. This is general information, not tax advice.' },
      { question: 'What is the time difference between Chicago and New York?', answer: 'New York is one hour ahead of Chicago all year. Both cities change their clocks on the same dates, so the gap never moves. A 10am call in New York is 9am in Chicago. With a standard 9am to 6pm day in each city, eight hours overlap.' },
      { question: 'Have you published results for a Chicago brand?', answer: 'No. We have no published result from Chicago or Illinois and we do not claim one. Our case studies are agency-wide. They include $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year, and $146,184 in 27 days at 3.64x ROAS for a skincare brand.' },
      { question: 'How do we start working with you from Chicago?', answer: 'Book a free Brand Growth Audit over video. We review your ad account, creative, store and unit economics, then send a quote. We work with brands spending at least $10K to $20K a month on ads. The first 14 days are a Foundation phase for tracking, offer and landing pages.' }
    ],
    related: ['/locations/illinois', '/locations', '/locations/new-york', '/meta-ads-agency', '/shopify-agency', '/creative-strategy-agency', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit',
      text: 'Book a video audit with Gaurav at a time that suits Central time. We look at your ad account, creative, store and unit economics together and tell you what to fix first.'
    },
    serviceType: 'Ecommerce marketing agency for brands in Chicago, delivered remotely from New York'
  }
];
