// Location pages, global batch 4: US state pages for California, Texas, Florida, New York State and Illinois. Data only.
// Brand Scaling's only office is in New York City. Every state here, including the rest of New York State, is served remotely from that office.
// State facts (sales tax rates, remote seller thresholds, privacy laws, time zones, sales tax holidays) were checked on 11 December 2026
// and are cited in each section's sources. Plain text only, no em dashes.
export default [
  {
    path: '/locations/california',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency california',
    location: { state: 'California', region: 'California', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency California | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency California brands hire remotely from New York: Meta, TikTok and Shopify growth planned around 7.25% sales tax and the CCPA.',
    h1: 'Ecommerce Marketing Agency California: Paid Growth for DTC Brands in the State',
    eyebrow: 'California',
    quickAnswer: {
      question: 'Can a New York agency run ecommerce marketing for a California brand?',
      answer: 'Yes. Brand Scaling runs Meta, TikTok and Google ads, Shopify CRO and Klaviyo retention for California brands remotely from New York. We have no California office. Accounts are planned around the 7.25 percent statewide sales tax base, district taxes, the CCPA opt-out rules and a three-hour time gap. We have no published California result yet.'
    },
    intro: `If you are looking for an ecommerce marketing agency California brands can hire for paid growth, here are the facts first. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings anywhere in California. The work is done remotely from New York, and we have no published client result from California yet.

This page covers the state-level rules that shape a California ad account: sales tax and district taxes, the threshold for out-of-state sellers, the California Consumer Privacy Act and the time gap with New York. City detail sits on the city pages. Tax and privacy points here are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'california-sales-tax',
        h2: 'California sales tax and district taxes',
        content: `California's statewide base sales and use tax rate is 7.25 percent. The California Department of Tax and Fee Administration, the CDTFA, listed that rate on its rate page when we checked on 11 December 2026, with a table of rates effective 1 October 2026. The 7.25 percent already includes 1.25 percent of local tax.

On top of the base sit district taxes. These are voter-approved local taxes, and the CDTFA says they range from 0.10 percent to 2.00 percent per district. More than one district tax can apply at the same address, so the rate a buyer pays depends on where the order is delivered.

In the US, prices are normally shown before sales tax and the tax is added at checkout. That is different from the VAT-inclusive pricing on our UK and Germany pages. For the ad account, the point to settle is which number gets reported. We check whether the purchase value sent to Meta and Google includes tax and shipping, and we set break-even ROAS on revenue before tax.`,
        table: {
          headers: ['State fact', 'California', 'Checked on 11 December 2026 with'],
          rows: [
            ['Statewide base sales tax', '7.25 percent, including 1.25 percent local tax', 'CDTFA'],
            ['Local add-ons', 'District taxes of 0.10 to 2.00 percent per district', 'CDTFA'],
            ['Remote seller threshold', 'More than $500,000 of goods delivered into California, preceding or current calendar year', 'CDTFA'],
            ['State privacy law', 'California Consumer Privacy Act (CCPA)', 'California Privacy Protection Agency'],
            ['Time zone', 'Pacific, three hours behind New York', '49 CFR Part 71']
          ]
        },
        sources: [
          { href: 'https://cdtfa.ca.gov/taxes-and-fees/sales-use-tax-rates.htm', text: 'CDTFA: California city and county sales and use tax rates' },
          { href: 'https://cdtfa.ca.gov/industry/local-and-district-retailer-taxes/district-tax.htm', text: 'CDTFA: Local and district tax guide for retailers' }
        ]
      },
      {
        id: 'california-remote-sellers',
        h2: 'The $500,000 threshold for sellers outside California',
        content: `Brands based outside California often ask when they must start collecting California tax. The CDTFA's guidance says a retailer located outside the state must register and collect California use tax if, during the preceding or current calendar year, total combined sales of tangible personal property for delivery in California by the retailer and all persons related to it exceed $500,000. We checked this on 11 December 2026.

Two details matter for planning. First, the CDTFA counts total sales of goods toward the threshold, and that can include nontaxable sales such as sales for resale. Second, a retailer that meets the $500,000 threshold is treated as engaged in business in every district, so it collects district use tax on all orders delivered in the state, not only the base rate.

A brand with a warehouse, office or staff in California is in a different position and should already be registered. Either way, this is a question for your accountant. Our part is narrower. When a California campaign starts to scale, we flag the revenue trend early so the tax setup in Shopify is ready before the threshold is crossed, and checkout totals do not change on customers halfway through a promotion.`,
        sources: [
          { href: 'https://cdtfa.ca.gov/industry/wayfair/general-information.htm', text: 'CDTFA: Use tax collection requirements based on sales into California' }
        ]
      },
      {
        id: 'california-ccpa',
        h2: 'The CCPA and what it means for ad tracking',
        content: `California's privacy law is the California Consumer Privacy Act, the CCPA, as amended by the California Privacy Rights Act. It is enforced by the California Privacy Protection Agency and the Attorney General.

It does not apply to every store. The agency's FAQ says the CCPA applies to for-profit businesses that do business in California and meet any one of three tests: gross annual revenue of $26.625 million or more, the inflation-adjusted figure effective 1 January 2025; buying, selling or sharing the personal information of 100,000 or more California residents or households; or deriving 50 percent or more of annual revenue from selling or sharing personal information. We checked this on 11 December 2026.

The second test is the one a growing DTC brand can reach, because the count covers people whose information is shared, not only buyers. The agency also says covered businesses must treat opt-out preference signals, such as the Global Privacy Control, as a valid request to opt out of sale and sharing.

For the ad account that means some visitors are excluded from pixel-based audiences. We plan for the gap with the Conversions API configured to respect opt-outs, and we judge results on blended Shopify revenue.`,
        list: [
          'Ask counsel whether your brand meets any of the three CCPA tests',
          'Make sure your consent tool reads opt-out preference signals',
          'Judge the account on blended revenue, not platform reports alone'
        ],
        sources: [
          { href: 'https://cppa.ca.gov/faq.html', text: 'California Privacy Protection Agency: Frequently asked questions' },
          { href: 'https://oag.ca.gov/privacy/ccpa', text: 'California Attorney General: California Consumer Privacy Act' }
        ]
      },
      {
        id: 'california-time-zone',
        h2: 'Pacific Time and the working day with New York',
        content: `California is in the Pacific time zone under the federal time zone rules, and New York is in the Eastern zone. That puts California three hours behind our office. Both states change their clocks on the same federal dates, so the gap stays at three hours all year.

In practice, 9 a.m. in California is noon in New York. The shared working window runs from the start of the California day to the end of the New York day, so live calls sit in the California morning. Reports and creative for review are sent during the New York morning and are waiting when the California team logs on.

Budget changes and launches that need both sides are booked into that morning window. Anything raised later in the California afternoon is picked up the next New York morning.`,
        sources: [
          { href: 'https://www.ecfr.gov/current/title-49/subtitle-A/part-71', text: 'eCFR: 49 CFR Part 71, Standard time zone boundaries' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'california-city-pages',
        h2: 'Where the California city pages fit',
        content: `This page stays at state level. The combined sales tax rate differs from city to city, so each city page carries its own local rate and working detail. See /locations/los-angeles for Los Angeles, /locations/san-francisco for San Francisco and the Bay Area, and /locations/san-diego for San Diego. The full list of places we serve remotely is on /locations.

We do not claim a California office on any of those pages, because we do not have one.`
      },
      {
        id: 'california-engagement',
        h2: 'How a California engagement runs',
        content: `Every engagement starts with a free Brand Growth Audit with Gaurav Kapoor on a video call. We review the ad account, creative, store and unit economics. Four phases follow: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

For a California account, Foundation has three extra checks. Does the purchase value sent to the ad platforms include sales tax? Does the consent tool pass opt-outs to the pixel and the Conversions API? Is the California revenue trend close to a tax threshold your accountant should know about?

We work with brands that already spend at least $10K to $20K a month on ads. Pricing is quoted after the audit.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend', note: 'Full-year DTC case study, not a California client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in California?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no California office, no California team and we do not hold in-person meetings in the state. California brands work with us remotely, with live video calls in the California morning while New York is in its afternoon.'
      },
      {
        question: 'Have you published results for a California brand?',
        answer: 'No. We have no published result from a California client yet, and we will not imply one. The proof on this page is agency-wide: $50M+ in Meta ad spend managed, 30 to 50+ new ad creatives a month, and case studies such as $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year.'
      },
      {
        question: 'What is the sales tax rate in California?',
        answer: 'The statewide base rate is 7.25 percent, as listed by the CDTFA when we checked on 11 December 2026. District taxes of 0.10 to 2.00 percent per district are added in many places, so the total depends on the delivery address. This is general information, not tax advice. Confirm your own rates with an accountant.'
      },
      {
        question: 'When does an out-of-state brand have to collect California sales tax?',
        answer: 'The CDTFA says a retailer outside California must register and collect use tax when its total sales of goods for delivery in California, with related persons, exceed $500,000 in the preceding or current calendar year. We checked this on 11 December 2026. It is general information, not tax advice, so ask your accountant how it applies to you.'
      },
      {
        question: 'Does the CCPA apply to a small Shopify store?',
        answer: 'Not automatically. The California Privacy Protection Agency lists three tests: gross annual revenue of $26.625 million or more, handling the personal information of 100,000 or more California residents or households, or earning half of revenue from selling or sharing personal information. Meeting one is enough. This is general information, not legal advice, so check with counsel.'
      }
    ],
    related: ['/locations', '/locations/los-angeles', '/locations/san-francisco', '/locations/san-diego', '/meta-ads-agency', '/shopify-agency', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit for your California brand',
      text: 'Meet Gaurav on a video call in your morning. We review your ad account, creative, store and margins, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in California'
  },
  {
    path: '/locations/texas',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency texas',
    location: { state: 'Texas', region: 'Texas', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Texas | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Texas brands hire remotely from New York: Meta, TikTok and Shopify growth planned around 6.25% sales tax and the tax holiday.',
    h1: 'Ecommerce Marketing Agency Texas: Paid Growth for DTC Brands in the State',
    eyebrow: 'Texas',
    quickAnswer: {
      question: 'Can a New York agency run ecommerce marketing for a Texas brand?',
      answer: 'Yes. Brand Scaling runs Meta, TikTok and Google ads, Shopify CRO and Klaviyo retention for Texas brands remotely from New York. We have no Texas office. Accounts are planned around the 6.25 percent state sales tax, local tax of up to 2 percent, the August sales tax holiday and a one-hour time gap. We have no published Texas result yet.'
    },
    intro: `If you are looking for an ecommerce marketing agency Texas brands can hire for paid growth, start with what is true. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings anywhere in Texas. The work is done remotely from New York, and we have no published client result from Texas yet.

This page covers the state-level rules behind a Texas ad account: sales tax and local tax, the safe harbor for remote sellers, the Texas Data Privacy and Security Act, the state's two time zones and its sales tax holidays. City detail sits on the Austin and Dallas pages. Tax and privacy points here are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'texas-sales-tax',
        h2: 'Texas sales tax and the 2 percent local cap',
        content: `The Texas state sales and use tax rate is 6.25 percent. The Texas Comptroller says local taxing jurisdictions, meaning cities, counties, special purpose districts and transit authorities, may add up to 2 percent, for a maximum combined rate of 8.25 percent. We checked this on 11 December 2026.

That cap makes Texas simpler to model than states with open-ended local taxes. The most a buyer pays is 8.25 percent, and the Comptroller says the total local rate in any one location can never exceed 2 percent. Local rates do change, and the Comptroller publishes rate changes every quarter.

As in the rest of the US, prices are shown before sales tax and the tax is added at checkout. For the ad account we check whether the purchase value sent to Meta and Google includes tax and shipping, and we set break-even ROAS on revenue before tax.`,
        table: {
          headers: ['State fact', 'Texas', 'Checked on 11 December 2026 with'],
          rows: [
            ['State sales tax', '6.25 percent', 'Texas Comptroller'],
            ['Local add-ons', 'Up to 2 percent, 8.25 percent maximum combined', 'Texas Comptroller'],
            ['Remote seller safe harbor', 'Texas revenue under $500,000 in the preceding twelve calendar months', 'Texas Comptroller'],
            ['State privacy law', 'Texas Data Privacy and Security Act', 'Texas Attorney General'],
            ['Time zones', 'Central for most of the state, Mountain in El Paso and Hudspeth counties', '49 CFR Part 71'],
            ['Back-to-school sales tax holiday', '6 to 8 August 2027', 'Texas Comptroller']
          ]
        },
        sources: [
          { href: 'https://comptroller.texas.gov/taxes/sales/', text: 'Texas Comptroller: Sales and use tax' },
          { href: 'https://comptroller.texas.gov/taxes/sales/combined-area.php', text: 'Texas Comptroller: Combined area sales and use tax' }
        ]
      },
      {
        id: 'texas-remote-sellers',
        h2: 'The $500,000 safe harbor for remote sellers',
        content: `A brand with no physical presence in Texas is a remote seller. The Comptroller's guidance gives remote sellers a safe harbor: a seller with total Texas revenue under $500,000 in the preceding twelve calendar months does not need a permit and does not have to collect Texas tax. A seller that goes over must get a permit and begin collecting by the first day of the fourth month after the month in which it crossed the threshold. We checked this on 11 December 2026.

Texas also offers remote sellers a shortcut for local tax. Instead of working out the local rate at every delivery address, a remote seller may elect to collect a single local use tax rate. The Comptroller set that rate at 1.75 percent for 1 January to 31 December 2026. The rate is set each year, so confirm the 2027 figure with the Comptroller before January. Marketplace providers cannot use it.

A brand with a warehouse, office or staff in Texas is not a remote seller and should already hold a permit. Your accountant decides how this applies. Our role is to flag a Texas revenue trend early, so the store's tax settings are ready before spend goes up.`,
        sources: [
          { href: 'https://comptroller.texas.gov/taxes/sales/remote-sellers.php', text: 'Texas Comptroller: Remote sellers' },
          { href: 'https://comptroller.texas.gov/taxes/tax-policy-news/2026-january.php', text: 'Texas Comptroller: Tax Policy News, January 2026' }
        ]
      },
      {
        id: 'texas-privacy-law',
        h2: 'The Texas Data Privacy and Security Act',
        content: `Texas has its own consumer privacy law, the Texas Data Privacy and Security Act. The Texas Attorney General lists it as effective 1 July 2024.

According to the Attorney General, the Act applies to companies that conduct business in Texas, or produce a product or service consumed by Texas residents, and that process or sell personal data. Small businesses, as defined by the US Small Business Administration, are generally exempt. There is one exception that matters: a small business must still get a consumer's consent before it sells that consumer's sensitive data. We checked this on 11 December 2026.

For covered companies, consumers can opt out of the processing of their personal data for targeted advertising, the sale of personal data and certain profiling. Companies must clearly disclose those practices and how to opt out. The Attorney General enforces the Act, gives 30 days to cure a noticed violation, and there is no private right of action.

Whether your brand counts as a small business under the federal size standards is a question for counsel. On our side, the setup is the same either way: a consent tool that passes opt-outs to the pixel and the Conversions API, and results judged on blended Shopify revenue.`,
        list: [
          'Ask counsel whether your brand is a small business under the SBA size standards',
          'Disclose targeted advertising and offer a working opt-out if you are covered',
          'Never sell sensitive data without consent, whatever your size'
        ],
        sources: [
          { href: 'https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/consumer-privacy-rights/texas-data-privacy-and-security-act', text: 'Texas Attorney General: Texas Data Privacy and Security Act' },
          { href: 'https://www.sll.texas.gov/spotlight/2024/07/texas-data-privacy-and-security-act/', text: 'Texas State Law Library: Texas Data Privacy and Security Act' }
        ]
      },
      {
        id: 'texas-time-zones',
        h2: 'Two time zones, one hour from New York for most brands',
        content: `Most of Texas is in the Central time zone, one hour behind New York. The federal time zone rules put El Paso and Hudspeth counties, in the far west, in the Mountain zone, which is two hours behind New York. Texas and New York change clocks on the same federal dates, so those gaps hold all year.

For a brand on Central Time, 9 a.m. in Texas is 10 a.m. in New York. Nearly the whole working day overlaps, so calls, approvals and same-day budget changes can happen at almost any hour. For a brand in El Paso, the shared window starts at 9 a.m. Mountain Time, which is 11 a.m. in New York.

We set a fixed weekly call in the shared window and send reports in the New York morning.`,
        sources: [
          { href: 'https://www.law.cornell.edu/cfr/text/49/71.7', text: '49 CFR 71.7: Boundary line between central and mountain zones' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'texas-sales-tax-holidays',
        h2: 'Texas sales tax holidays',
        content: `Texas runs sales tax holidays, and the biggest one for DTC brands is the back-to-school weekend. The Comptroller lists the 2027 holiday as Friday 6 August to midnight on Sunday 8 August 2027. It covers most clothing, footwear, school supplies and backpacks priced under $100. In 2026 it ran from 7 to 9 August. We checked these dates on 11 December 2026.

The Comptroller also lists an emergency preparation supplies holiday in April, and ENERGY STAR and water-efficient products holidays over Memorial Day weekend. We could not confirm the 2027 dates for those when we checked, so we have left them out.

For an apparel, footwear or kids brand, the August weekend deserves its own plan. Buyers are told by the state that those three days are cheaper, so the job is to be present, with creative that states the dates and a product selection under the price limit. We confirm with your accountant how the exemption applies to your catalog before any ad mentions it.`,
        sources: [
          { href: 'https://comptroller.texas.gov/taxes/publications/98-490/', text: 'Texas Comptroller: Sales tax holiday' },
          { href: 'https://comptroller.texas.gov/taxes/sales/faq/tax-holidays.php', text: 'Texas Comptroller: Sales tax holidays frequently asked questions' }
        ]
      },
      {
        id: 'texas-engagement',
        h2: 'How a Texas engagement runs',
        content: `Every engagement starts with a free Brand Growth Audit with Gaurav Kapoor on a video call. Four phases follow: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90. We work with brands that already spend at least $10K to $20K a month on ads, and pricing is quoted after the audit.

This page stays at state level. For the combined local rate and working detail in each city, see /locations/austin and /locations/dallas. The full list of places we serve remotely is on /locations.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS, skincare', note: 'Agency case study, not a Texas client', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Texas?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no Texas office, no Texas team and we do not hold in-person meetings in the state. Texas brands work with us remotely over video. Most of Texas is one hour behind New York, so nearly the whole working day overlaps.'
      },
      {
        question: 'Have you published results for a Texas brand?',
        answer: 'No. We have no published result from a Texas client yet, and we will not imply one. The proof on this page is agency-wide: $50M+ in Meta ad spend managed, 30 to 50+ new ad creatives a month, and case studies such as $146,184 in 27 days at 3.64x ROAS for a skincare brand.'
      },
      {
        question: 'What is the sales tax rate in Texas?',
        answer: 'The state rate is 6.25 percent. The Texas Comptroller says local jurisdictions may add up to 2 percent, so the maximum combined rate is 8.25 percent. We checked this on 11 December 2026. The exact rate depends on the delivery address. This is general information, not tax advice, so confirm your rates with an accountant.'
      },
      {
        question: 'When does an out-of-state brand have to collect Texas sales tax?',
        answer: 'The Comptroller gives remote sellers a safe harbor when total Texas revenue is under $500,000 in the preceding twelve calendar months. Above that, the seller needs a permit and must start collecting by the first day of the fourth month after crossing the line. We checked this on 11 December 2026. It is general information, not tax advice.'
      },
      {
        question: 'When is the Texas back-to-school sales tax holiday in 2027?',
        answer: 'The Texas Comptroller lists it as Friday 6 August to midnight on Sunday 8 August 2027. It covers most clothing, footwear, school supplies and backpacks priced under $100. We checked the dates on 11 December 2026. Confirm with your accountant how the exemption applies to your products before you mention it in ads.'
      }
    ],
    related: ['/locations', '/locations/austin', '/locations/dallas', '/meta-ads-agency', '/shopify-agency', '/for/apparel-fashion', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit for your Texas brand',
      text: 'Meet Gaurav on a video call. We review your ad account, creative, store and margins, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Texas'
  },
  {
    path: '/locations/florida',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency florida',
    location: { state: 'Florida', region: 'Florida', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Florida | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Florida brands hire remotely from New York: Meta, TikTok and Shopify growth planned around 6% sales tax and state tax holidays.',
    h1: 'Ecommerce Marketing Agency Florida: Paid Growth for DTC Brands in the State',
    eyebrow: 'Florida',
    quickAnswer: {
      question: 'Can a New York agency run ecommerce marketing for a Florida brand?',
      answer: 'Yes. Brand Scaling runs Meta, TikTok and Google ads, Shopify CRO and Klaviyo retention for Florida brands remotely from New York. We have no Florida office. Accounts are planned around the 6 percent state sales tax, county surtaxes, the annual back-to-school tax holiday and a shared Eastern time zone. We have no published Florida result yet.'
    },
    intro: `If you are looking for an ecommerce marketing agency Florida brands can hire for paid growth, here is the plain version. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings anywhere in Florida. The work is done remotely from New York, and we have no published client result from Florida yet.

This page covers the state-level rules behind a Florida ad account: sales tax and county surtax, the remote sales threshold, the Florida Digital Bill of Rights, time zones and the state's sales tax holidays. City detail sits on the Miami page. Tax and privacy points here are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'florida-sales-tax',
        h2: 'Florida sales tax and the county surtax',
        content: `Florida's general state sales tax rate is 6 percent, as listed by the Florida Department of Revenue when we checked on 11 December 2026. A few categories have their own rates, so confirm the rate for your products with an accountant.

The local add-on in Florida is the discretionary sales surtax. It is set county by county, and some counties levy none. The Department publishes each county's rate on Form DR-15DSS. To get the rate for a county, you add its surtax to the 6 percent state rate. For a seller shipping from outside the state, the Department says the surtax is collected at the rate of the county where the order is delivered.

Prices in the US are shown before sales tax, and the tax is added at checkout. For the ad account we check whether the purchase value sent to Meta and Google includes tax and shipping, and we set break-even ROAS on revenue before tax.`,
        table: {
          headers: ['State fact', 'Florida', 'Checked on 11 December 2026 with'],
          rows: [
            ['State sales tax', '6 percent general rate', 'Florida Department of Revenue'],
            ['Local add-ons', 'Discretionary sales surtax, set by county', 'Florida Department of Revenue'],
            ['Remote sales threshold', 'Taxable remote sales over $100,000 in the previous calendar year', 'Florida Department of Revenue'],
            ['State privacy law', 'Florida Digital Bill of Rights, aimed at very large companies', 'Florida Statutes'],
            ['Time zones', 'Eastern for most of the state, Central in the western Panhandle', '49 CFR Part 71'],
            ['Back-to-school sales tax holiday', '20 July to 20 August in 2026, set as an annual holiday', 'Florida Department of Revenue']
          ]
        },
        sources: [
          { href: 'https://floridarevenue.com/taxes/taxesfees/Pages/sales_tax.aspx', text: 'Florida Department of Revenue: Florida sales and use tax' },
          { href: 'https://floridarevenue.com/taxes/taxesfees/Pages/tax_interest_rates.aspx', text: 'Florida Department of Revenue: Tax and interest rates' }
        ]
      },
      {
        id: 'florida-remote-sales',
        h2: 'The $100,000 remote sales threshold',
        content: `Florida's threshold for out-of-state sellers is lower than the one in California, Texas or New York. The Department of Revenue says that since 1 July 2021, a business making remote sales into Florida must collect and electronically remit sales tax, including any discretionary sales surtax, if it made taxable remote sales of more than $100,000 over the previous calendar year. We checked this on 11 December 2026.

Marketplace providers have their own duty to collect on sales made through the marketplace. So a brand that sells on its own Shopify store and on a marketplace needs its accountant to look at both channels.

A brand with a warehouse, office or staff in Florida is in a different position and should already be registered as a dealer.

Because the line is $100,000, a brand from another state can reach it within months of a successful Florida campaign. When Florida revenue starts to climb, we tell you early, so the tax settings in Shopify are ready before the next calendar year begins.`,
        sources: [
          { href: 'https://floridarevenue.com/taxes/eservices/Pages/registration.aspx', text: 'Florida Department of Revenue: Requirements for out-of-state retailers' },
          { href: 'https://www.flsenate.gov/Laws/Statutes/2025/212.0596', text: 'Florida Statutes: Section 212.0596, remote sales' }
        ]
      },
      {
        id: 'florida-privacy-law',
        h2: 'The Florida Digital Bill of Rights',
        content: `Florida has a privacy law, the Florida Digital Bill of Rights, but most of it is aimed at very large companies. The statute defines a controller as a for-profit business that operates in Florida, collects consumers' personal data, and makes more than $1 billion in global gross annual revenue. It must also meet one of three further tests: earning 50 percent or more of its global revenue from selling online advertising, operating a smart speaker with a voice assistant, or operating an app store with at least 250,000 applications. We checked the definition on 11 December 2026.

A typical DTC brand does not meet that definition. That is a big difference from California, where a brand can be covered by handling the data of 100,000 residents. Parts of the Florida law reach beyond the controller definition, so ask counsel before you treat the brand as fully outside it.

One thing does not change. The ad platforms have their own terms, and if you also sell into California or Texas, those state laws follow your customers. We build one consent setup that satisfies the strictest state you sell into.`,
        sources: [
          { href: 'https://www.flsenate.gov/Laws/Statutes/2023/0501.702', text: 'Florida Statutes: Section 501.702, definitions' },
          { href: 'https://www.flsenate.gov/Session/Bill/2023/262/BillText/er/HTML', text: 'Florida Senate: SB 262 (2023), enrolled text' }
        ]
      },
      {
        id: 'florida-time-zones',
        h2: 'Same clock as New York for most of Florida',
        content: `Most of Florida is in the Eastern time zone, the same as our New York office. The federal boundary between the Eastern and Central zones runs down the Apalachicola River in the Panhandle, so the counties west of that line keep Central Time, one hour behind New York. Florida and New York change clocks on the same federal dates.

For most Florida brands there is no time gap to manage. The working days match hour for hour, so a question sent at 4 p.m. gets an answer the same afternoon, and a budget change during a sale can be made live on a call.

We still keep a fixed weekly call, because a set time is easier to protect than an open calendar.`,
        sources: [
          { href: 'https://www.ecfr.gov/current/title-49/subtitle-A/part-71/section-71.5', text: 'eCFR: 49 CFR 71.5, Boundary line between eastern and central zones' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'florida-sales-tax-holidays',
        h2: 'Florida sales tax holidays and exemptions',
        content: `Florida uses sales tax holidays more than most states, and the rules changed in 2025 and 2026. These points were checked on 11 December 2026.

The back-to-school holiday is now an annual holiday set in law. In 2026 it ran for a full month, from Monday 20 July to Thursday 20 August. The Department's 2026 notice covered clothing, footwear, wallets and bags priced at $100 or less, school supplies at $50 or less, learning aids at $30 or less, and personal computers and accessories at $1,500 or less for personal use. The Department had not published 2027 guidance that we could find, so confirm the dates before planning.

There is also a hunting, fishing and camping holiday, which in 2026 runs from 1 September to 31 December. And a 2025 law made many disaster preparedness items, such as certain batteries, portable generators and tarps, permanently exempt.

A month-long holiday is a different planning problem from a three-day weekend. We treat it as a season with fresh creative, and we confirm with your accountant which products qualify before ads mention it.`,
        sources: [
          { href: 'https://floridarevenue.com/Pages/SalesTaxHolidays.aspx', text: 'Florida Department of Revenue: Sales tax holidays and exemption periods' },
          { href: 'https://floridarevenue.com/taxes/tips/Documents/TIP_26A01-11.pdf', text: 'Florida Department of Revenue: TIP 26A01-11, annual back-to-school sales tax holiday' }
        ]
      },
      {
        id: 'florida-engagement',
        h2: 'How a Florida engagement runs',
        content: `Every engagement starts with a free Brand Growth Audit with Gaurav Kapoor on a video call. Four phases follow: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90. We work with brands that already spend at least $10K to $20K a month on ads, and pricing is quoted after the audit.

This page stays at state level. For Miami and its local rate, see /locations/miami. The full list of places we serve remotely is on /locations.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend', note: 'Full-year DTC case study, not a Florida client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Florida?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no Florida office, no Florida team and we do not hold in-person meetings in the state. Florida brands work with us remotely over video. Most of Florida shares the Eastern time zone with New York, so working hours match.'
      },
      {
        question: 'Have you published results for a Florida brand?',
        answer: 'No. We have no published result from a Florida client yet, and we will not imply one. The proof on this page is agency-wide: $50M+ in Meta ad spend managed, 30 to 50+ new ad creatives a month, and case studies such as $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year.'
      },
      {
        question: 'What is the sales tax rate in Florida?',
        answer: 'The general state rate is 6 percent, as listed by the Florida Department of Revenue when we checked on 11 December 2026. Many counties add a discretionary sales surtax, published on Form DR-15DSS, so the total depends on the delivery county. This is general information, not tax advice. Confirm your own rates with an accountant.'
      },
      {
        question: 'When does an out-of-state brand have to collect Florida sales tax?',
        answer: 'The Florida Department of Revenue says a business making remote sales into Florida must collect and remit sales tax and any county surtax if its taxable remote sales were more than $100,000 over the previous calendar year. We checked this on 11 December 2026. It is general information, not tax advice, so ask your accountant.'
      },
      {
        question: 'Does Florida have a privacy law like the CCPA?',
        answer: 'Florida has the Florida Digital Bill of Rights, but its controller definition starts at more than $1 billion in global gross annual revenue plus one further test, so a typical DTC brand is not a controller. Parts of the law reach further, and other states\' laws follow your customers. This is general information, not legal advice. Check with counsel.'
      }
    ],
    related: ['/locations', '/locations/miami', '/locations/new-york', '/meta-ads-agency', '/klaviyo-agency', '/shopify-agency', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit for your Florida brand',
      text: 'Meet Gaurav on a video call. We review your ad account, creative, store and margins, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Florida'
  },
  {
    path: '/locations/new-york-state',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency new york state',
    location: { state: 'New York', region: 'New York', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency New York State | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency New York State brands hire from our one office in New York City: Meta, TikTok and Shopify growth, with the 4% sales tax.',
    h1: 'Ecommerce Marketing Agency New York State: Paid Growth for DTC Brands',
    eyebrow: 'New York State',
    quickAnswer: {
      question: 'Does Brand Scaling work with ecommerce brands across New York State?',
      answer: 'Yes. Brand Scaling is based in New York City and runs Meta, TikTok and Google ads, Shopify CRO and Klaviyo retention for brands anywhere in the state. Our one office is in Manhattan, and brands elsewhere in the state work with us over video. State rules include a 4 percent sales tax and a clothing exemption under $110.'
    },
    intro: `If you are searching for an ecommerce marketing agency New York State brands can work with, this is our home state, so the honest picture is simple. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010, in Manhattan. We have no other office anywhere in New York State, and no team or meetings based outside New York City. Brands in the rest of the state work with us remotely.

The city itself has its own page at /locations/new-york, and we do not repeat it here. This page covers the state-level rules: the state sales tax and local add-ons, the clothing exemption, the threshold for sellers outside the state and the state's privacy position. Tax and privacy points here are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'new-york-state-sales-tax',
        h2: 'New York State sales tax and local rates',
        content: `The New York State sales tax rate is 4 percent, as shown in Department of Taxation and Finance publications when we checked on 11 December 2026. Counties and some cities add their own local sales tax on top, so the combined rate depends on where the order is delivered.

There is one more layer in the downstate area. Sales in the Metropolitan Commuter Transportation District carry an extra 0.375 percent. The Department lists the district as New York City and the counties of Dutchess, Nassau, Orange, Putnam, Rockland, Suffolk and Westchester.

That means a brand shipping across the state charges different totals to different buyers. Shopify handles the calculation, but the ad account still needs a decision on reporting. We check whether the purchase value sent to Meta and Google includes tax and shipping, and we set break-even ROAS on revenue before tax.`,
        table: {
          headers: ['State fact', 'New York State', 'Checked on 11 December 2026 with'],
          rows: [
            ['State sales tax', '4 percent', 'NYS Department of Taxation and Finance'],
            ['Local add-ons', 'County and city sales tax, plus 0.375 percent in the Metropolitan Commuter Transportation District', 'NYS Department of Taxation and Finance'],
            ['Clothing and footwear', 'Exempt from the 4 percent state tax when sold for less than $110 per item or pair', 'NYS Department of Taxation and Finance'],
            ['Threshold for sellers outside the state', 'More than $500,000 in sales and more than 100 sales in the preceding four sales tax quarters', 'NYS Department of Taxation and Finance'],
            ['State privacy law', 'No comprehensive consumer privacy law in force, SHIELD Act for data security', 'New York State Senate'],
            ['Time zone', 'Eastern, the same as our office', '49 CFR Part 71']
          ]
        },
        sources: [
          { href: 'https://www.tax.ny.gov/pdf/publications/sales/pub718c.pdf', text: 'NYS Department of Taxation and Finance: Publication 718-C, sales and use tax rates on clothing and footwear' },
          { href: 'https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/clothing_chart.htm', text: 'NYS Department of Taxation and Finance: Lists of exempt and taxable clothing and footwear' }
        ]
      },
      {
        id: 'new-york-state-clothing-exemption',
        h2: 'The clothing and footwear exemption under $110',
        content: `New York has a year-round rule that apparel brands should know. Clothing and footwear sold for less than $110 per item or pair are exempt from the 4 percent state sales tax. We checked this on 11 December 2026.

The local part is not automatic. The Department says local jurisdictions may choose whether to exempt the same items from their own local tax, and they make that choice once a year. Where a locality has not opted in, the buyer still pays the local rate. In the Metropolitan Commuter Transportation District, the 0.375 percent is exempt only in localities that provide the exemption.

The limit is per item, not per order. An item at $110 or more is fully taxable. The Department also lists things that do not qualify, including costumes, rented formal wear and jewelry.

For an apparel or footwear brand, this is a pricing input. A product at $109 and a product at $115 land differently at checkout for a New York buyer. We do not set your prices around a tax rule, but we do raise it when we test price points and bundles, and your accountant confirms how it applies.`,
        list: [
          'Under $110 per item or pair: exempt from the 4 percent state tax',
          'Local tax: exempt only where the locality has opted in',
          '$110 or more: fully taxable',
          'Not eligible: costumes, rented formal wear, jewelry'
        ],
        sources: [
          { href: 'https://www.tax.ny.gov/pdf/publications/sales/pub718c.pdf', text: 'NYS Department of Taxation and Finance: Publication 718-C' },
          { href: 'https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/clothing_chart.htm', text: 'NYS Department of Taxation and Finance: Lists of exempt and taxable clothing and footwear' }
        ]
      },
      {
        id: 'new-york-state-remote-sellers',
        h2: 'The threshold for sellers outside New York',
        content: `A brand located in New York State has a physical presence here and registers for sales tax on that basis. The threshold below is for brands in other states that sell to New York buyers.

The Department's guidance says a business with no physical presence in New York must register and collect when, in the immediately preceding four sales tax quarters, it made more than $500,000 in sales of tangible personal property delivered in the state and made more than 100 such sales. Both conditions must be met. We checked this on 11 December 2026.

The two-part test is unusual. California and Texas look only at dollars, and Florida and Illinois use a $100,000 line. In New York, a brand with a few very large orders can be over the dollar figure and still under the sales count.

If you run a brand from another state and New York is one of your strongest markets, ask your accountant to watch both numbers. We flag the revenue trend from the ad side when a New York campaign scales.`,
        sources: [
          { href: 'https://www.tax.ny.gov/pubs_and_bulls/publications/sales/nexus.htm', text: 'NYS Department of Taxation and Finance: Registration requirement for businesses with no physical presence in New York' },
          { href: 'https://www.tax.ny.gov/pdf/memos/sales/m19-4s.pdf', text: 'NYS Department of Taxation and Finance: TSB-M-19(4)S' }
        ]
      },
      {
        id: 'new-york-state-privacy',
        h2: 'Privacy law in New York State',
        content: `New York does not have a comprehensive consumer privacy law in force like California's CCPA. A bill called the New York Privacy Act, S3044, was introduced in the Senate in January 2025. The latest action we could see on the Senate's site when we checked on 11 December 2026 was a referral to the Internet and Technology Committee on 7 January 2026. It had not become law.

What New York does have is a data security law, the SHIELD Act. General Business Law section 899-bb says any person or business that owns or licenses computerized data that includes private information of a New York resident must develop, implement and maintain reasonable safeguards to protect it. That reaches a Shopify store with New York customers, wherever the store is based.

So the practical position for a New York brand is this. There is no state opt-out regime to build for at home, but customer data must be kept secure, and the privacy laws of other states follow your customers there. If you sell into California or Texas, those rules apply to those buyers. We build one consent setup that meets the strictest state you sell into.`,
        sources: [
          { href: 'https://www.nysenate.gov/legislation/bills/2025/S3044', text: 'New York State Senate: Bill S3044, New York Privacy Act' },
          { href: 'https://www.nysenate.gov/legislation/laws/GBS/899-BB', text: 'New York State Senate: General Business Law section 899-bb, data security protections' }
        ]
      },
      {
        id: 'new-york-state-working-together',
        h2: 'Working with us from anywhere in the state',
        content: `All of New York State is in the Eastern time zone, so every brand in the state is on the same clock as our office. There is no time gap to plan around. Questions get same-day answers, and budget changes during a sale can be made live on a call.

Our office is in New York City and nowhere else. For a brand upstate, on Long Island or in the Hudson Valley, the working model is video calls, shared reports and a fixed weekly meeting, the same model we use for brands in other states. We do not have staff based in other parts of the state.

For how we work with brands in the five boroughs, see /locations/new-york. The full list of places we serve is on /locations.`,
        sources: [
          { href: 'https://www.ecfr.gov/current/title-49/subtitle-A/part-71', text: 'eCFR: 49 CFR Part 71, Standard time zone boundaries' }
        ]
      },
      {
        id: 'new-york-state-engagement',
        h2: 'How an engagement runs',
        content: `Every engagement starts with a free Brand Growth Audit with Gaurav Kapoor on a video call. We review the ad account, creative, store and unit economics. Four phases follow: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

We work with brands that already spend at least $10K to $20K a month on ads. Pricing is quoted after the audit. We have no published result tied to a brand elsewhere in New York State, so the proof below is agency-wide.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS, skincare', note: 'Agency case study, not tied to a New York State location', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in New York State outside New York City?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010, in Manhattan. We have no office, team or in-person meetings elsewhere in New York State. Brands in the rest of the state work with us remotely over video, in the same time zone as our office.'
      },
      {
        question: 'Have you published results for a brand elsewhere in New York State?',
        answer: 'No. We have no published result tied to a brand in another part of New York State, and we will not imply one. The proof on this page is agency-wide: $50M+ in Meta ad spend managed, 30 to 50+ new ad creatives a month, and case studies such as $146,184 in 27 days at 3.64x ROAS for a skincare brand.'
      },
      {
        question: 'What is the sales tax rate in New York State?',
        answer: 'The state rate is 4 percent. Counties and some cities add local sales tax, and sales in the Metropolitan Commuter Transportation District carry an extra 0.375 percent. We checked this on 11 December 2026. The total depends on the delivery address. This is general information, not tax advice, so confirm your rates with an accountant.'
      },
      {
        question: 'Is clothing exempt from sales tax in New York?',
        answer: 'Clothing and footwear sold for less than $110 per item or pair are exempt from the 4 percent state sales tax all year. Local tax is exempt only where the locality has opted in. Items at $110 or more are fully taxable. We checked this on 11 December 2026. This is general information, not tax advice.'
      },
      {
        question: 'Does New York have a consumer privacy law like the CCPA?',
        answer: 'Not a comprehensive one in force when we checked on 11 December 2026. The New York Privacy Act, bill S3044, was still in committee. The SHIELD Act does require reasonable safeguards for the private information of New York residents. Other states\' laws still apply to your customers there. This is general information, not legal advice.'
      }
    ],
    related: ['/locations', '/locations/new-york', '/meta-ads-agency', '/shopify-agency', '/klaviyo-agency', '/for/apparel-fashion', '/case-studies'],
    cta: {
      heading: 'Book a free Brand Growth Audit for your New York State brand',
      text: 'Meet Gaurav on a video call. We review your ad account, creative, store and margins, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in New York State'
  },
  {
    path: '/locations/illinois',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency illinois',
    location: { state: 'Illinois', region: 'Illinois', country: 'US' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Illinois | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Illinois brands hire remotely from New York: Meta, TikTok and Shopify growth planned around 6.25% sales tax and nexus rules.',
    h1: 'Ecommerce Marketing Agency Illinois: Paid Growth for DTC Brands in the State',
    eyebrow: 'Illinois',
    quickAnswer: {
      question: 'Can a New York agency run ecommerce marketing for an Illinois brand?',
      answer: 'Yes. Brand Scaling runs Meta, TikTok and Google ads, Shopify CRO and Klaviyo retention for Illinois brands remotely from New York. We have no Illinois office. Accounts are planned around the 6.25 percent state sales tax, local taxes, the $100,000 remote retailer threshold and a one-hour time gap. We have no published Illinois result yet.'
    },
    intro: `If you are looking for an ecommerce marketing agency Illinois brands can hire for paid growth, start with the facts. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings anywhere in Illinois. The work is done remotely from New York, and we have no published client result from Illinois yet.

This page covers the state-level rules behind an Illinois ad account: sales tax and local taxes, the remote retailer threshold that changed on 1 January 2026, the state's privacy position including its biometric law, and the time gap with New York. City detail sits on the Chicago page. Tax and privacy points here are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'illinois-sales-tax',
        h2: 'Illinois sales tax and local taxes',
        content: `The Illinois state rate on general merchandise is 6.25 percent, as shown in Illinois Department of Revenue publications when we checked on 11 December 2026. Local taxes are added on top. The Department lists several kinds, including home rule and non-home rule municipal taxes and business district taxes, so the combined rate differs from one address to the next.

Rates are not fixed for the year. The Department says local rates can change twice a year, on 1 January and 1 July, and it publishes a summary of the changes each time. A rate that was right in June may be wrong in July.

As elsewhere in the US, prices are shown before sales tax and the tax is added at checkout. For the ad account we check whether the purchase value sent to Meta and Google includes tax and shipping, and we set break-even ROAS on revenue before tax.`,
        table: {
          headers: ['State fact', 'Illinois', 'Checked on 11 December 2026 with'],
          rows: [
            ['State sales tax', '6.25 percent on general merchandise', 'Illinois Department of Revenue'],
            ['Local add-ons', 'Municipal, business district and other local taxes, changing on 1 January and 1 July', 'Illinois Department of Revenue'],
            ['Remote retailer threshold', '$100,000 or more in gross receipts in the preceding four calendar quarters', 'Illinois Department of Revenue'],
            ['Transaction count test', 'Removed from 1 January 2026', 'Illinois Department of Revenue'],
            ['State privacy law', 'No comprehensive consumer privacy law in force, Biometric Information Privacy Act applies', 'Illinois General Assembly'],
            ['Time zone', 'Central, one hour behind New York', '49 CFR Part 71']
          ]
        },
        sources: [
          { href: 'https://tax.illinois.gov/research/taxinformation/sales/rot/pio-101.html', text: 'Illinois Department of Revenue: PIO-101, Illinois sales and use tax matrix' },
          { href: 'https://tax.illinois.gov/research/publications/bulletins/fy-2026-26.html', text: 'Illinois Department of Revenue: FY 2026-26-A, sales tax rate change summary, effective 1 July 2026' }
        ]
      },
      {
        id: 'illinois-remote-retailers',
        h2: 'The remote retailer threshold changed in 2026',
        content: `Illinois changed its rule for out-of-state sellers this year. Until the end of 2025, a remote retailer was caught by either of two tests: $100,000 in sales, or 200 separate transactions. The Illinois Department of Revenue's bulletin FY 2026-12 confirms that the 200-transaction test ended on 1 January 2026. We checked this on 11 December 2026.

The test that remains is about money. A remote retailer meets the threshold with $100,000 or more in cumulative gross receipts from sales of tangible personal property to Illinois purchasers in the preceding four calendar quarters.

This matters for brands with low prices. Under the old rule, a brand selling a $20 product could cross 200 Illinois orders long before it reached $100,000. That brand may now be under the threshold. The Department said retailers that had met only the transaction test would have their registration status changed from 1 January 2026.

A brand with a warehouse, office or staff in Illinois is in a different position. Your accountant decides how the rule applies. We flag the Illinois revenue trend from the ad side when a campaign scales.`,
        sources: [
          { href: 'https://tax.illinois.gov/research/publications/bulletins/fy-2026-12.html', text: 'Illinois Department of Revenue: Bulletin FY 2026-12' },
          { href: 'https://tax.illinois.gov/research/news/fy-2026-12-destination-based-tax-changes.html', text: 'Illinois Department of Revenue: Destination-based tax changes, 17 December 2025' }
        ]
      },
      {
        id: 'illinois-destination-based-tax',
        h2: 'Destination-based tax for remote retailers',
        content: `Once a remote retailer is over the threshold, Illinois taxes its sales by destination. The Department's guidance says a remote retailer that meets the $100,000 threshold is treated as selling at the Illinois location where the goods are shipped or delivered. So the rate is the state rate plus the local taxes at the buyer's address, including business district taxes where the address is inside one.

Record keeping carries real weight here. The Department's publications say that from 1 January 2026, if a taxpayer making destination-based sales fails to provide the information needed to determine where its sales took place, the gross receipts from those sales are taxed at 15 percent. We checked this on 11 December 2026.

That is a strong reason to keep clean order data. Shopify stores the delivery address for every order, and a tax app can report by jurisdiction. We do not prepare returns. What we do is keep campaign naming and reporting tidy enough that Illinois revenue can be separated quickly when your accountant asks for it.`,
        sources: [
          { href: 'https://tax.illinois.gov/research/publications/pubs/overview-of-destination-based-sales-tax.html', text: 'Illinois Department of Revenue: Pub-113-D, overview of destination-based sales tax' },
          { href: 'https://tax.illinois.gov/research/publications/bulletins/fy-2026-10.html', text: 'Illinois Department of Revenue: FY 2026-10-A, sales tax rate change summary, effective 1 January 2026' }
        ]
      },
      {
        id: 'illinois-privacy',
        h2: 'Privacy law in Illinois, including biometrics',
        content: `Illinois does not have a comprehensive consumer privacy law in force like California's CCPA. A bill to create an Illinois Consumer Data Privacy Act, SB2875, was introduced on 16 January 2026. The latest action on the General Assembly's site when we checked on 11 December 2026 was a re-referral to the Assignments committee on 22 May 2026. It had not become law.

Illinois does have one privacy law that ecommerce brands should know: the Biometric Information Privacy Act, 740 ILCS 14. Section 15 says a private entity must inform a person in writing that biometric data is being collected, state the purpose and how long it will be kept, and obtain a written release before collecting it. It also requires a public written policy on retention and destruction.

Most stores never touch biometric data. The risk appears when a brand adds a tool that scans a face or a hand, which the Act counts as a biometric identifier. If you are considering a feature like that for Illinois buyers, speak to counsel first.

Standard ad tracking is not biometric. For that, we build one consent setup that meets the strictest state you sell into.`,
        list: [
          'No comprehensive state privacy law in force when we checked',
          'Biometric data needs written notice and a written release first',
          'Other states\' privacy laws still follow your customers there'
        ],
        sources: [
          { href: 'https://www.ilga.gov/Legislation/BillStatus?DocNum=2875&GAID=18&DocTypeID=SB&SessionID=114&GA=104', text: 'Illinois General Assembly: Bill status of SB2875' },
          { href: 'https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=3004&ChapterID=57', text: 'Illinois General Assembly: 740 ILCS 14, Biometric Information Privacy Act' }
        ]
      },
      {
        id: 'illinois-time-zone',
        h2: 'Central Time and the working day with New York',
        content: `Illinois is in the Central time zone, one hour behind New York. Both states change clocks on the same federal dates, so the gap is one hour all year.

At 9 a.m. in Illinois it is 10 a.m. in New York. Nearly the whole working day overlaps, so calls, creative approvals and same-day budget changes can happen at almost any hour. We set a fixed weekly call and send reports in the New York morning, which is the start of the Illinois day.`,
        sources: [
          { href: 'https://www.ecfr.gov/current/title-49/subtitle-A/part-71', text: 'eCFR: 49 CFR Part 71, Standard time zone boundaries' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'illinois-engagement',
        h2: 'How an Illinois engagement runs',
        content: `Every engagement starts with a free Brand Growth Audit with Gaurav Kapoor on a video call. Four phases follow: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90. We work with brands that already spend at least $10K to $20K a month on ads, and pricing is quoted after the audit.

This page stays at state level. For Chicago and its combined local rate, see /locations/chicago. The full list of places we serve remotely is on /locations.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend', note: 'Full-year DTC case study, not an Illinois client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Illinois?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no Illinois office, no Illinois team and we do not hold in-person meetings in the state. Illinois brands work with us remotely over video. Illinois is one hour behind New York, so nearly the whole working day overlaps.'
      },
      {
        question: 'Have you published results for an Illinois brand?',
        answer: 'No. We have no published result from an Illinois client yet, and we will not imply one. The proof on this page is agency-wide: $50M+ in Meta ad spend managed, 30 to 50+ new ad creatives a month, and case studies such as $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year.'
      },
      {
        question: 'What is the sales tax rate in Illinois?',
        answer: 'The state rate on general merchandise is 6.25 percent, as shown by the Illinois Department of Revenue when we checked on 11 December 2026. Local taxes are added and can change on 1 January and 1 July, so the total depends on the delivery address. This is general information, not tax advice. Confirm rates with an accountant.'
      },
      {
        question: 'When does an out-of-state brand have to collect Illinois sales tax?',
        answer: 'From 1 January 2026 there is one test: $100,000 or more in gross receipts from sales of goods to Illinois purchasers in the preceding four calendar quarters. The old 200-transaction test has ended. We checked this with the Illinois Department of Revenue on 11 December 2026. It is general information, not tax advice.'
      },
      {
        question: 'Does Illinois have a consumer privacy law like the CCPA?',
        answer: 'Not a comprehensive one in force when we checked on 11 December 2026. Bill SB2875 had not become law. Illinois does have the Biometric Information Privacy Act, which requires written notice and a written release before a private entity collects biometric data. This is general information, not legal advice, so check with counsel.'
      }
    ],
    related: ['/locations', '/locations/chicago', '/locations/new-york', '/meta-ads-agency', '/shopify-agency', '/creative-strategy-agency', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit for your Illinois brand',
      text: 'Meet Gaurav on a video call. We review your ad account, creative, store and margins, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Illinois'
  }
];
