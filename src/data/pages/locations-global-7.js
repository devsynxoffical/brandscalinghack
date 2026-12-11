// Location pages, global batch 7: Birmingham (England, UK), Leeds, Brisbane, Perth, Montreal, Calgary. Data only.
// Brand Scaling's only office is New York. These cities are served remotely from New York.
// Local facts (clock rules, tax rates, privacy and language law names, public holidays, carrier estimates) were checked on
// 11 December 2026 and are cited in each section's sources. National rules live on the country pages. Plain text only, no em dashes.
export default [
  {
    path: '/locations/birmingham',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency birmingham',
    location: { city: 'Birmingham', region: 'England', country: 'GB' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Birmingham UK | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Birmingham brands in England can hire remotely from New York: afternoon calls, 2027 bank holidays and West Midlands ads.',
    h1: 'Ecommerce Marketing Agency Birmingham: Remote Paid Growth for Brands in England',
    eyebrow: 'Birmingham, England, UK',
    quickAnswer: {
      question: 'Is Brand Scaling an ecommerce marketing agency in Birmingham, UK?',
      answer: 'No. Brand Scaling is a New York agency with no office or team in Birmingham, England. We work with Birmingham brands remotely. A 9am New York call is 2pm in Birmingham for most of the year, so live work sits in your afternoon. We plan around England\'s bank holidays, GBP pricing and the West Midlands when local targeting makes sense.'
    },
    intro: `This page is about Birmingham in England, in the West Midlands of the United Kingdom. It is not about Birmingham, Alabama. If you want an ecommerce marketing agency Birmingham founders can visit in person, we are not that. Brand Scaling's only office is at 27 W 24th Street, Suite 702, New York. We have no office, team or meetings in Birmingham or anywhere in the UK. The work is remote, over video, in English.

What follows is specific to a Birmingham brand: how to keep the two Birminghams apart in an ad account, which hours we share, the 2027 dates that close your warehouse, and when a West Midlands campaign is worth running. VAT, consent rules and selling into the UK from the US are on our United Kingdom page. Tax and privacy points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'which-birmingham',
        h2: 'Birmingham, England, not Birmingham, Alabama',
        content: `There are two well known Birminghams, one in England and one in the US state of Alabama. For a New York agency that is not a small detail. A location typed as "Birmingham" in an ad platform, a shipping zone or a report can point at the wrong country.

So we fix it in the Foundation phase, before any money is spent. Location targeting is set by country first, then by region or city, and we check that the saved location reads Birmingham, England, United Kingdom. The ad account currency is pounds sterling, prices are VAT-inclusive GBP figures, and reports are in GBP. Shipping zones in the store are checked the same way, so a customer in the West Midlands is never shown a US delivery rate.

The same care applies to search. Queries such as "Birmingham" with a product name can come from either country. If you run Google Ads, we restrict campaigns to the United Kingdom so you do not pay for clicks from Alabama, and we review the location report each week in the first month.`,
        list: [
          'Targeting saved as Birmingham, England, United Kingdom, with the country set first',
          'Ad account, store and reports in GBP',
          'Search campaigns limited to the United Kingdom, with a weekly location check in month one',
          'Shipping zones tested with a real West Midlands postcode'
        ]
      },
      {
        id: 'birmingham-hours',
        h2: 'Birmingham hours and New York hours in 2027',
        content: `Birmingham is five hours ahead of New York for most of the year. The live window is your afternoon and our morning. That is where the weekly call, creative reviews and budget decisions go. Building campaigns and editing ads happens after your day ends and is ready the next morning.

UK and US clocks change on different Sundays. GOV.UK lists the 2027 UK changes as 28 March and 31 October. US clocks change on the second Sunday in March and the first Sunday in November, which are 14 March and 7 November in 2027. Between those dates the gap is four hours, not five. Checked on 11 December 2026.`,
        table: {
          headers: ['New York time', 'Birmingham, most of the year', 'Birmingham, 14 to 27 March and 31 October to 6 November 2027'],
          rows: [
            ['9am', '2pm', '1pm'],
            ['10am', '3pm', '2pm'],
            ['12 noon', '5pm', '4pm'],
            ['1pm', '6pm', '5pm']
          ]
        },
        sources: [
          { href: 'https://www.gov.uk/when-do-the-clocks-change', text: 'GOV.UK: When do the clocks change?' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'birmingham-bank-holidays-2027',
        h2: 'The 2027 long weekends, seen from both sides',
        content: `Birmingham follows the bank holiday list for England and Wales. The dates below were checked against GOV.UK on 11 December 2026. For each one we agree the offer and the last order time for dispatch in advance, and both go into the ad copy.

One date needs a note for a New York agency. Monday 31 May 2027 is the spring bank holiday in England. It is also Memorial Day, a US federal holiday, according to the US Office of Personnel Management. Both countries have a long weekend at the same time, so we confirm a week ahead who is online on each side and schedule creative before the Friday.

The other England bank holidays are normal working days in New York. Your warehouse may be closed while our team is working, so changes we make on those days are ones that do not need your sign-off.`,
        table: {
          headers: ['Date in 2027', 'Bank holiday in England', 'Working day in New York?'],
          rows: [
            ['Friday 26 March', 'Good Friday', 'Yes'],
            ['Monday 29 March', 'Easter Monday', 'Yes'],
            ['Monday 3 May', 'Early May bank holiday', 'Yes'],
            ['Monday 31 May', 'Spring bank holiday', 'No, Memorial Day in the US'],
            ['Monday 30 August', 'Summer bank holiday', 'Yes'],
            ['Monday 27 and Tuesday 28 December', 'Substitute days for Christmas Day and Boxing Day', 'Yes']
          ]
        },
        sources: [
          { href: 'https://www.gov.uk/bank-holidays', text: 'GOV.UK: UK bank holidays' },
          { href: 'https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/', text: 'US Office of Personnel Management: Federal holidays' }
        ]
      },
      {
        id: 'west-midlands-targeting',
        h2: 'The West Midlands in the ad account',
        content: `The West Midlands Combined Authority lists seven constituent councils: Birmingham, Coventry, Dudley, Sandwell, Solihull, Walsall and Wolverhampton. We use that list as the definition of "local" when a Birmingham brand asks for a regional campaign.

Most DTC products sell across the whole UK, so the default is national targeting. A separate West Midlands campaign is worth its own budget only when something is local: a shop or showroom, a pop-up, an event or same-day local delivery. We keep that campaign apart from the national ones, so a small local audience does not distort the numbers used to judge creative.`,
        sources: [
          { href: 'https://www.wmca.org.uk/who-we-are/', text: 'West Midlands Combined Authority: Who we are' }
        ]
      },
      {
        id: 'birmingham-no-local-tax',
        h2: 'No city or regional sales tax',
        content: `US founders are used to state and city sales taxes. England has none. VAT is a UK-wide tax, so a Birmingham brand uses one GBP price list and one break-even ROAS for the whole country. The rate, the rule on VAT-inclusive prices and the margin math are on the United Kingdom page at /locations/united-kingdom.`,
        sources: [
          { href: 'https://www.gov.uk/vat-rates', text: 'GOV.UK: VAT rates' }
        ]
      },
      {
        id: 'birmingham-engagement',
        h2: 'Starting from Birmingham',
        content: `The first step is a free Brand Growth Audit with Gaurav Kapoor on video, in your afternoon. Then four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

We work with brands spending at least $10K to $20K a month on ads, or the GBP equivalent. Pricing is quoted after the audit. Our one published UK result is a skincare brand that did €118,000 in its first month. It was not a Birmingham brand, and we have no published result from Birmingham or the West Midlands.`
      }
    ],
    proof: [
      { value: '€118,000', label: 'First month for a UK skincare brand', note: 'Our only published UK result, not a Birmingham client', href: '/cases/118k-first-month-scaling-uk-skincare-brand' },
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Birmingham?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings in Birmingham, England, or anywhere else in the UK. Birmingham brands work with us remotely over video and written reports. If meeting your agency in person matters to you, a local agency will suit you better.'
      },
      {
        question: 'Is this page about Birmingham in the UK or Birmingham, Alabama?',
        answer: 'Birmingham in England, in the West Midlands of the United Kingdom. Everything here, including bank holidays, GBP pricing and the five hour gap to New York, refers to the English city. We also work with US brands, and a brand in Birmingham, Alabama, would be served from New York in the same remote way, with US rules.'
      },
      {
        question: 'What time are calls for a Birmingham brand?',
        answer: 'In your afternoon. Birmingham is five hours ahead of New York for most of the year, so a 9am New York call is 2pm for you. From 14 to 27 March 2027 and from 31 October to 6 November 2027 the gap is four hours, because UK and US clocks change on different Sundays. We move the call so it stays in your day.'
      },
      {
        question: 'Do you have results from Birmingham brands?',
        answer: 'No. We have not published a result from a Birmingham or West Midlands brand. Our one published UK result is a skincare brand that did €118,000 in its first month with us. Beyond that, our proof is agency-wide: $50M+ in Meta ad spend managed and 30 to 50+ new ad creatives a month for partner brands.'
      },
      {
        question: 'Should a Birmingham brand run ads only in the West Midlands?',
        answer: 'Usually not. An online brand in Birmingham can ship across the UK, so we normally target the whole country. A separate campaign for the seven West Midlands council areas makes sense only when there is a local reason, such as a showroom, a pop-up, an event or same-day delivery. We keep it apart from national campaigns.'
      }
    ],
    related: ['/locations/united-kingdom', '/locations/london', '/locations/manchester', '/locations/leeds', '/locations', '/meta-ads-agency', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit from Birmingham',
      text: 'Meet Gaurav on a video call at 2pm UK time or later. We review your ad account, creative, store and margins after VAT, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Birmingham and the West Midlands, England'
  },
  {
    path: '/locations/leeds',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency leeds',
    location: { city: 'Leeds', region: 'England', country: 'GB' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Leeds | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Leeds brands can work with remotely from New York: a shared afternoon, England and Scotland holiday dates, West Yorkshire ads.',
    h1: 'Ecommerce Marketing Agency Leeds: Remote Paid Growth From New York',
    eyebrow: 'Leeds and West Yorkshire',
    quickAnswer: {
      question: 'Is Brand Scaling an ecommerce marketing agency in Leeds?',
      answer: 'No. Brand Scaling is based in New York and has no Leeds office or team. We work with Leeds brands remotely, with live calls between 2pm and 5pm UK time for most of the year. Campaigns are planned around England\'s bank holidays, the different Scottish dates if you ship north, and West Yorkshire when local targeting is useful.'
    },
    intro: `If you are looking for an ecommerce marketing agency Leeds based, with an office in the city, we are not one. Brand Scaling's only office is at 27 W 24th Street, Suite 702, New York. We have no office, staff or meetings in Leeds or anywhere in the UK. We work with Leeds brands remotely, over video, in English.

This page covers the practical side for a brand in Leeds or West Yorkshire: how a working day lines up with New York, the weeks in 2027 when the gap shifts, why Scottish bank holidays matter to a business that ships north, and how we treat West Yorkshire in an ad account. VAT, consent rules and the national retail calendar are on our United Kingdom page. Tax and privacy points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'leeds-working-day',
        h2: 'A Leeds working day next to a New York one',
        content: `Leeds is five hours ahead of New York for most of the year. Your morning happens while we are asleep. Your afternoon is our morning. The table shows a typical weekday at the five hour gap.

The pattern is simple. Send questions in your morning and they are the first thing we read. Anything that needs a live conversation goes in the 2pm to 5pm window. Work that needs no input from you runs in your evening, and the results are written up before you start the next day. New creative that needs approval is sent the day before it is due to launch.`,
        table: {
          headers: ['Leeds time', 'New York time', 'What happens'],
          rows: [
            ['9am to 2pm', '4am to 9am', 'Your team works, messages queue for our start'],
            ['2pm to 5pm', '9am to 12 noon', 'Live window: weekly call, creative review, budget decisions'],
            ['5pm to 10pm', '12 noon to 5pm', 'We build, launch and edit while your store is in its evening peak'],
            ['Next morning', 'Overnight', 'Written report waiting: spend, revenue, winners, losers, changes made']
          ]
        }
      },
      {
        id: 'leeds-clock-change-weeks',
        h2: 'The three weeks in 2027 when the gap is four hours',
        content: `The UK and the US do not change their clocks on the same day. GOV.UK lists the 2027 UK changes as Sunday 28 March and Sunday 31 October. The US rule is the second Sunday in March and the first Sunday in November, which are 14 March and 7 November in 2027. Checked on 11 December 2026.

So from 14 to 27 March, and again from 31 October to 6 November, Leeds is four hours ahead, not five. A call fixed at 9am New York time moves from 2pm to 1pm in Leeds. The autumn week matters most, because it falls in the run up to Black Friday on 26 November 2027, when calls are frequent. We send updated invitations before each change so nobody joins an hour late.`,
        list: [
          '14 to 27 March 2027: four hour gap, 9am in New York is 1pm in Leeds',
          '31 October to 6 November 2027: four hour gap again',
          'All other dates in 2027: five hour gap, 9am in New York is 2pm in Leeds'
        ],
        sources: [
          { href: 'https://www.gov.uk/when-do-the-clocks-change', text: 'GOV.UK: When do the clocks change?' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'england-scotland-holidays',
        h2: 'Shipping north: England and Scotland do not share every bank holiday',
        content: `Leeds follows the bank holiday list for England and Wales. Scotland has its own list, and a Leeds brand that sells across Great Britain will have customers on both. The differences below are from GOV.UK and the Scottish Government's mygov.scot, checked on 11 December 2026.

Three things stand out. Easter Monday is a bank holiday in England but not in Scotland. The summer bank holiday is the first Monday of August in Scotland and the last Monday of August in England. And Scotland has two days England does not: 2 January, moved to Monday 4 January in 2027 because the 2nd is a Saturday, and St Andrew's Day on 30 November.

For ads, this is about the delivery promise. On an England bank holiday your warehouse may be shut while Scottish customers have a normal working day and expect parcels to move. We agree last order times for each date and write them into the copy.`,
        table: {
          headers: ['Date in 2027', 'England', 'Scotland'],
          rows: [
            ['Monday 4 January', 'Working day', 'Bank holiday, substitute for 2 January'],
            ['Monday 29 March', 'Easter Monday bank holiday', 'Not a bank holiday'],
            ['Monday 2 August', 'Working day', 'Summer bank holiday'],
            ['Monday 30 August', 'Summer bank holiday', 'Working day'],
            ['Tuesday 30 November', 'Working day', 'St Andrew\'s Day bank holiday']
          ]
        },
        sources: [
          { href: 'https://www.gov.uk/bank-holidays', text: 'GOV.UK: UK bank holidays' },
          { href: 'https://www.mygov.scot/scotland-bank-holidays', text: 'mygov.scot: Public and bank holidays' }
        ]
      },
      {
        id: 'west-yorkshire-targeting',
        h2: 'West Yorkshire in the ad account',
        content: `The West Yorkshire Combined Authority is made up of five constituent councils: Bradford, Calderdale, Kirklees, Leeds and Wakefield. York is a non-constituent member. That is our working definition when a Leeds brand asks for a local campaign.

Where you are based and who buys from you are separate questions. Most DTC products sell nationally, so the default is UK-wide targeting. We set up a West Yorkshire campaign only when there is a local reason, such as a shop, a pop-up, an event or same-day delivery. It runs with its own budget and its own reporting line, so it never blurs the national results.`,
        sources: [
          { href: 'https://www.westyorks-ca.gov.uk/about-us/governance-and-transparency/faqs/', text: 'West Yorkshire Combined Authority: Governance' }
        ]
      },
      {
        id: 'leeds-no-local-tax',
        h2: 'One price list for the whole country',
        content: `There is no Leeds or Yorkshire sales tax. VAT is set for the UK as a whole, so a Leeds brand charges the same VAT on an order to Bradford as on one to Bristol. One GBP price list and one break-even ROAS cover the country. The VAT rate, the rule on VAT-inclusive prices and the margin math are on the United Kingdom page at /locations/united-kingdom.`,
        sources: [
          { href: 'https://www.gov.uk/vat-rates', text: 'GOV.UK: VAT rates' }
        ]
      },
      {
        id: 'leeds-engagement',
        h2: 'Starting from Leeds',
        content: `The first step is a free Brand Growth Audit with Gaurav Kapoor on video, held in your afternoon. After that the work runs in four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

We work with brands spending at least $10K to $20K a month on ads, or the GBP equivalent. Pricing is quoted after the audit. Our one published UK result is a skincare brand that did €118,000 in its first month with us. We have no published result from a Leeds or Yorkshire brand, and we will not suggest otherwise.`
      }
    ],
    proof: [
      { value: '€118,000', label: 'First month for a UK skincare brand', note: 'Our only published UK result, not a Leeds client', href: '/cases/118k-first-month-scaling-uk-skincare-brand' },
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS', note: 'Skincare, agency-wide result, not a UK client', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Leeds?',
        answer: 'No. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings in Leeds or anywhere else in the UK. Leeds brands work with us remotely over video and written reports. If you want to sit in a room with your agency, a local one is the better choice.'
      },
      {
        question: 'When would our weekly call be?',
        answer: 'Between 2pm and 5pm in Leeds for most of the year, which is 9am to noon in New York. From 14 to 27 March 2027 and from 31 October to 6 November 2027 the gap is four hours, so the same New York slot is an hour earlier for you. We send new invitations before each change.'
      },
      {
        question: 'Do you have results from Leeds or Yorkshire brands?',
        answer: 'No. We have not published a result from a Leeds or Yorkshire brand. Our one published UK result is a skincare brand that did €118,000 in its first month. Other proof is agency-wide, such as $146,184 in 27 days at 3.64x ROAS for a skincare brand outside the UK, and $50M+ in Meta ad spend managed.'
      },
      {
        question: 'Why do Scottish bank holidays matter to a Leeds brand?',
        answer: 'Because your customers in Scotland keep a different calendar. In 2027 Scotland has bank holidays on 4 January, 2 August and 30 November that England does not, and Easter Monday and 30 August are bank holidays in England only. We set last order times for each date so the delivery promise in the ad holds on both sides of the border.'
      },
      {
        question: 'Is there a local sales tax in Leeds?',
        answer: 'No. England has no city or regional sales tax. VAT is a UK-wide tax, so one VAT-inclusive GBP price list covers every customer in the country. The rate and the rules on showing prices are on our United Kingdom page. This is general information, not tax advice, so confirm your own position with an accountant.'
      }
    ],
    related: ['/locations/united-kingdom', '/locations/manchester', '/locations/london', '/locations/birmingham', '/locations', '/bfcm-ads-management', '/creative-strategy-agency'],
    cta: {
      heading: 'Book a free Brand Growth Audit from Leeds',
      text: 'Meet Gaurav on a video call in your afternoon. We review your ad account, creative, store and delivery promise, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Leeds and West Yorkshire'
  },
  {
    path: '/locations/brisbane',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency brisbane',
    location: { city: 'Brisbane', region: 'Queensland', country: 'AU' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Brisbane | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Brisbane brands can work with remotely from New York: a steady Queensland clock, morning calls and 2027 Queensland holidays.',
    h1: 'Ecommerce Marketing Agency Brisbane: Remote Paid Growth From New York',
    eyebrow: 'Brisbane and Queensland',
    quickAnswer: {
      question: 'Is Brand Scaling an ecommerce marketing agency in Brisbane?',
      answer: 'No. Brand Scaling is a New York agency with no Brisbane office, team or published Queensland result. We work with Brisbane brands remotely. Queensland has no daylight saving, so Brisbane is 15 hours ahead of New York in the northern winter and 14 in summer. Our late afternoon is your morning, and that is when we meet.'
    },
    intro: `If you want an ecommerce marketing agency Brisbane based, with a team you can meet in the city, we are the wrong choice. Brand Scaling's only office is at 27 W 24th Street, Suite 702, New York. We have no office, staff or meetings in Brisbane or anywhere in Australia, and we have no published result from an Australian brand yet. We work with Brisbane brands remotely, in English.

This page covers what is specific to Brisbane and Queensland: a clock that never changes, the hour that opens up between Brisbane and the southern capitals each summer, and the Queensland public holidays other states do not share. GST, the Spam Act and the June sales peak are on our Australia page. Tax points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'brisbane-hour-gap',
        h2: 'The Brisbane and New York gap in 2027',
        content: `Queensland does not observe daylight saving. The Australian Government lists Brisbane on Australian Eastern Standard Time, ten hours ahead of UTC, all year. That makes the math easier than it is for Sydney or Melbourne, because only one side moves.

New York moves. US daylight saving starts on the second Sunday in March and ends on the first Sunday in November, which are 14 March and 7 November in 2027. So the gap is 15 hours while New York is on standard time and 14 hours while it is on daylight time. Checked on 11 December 2026.

The overlap is the end of our day and the start of yours. The weekly call goes there. The rest of our working day falls in your night, so budget and creative changes are made while your store is quiet.`,
        table: {
          headers: ['Period', 'Brisbane is ahead by', '5pm in New York is'],
          rows: [
            ['Now to 13 March 2027', '15 hours', '8am next day in Brisbane'],
            ['14 March to 6 November 2027', '14 hours', '7am next day in Brisbane'],
            ['From 7 November 2027', '15 hours', '8am next day in Brisbane']
          ]
        },
        sources: [
          { href: 'https://info.australia.gov.au/about-australia/facts-and-figures/time-zones-and-daylight-saving', text: 'Australian Government: Time zones and daylight saving' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'brisbane-summer-hour',
        h2: 'The summer hour between Brisbane and the southern states',
        content: `New South Wales, Victoria, Tasmania, South Australia and the ACT observe daylight saving from the first Sunday in October to the first Sunday in April. Queensland does not. For those six months Brisbane is one hour behind Sydney and Melbourne, even though all three sit on the east coast.

For a Brisbane brand that sells nationally, this touches every timed promotion. Those months include Black Friday, Christmas and Boxing Day. A sale that "ends at midnight" on a store set to Brisbane time ends at 1am for a shopper in Sydney. A launch email sent at 7am Brisbane time lands at 8am in Melbourne.

We handle it in three ways.`,
        list: [
          'Sale start and end times are set on the store time zone and stated in the copy, for example "ends midnight AEST"',
          'Email and SMS sends for national launches are timed for the southern states as well as Queensland',
          'Countdown timers are checked from a Sydney or Melbourne device before launch during daylight saving months'
        ],
        sources: [
          { href: 'https://info.australia.gov.au/about-australia/facts-and-figures/time-zones-and-daylight-saving', text: 'Australian Government: Time zones and daylight saving' }
        ]
      },
      {
        id: 'queensland-public-holidays-2027',
        h2: 'Queensland public holidays in 2027',
        content: `Queensland keeps several dates that differ from the other states. The dates below are from the Queensland Government and the Fair Work Ombudsman, checked on 11 December 2026.

Labour Day is in May in Queensland. The King's Birthday is in October, where most states hold it in June. The Royal Queensland Show holiday, on Wednesday 11 August 2027, applies to the City of Brisbane only, and other council areas have their own show days. Christmas Eve is a part-day public holiday from 6pm to midnight.

For each date we agree the offer and the last dispatch time in advance. A Queensland holiday is a normal working day in New South Wales and Victoria, so customers there still expect parcels to move.`,
        table: {
          headers: ['Date in 2027', 'Queensland public holiday', 'Note'],
          rows: [
            ['Monday 26 April', 'Anzac Day holiday', 'Anzac Day, 25 April, falls on a Sunday'],
            ['Monday 3 May', 'Labour Day', 'Other states use other dates'],
            ['Wednesday 11 August', 'Royal Queensland Show', 'City of Brisbane only'],
            ['Monday 4 October', 'King\'s Birthday', 'Most states hold it in June'],
            ['Friday 24 December', 'Christmas Eve', 'Part-day holiday, 6pm to midnight'],
            ['Monday 27 and Tuesday 28 December', 'Additional days for Christmas Day and Boxing Day', 'Christmas Day falls on a Saturday']
          ]
        },
        sources: [
          { href: 'https://www.qld.gov.au/recreation/travel/holidays/public', text: 'Queensland Government: Public holidays' },
          { href: 'https://www.qld.gov.au/recreation/travel/holidays/show', text: 'Queensland Government: Show holiday dates' },
          { href: 'https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays', text: 'Fair Work Ombudsman: 2027 public holidays' }
        ]
      },
      {
        id: 'queensland-no-state-sales-tax',
        h2: 'No Queensland sales tax on top of GST',
        content: `There is no state sales tax to add for Queensland. GST is a national tax, so a Brisbane brand uses one AUD price list and one break-even ROAS for the whole country. The GST math, the rule on showing a single total price and the thresholds for overseas sellers are on the Australia page at /locations/australia.`,
        sources: [
          { href: 'https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/gst-for-non-resident-businesses/how-australian-gst-works', text: 'ATO: How Australian GST works' }
        ]
      },
      {
        id: 'brisbane-working-day',
        h2: 'Our working day on a Brisbane clock',
        content: `It helps to see our hours in your time. While New York is on standard time, a New York day of 9am to 5pm runs from midnight to 8am in Brisbane. From mid March to early November it runs from 11pm to 7am. Either way we finish as you start.

That shapes the week. The written report is in your inbox when you arrive. The live call sits at the end of our day, which is 7am or 8am for you. Messages you send during your day are read first thing in our morning, so a question asked on Tuesday in Brisbane has a written answer on Wednesday morning. If you need same-day answers during a sale, tell us before it starts so we can plan cover for those hours.`
      },
      {
        id: 'brisbane-engagement',
        h2: 'Starting from Brisbane',
        content: `The first step is a free Brand Growth Audit with Gaurav Kapoor on video, booked for your morning. After that the work runs in four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90. Anything that needs your approval is sent a full day ahead, so a launch never waits on a reply.

We work with brands spending at least $10K to $20K a month on ads, or the AUD equivalent. Pricing is quoted after the audit. We have no published result from a Brisbane, Queensland or Australian brand, so the proof below is agency-wide.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend', note: 'Full year, agency-wide result, not an Australian client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Brisbane?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings in Brisbane or anywhere in Australia. Brisbane brands work with us remotely, with a written report each morning and a weekly video call. If in-person meetings matter to you, choose a local agency.'
      },
      {
        question: 'What is the time difference between Brisbane and New York?',
        answer: 'Brisbane is 15 hours ahead while New York is on standard time and 14 hours ahead while New York is on daylight time, which in 2027 runs from 14 March to 7 November. Queensland does not change its clocks, so only the New York side moves. A 5pm New York call is 8am or 7am the next day in Brisbane.'
      },
      {
        question: 'Does Brisbane have daylight saving?',
        answer: 'No. Queensland does not observe daylight saving and stays on Australian Eastern Standard Time all year. From the first Sunday in October to the first Sunday in April, Brisbane is one hour behind Sydney and Melbourne. We state the time zone in sale copy during those months so a deadline means the same thing to every shopper.'
      },
      {
        question: 'Do you have results from Brisbane or Queensland brands?',
        answer: 'No. We have no published result from a Brisbane brand, a Queensland brand or any Australian brand yet. Our proof is agency-wide: $50M+ in Meta ad spend managed, 30 to 50+ new ad creatives a month, and a published full-year case of $2.3M in sales at 11.6x ROAS. We will not present those as Australian results.'
      },
      {
        question: 'Is the Ekka holiday a public holiday for all of Queensland?',
        answer: 'No. The Queensland Government lists the Royal Queensland Show holiday on Wednesday 11 August 2027 for the City of Brisbane. Other council areas have their own show holiday dates. If your warehouse is outside the Brisbane council area, check the government show holiday list. We plan dispatch cut-offs around the date that applies to your site.'
      }
    ],
    related: ['/locations/australia', '/locations/sydney', '/locations/melbourne', '/locations/perth', '/locations', '/klaviyo-agency', '/bfcm-ads-management'],
    cta: {
      heading: 'Book a free Brand Growth Audit in your Brisbane morning',
      text: 'Meet Gaurav on a video call at 7am or 8am your time. We review your ad account, creative, store and margins after GST, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Brisbane and Queensland'
  },
  {
    path: '/locations/perth',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency perth',
    location: { city: 'Perth', region: 'Western Australia', country: 'AU' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Perth | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Perth brands can work with remotely from New York: a 12 to 13 hour gap, evening calls, WA public holidays and delivery times.',
    h1: 'Ecommerce Marketing Agency Perth: Remote Paid Growth From New York',
    eyebrow: 'Perth and Western Australia',
    quickAnswer: {
      question: 'Is Brand Scaling an ecommerce marketing agency in Perth?',
      answer: 'No. Brand Scaling is based in New York and has no Perth office, team or published Western Australian result. We work with Perth brands remotely. Western Australia has no daylight saving, so Perth is 13 hours ahead of New York in the northern winter and 12 in summer. Our morning is your evening, which is the usual call slot.'
    },
    intro: `If you want an ecommerce marketing agency Perth based, with people you can meet in person, we are not it. Brand Scaling's only office is at 27 W 24th Street, Suite 702, New York. We have no office, staff or meetings in Perth or anywhere in Australia, and we have no published result from an Australian brand yet. We work with Perth brands remotely, in English.

This page covers what is specific to Perth and Western Australia: a clock that sits almost exactly opposite New York, the two to three hour gap to the east coast, WA public holidays that no other state shares, and what Australia Post says about delivery across the country. GST, the Spam Act and the June sales peak are on our Australia page. Tax points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'perth-hour-gap',
        h2: 'Perth and New York: 12 or 13 hours apart',
        content: `Western Australia does not observe daylight saving. The Australian Government lists Perth on Australian Western Standard Time, eight hours ahead of UTC, all year. New York changes its clocks on 14 March and 7 November in 2027. So Perth is 13 hours ahead while New York is on standard time and exactly 12 hours ahead while New York is on daylight time. Checked on 11 December 2026.

A 12 hour gap is easy to read: our 8am is your 8pm. It also means a normal working day in one city is the night in the other. There are two usable call slots. The first is our early morning, which is your evening. The second is our late afternoon, which is your very early morning. Most Perth founders pick the evening slot.`,
        table: {
          headers: ['Period', 'Perth is ahead by', '8am in New York is', '5pm in New York is'],
          rows: [
            ['Now to 13 March 2027', '13 hours', '9pm in Perth', '6am next day in Perth'],
            ['14 March to 6 November 2027', '12 hours', '8pm in Perth', '5am next day in Perth'],
            ['From 7 November 2027', '13 hours', '9pm in Perth', '6am next day in Perth']
          ]
        },
        sources: [
          { href: 'https://info.australia.gov.au/about-australia/facts-and-figures/time-zones-and-daylight-saving', text: 'Australian Government: Time zones and daylight saving' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'perth-east-coast-gap',
        h2: 'Perth and the east coast are two to three hours apart',
        content: `Perth is two hours behind Brisbane all year. It is two hours behind Sydney and Melbourne in winter and three hours behind them from the first Sunday in October to the first Sunday in April, when New South Wales and Victoria are on daylight saving.

For a Perth brand with customers across Australia, that gap shapes timed promotions more than the New York one does. A sale that opens at 9am Perth time opens at noon in Sydney in December. A sale that ends at midnight in Perth ends at 3am for a Melbourne shopper, long after they have gone to bed.

We set sale times with the east coast in mind and say which time zone applies in the copy. For national launches, emails and SMS go out at an hour that works in Sydney and Melbourne first, because a 7am send in Perth is already mid-morning there.`,
        list: [
          'Sale deadlines written with a time zone, for example "ends midnight AWST"',
          'National email and SMS sends timed for the east coast as well as Perth',
          'Ad scheduling checked against east coast evenings, which start mid-afternoon in Perth'
        ],
        sources: [
          { href: 'https://info.australia.gov.au/about-australia/facts-and-figures/time-zones-and-daylight-saving', text: 'Australian Government: Time zones and daylight saving' }
        ]
      },
      {
        id: 'wa-public-holidays-2027',
        h2: 'Western Australian public holidays in 2027',
        content: `Western Australia keeps its own dates for three holidays. The 2027 dates below are from the WA Government and the Fair Work Ombudsman, checked on 11 December 2026.

Labour Day is in early March. Western Australia Day is a June holiday that no other state has. The King's Birthday is in late September, where most states hold it in June, and the Fair Work Ombudsman notes that some regional areas of WA hold it on a different date. The WA Government has also announced changes to these dates from 2028, so check its page before planning beyond 2027.

A WA holiday is a normal working day in every other state. Your warehouse may be closed while east coast customers expect dispatch, so we agree last order times for each date and put them in the ad copy.`,
        table: {
          headers: ['Date in 2027', 'WA public holiday', 'Shared with other states?'],
          rows: [
            ['Monday 1 March', 'Labour Day', 'No, other states use other dates'],
            ['Monday 26 April', 'Anzac Day holiday', 'Partly, 25 April falls on a Sunday'],
            ['Monday 7 June', 'Western Australia Day', 'No, WA only'],
            ['Monday 27 September', 'King\'s Birthday', 'No, and some regional WA areas differ']
          ]
        },
        sources: [
          { href: 'https://www.wa.gov.au/service/employment/workplace-arrangements/public-holidays-western-australia', text: 'WA Government: Public holidays in Western Australia' },
          { href: 'https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays', text: 'Fair Work Ombudsman: 2027 public holidays' }
        ]
      },
      {
        id: 'perth-delivery',
        h2: 'Delivery to and from Perth',
        content: `Distance is the fact every Perth brand lives with. Australia Post's published estimates, checked on 11 December 2026, list Parcel Post at 2 to 4 business days within the same state and 3 to 6 business days interstate. Express Post is listed at 1 to 2 or more business days within the same state and 1 to 3 or more interstate.

Australia Post also says its next business day Express Post network runs between capital cities, and that for Perth it covers delivery into the CBD only. So a Perth warehouse and an east coast customer are usually days apart, and a brand on the east coast cannot promise next day delivery to most Perth suburbs.

We write the delivery promise from those published ranges and from your own dispatch data. Where WA customers get faster delivery than the rest of the country, we test creative that says so to a WA audience. Where interstate delivery is slower, the product page shows a separate estimate, so the ad does not promise what the parcel cannot do.`,
        sources: [
          { href: 'https://auspost.com.au/business/shipping/speeds-and-coverage', text: 'Australia Post: Delivery speeds and coverage for business' }
        ]
      },
      {
        id: 'wa-no-state-sales-tax',
        h2: 'No WA sales tax on top of GST',
        content: `Western Australia adds no state sales tax to online retail. GST is national, so a Perth brand uses one AUD price list and one break-even ROAS for the whole country. The GST math and the rule on showing a single total price are on the Australia page at /locations/australia.`,
        sources: [
          { href: 'https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/gst-for-non-resident-businesses/how-australian-gst-works', text: 'ATO: How Australian GST works' }
        ]
      },
      {
        id: 'perth-engagement',
        h2: 'Starting from Perth',
        content: `The first step is a free Brand Growth Audit with Gaurav Kapoor on video, usually in your evening. After that the work runs in four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

Because our working day is your night, the routine is written first. A report covers spend, revenue, the creatives that won and lost, and what we changed. Approvals are requested a full day ahead. We work with brands spending at least $10K to $20K a month on ads, or the AUD equivalent, and pricing is quoted after the audit. We have no published result from a Perth or Australian brand, so the proof below is agency-wide.`
      }
    ],
    proof: [
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS', note: 'Skincare, agency-wide result, not an Australian client', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide', href: '/meta-ads-agency' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Perth?',
        answer: 'No. Our only office is at 27 W 24th Street, Suite 702, New York, NY 10010. We have no office, team or meetings in Perth or anywhere in Australia. Perth brands work with us remotely, through written reports and a weekly video call in the Perth evening. If in-person meetings matter to you, choose a local agency.'
      },
      {
        question: 'What is the time difference between Perth and New York?',
        answer: 'Perth is 13 hours ahead while New York is on standard time and 12 hours ahead while New York is on daylight time, which in 2027 runs from 14 March to 7 November. Western Australia does not change its clocks. An 8am New York call is 9pm in Perth in the northern winter and 8pm for the rest of the year.'
      },
      {
        question: 'Does Perth have daylight saving?',
        answer: 'No. Western Australia does not observe daylight saving and stays on Australian Western Standard Time, eight hours ahead of UTC. That puts Perth two hours behind Sydney and Melbourne in winter and three hours behind from the first Sunday in October to the first Sunday in April. We state the time zone in sale copy for that reason.'
      },
      {
        question: 'Do you have results from Perth or WA brands?',
        answer: 'No. We have no published result from a Perth brand, a Western Australian brand or any Australian brand yet. Our proof is agency-wide: $50M+ in Meta ad spend managed, 30 to 50+ new ad creatives a month, and a published skincare case of $146,184 in 27 days at 3.64x ROAS. We will not present those as Australian results.'
      },
      {
        question: 'Can a Perth brand promise next day delivery to the east coast?',
        answer: 'Only if your carrier and dispatch data support it. Australia Post lists Express Post at 1 to 3 or more business days interstate and Parcel Post at 3 to 6 business days, checked on 11 December 2026. Its next business day network runs between capital cities, and for Perth covers the CBD only. We write delivery claims from your real numbers.'
      }
    ],
    related: ['/locations/australia', '/locations/sydney', '/locations/melbourne', '/locations/brisbane', '/locations', '/meta-ads-agency', '/tools/mer-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit in your Perth evening',
      text: 'Meet Gaurav on a video call at 8pm or 9pm your time. We review your ad account, creative, store and delivery promise, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Perth and Western Australia'
  },
  {
    path: '/locations/montreal',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency montreal',
    location: { city: 'Montreal', region: 'Quebec', country: 'CA' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Montreal | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Montreal brands can work with remotely from New York, in English: same clock, GST plus QST, French rules and Law 25 explained.',
    h1: 'Ecommerce Marketing Agency Montreal: Paid Growth on the Same Clock as New York',
    eyebrow: 'Montreal and Quebec',
    quickAnswer: {
      question: 'How does a New York agency work with a Montreal ecommerce brand?',
      answer: 'Remotely, in English, on the same clock. Montreal and New York both keep Eastern time, so the whole working day is shared. Brand Scaling has no Montreal office. We set accounts up for the 5 percent GST plus the 9.975 percent QST. French copy needs a native writer or reviewer on your side.'
    },
    intro: `If you are searching for an ecommerce marketing agency Montreal founders can work with hour by hour, here are the facts. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York. We have no office, team or meetings in Montreal or anywhere in Quebec. We work remotely, and we have no published result from a Canadian client yet, so the proof on this page is agency-wide.

One more thing up front. We work in English. We do not write French ad copy, French product pages or French emails. A Montreal brand needs a native French writer or reviewer on its own side, and we build the campaign structure and testing around that copy.

This page covers what is specific to Montreal and Quebec: the clock, the QST, the French language rules, Quebec's privacy law and the provincial holidays. CASL, PIPEDA and cross-border shipping are on our Canada page. Tax, language and privacy points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'montreal-same-clock',
        h2: 'Same time as New York, with one thing to watch',
        content: `Montreal and New York are on the same clock. Quebec's Legal Time Act sets Eastern Standard Time, five hours behind UTC, for the part of the province west of 63 degrees longitude, and Eastern Daylight Time from the second Sunday in March to the first Sunday in November. Those are the same change dates the US uses, so in 2027 both cities move on 14 March and 7 November. Checked on 11 December 2026.

In practice there is no overlap to plan. A 9am call is 9am for both of us, and a budget decision at 4pm on a Friday is made by both teams at once.

The thing to watch: in late October 2026 the Quebec government said it intends to end the twice-yearly clock change, and it had not decided whether to keep standard or daylight time. Nothing has changed in law as of 11 December 2026. If Quebec does stop changing its clocks while New York continues, the two cities would be an hour apart for part of the year. We will update this page and our call times if that happens.`,
        sources: [
          { href: 'https://www.legisquebec.gouv.qc.ca/en/document/cs/T-5.1', text: 'Légis Québec: Legal Time Act, chapter T-5.1' },
          { href: 'https://globalnews.ca/news/12124122/quebec-government-time-change/', text: 'Global News: Quebec government says it plans to end the time change' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'quebec-gst-qst',
        h2: 'GST plus QST: two taxes on a Quebec order',
        content: `An order delivered in Quebec carries two taxes. Revenu Québec lists the federal GST at 5 percent and the Quebec sales tax, the QST, at 9.975 percent. Both are calculated on the selling price before tax, so the combined rate is 14.975 percent. A C$100 basket costs the buyer C$114.98. Checked on 11 December 2026.

For the ad account, the working rules are the same as elsewhere in Canada, with a bigger number. Prices are shown in CAD before tax. Break-even ROAS is built on revenue before GST and QST. And because the tax at checkout is higher in Quebec than in Ontario or Alberta, a free shipping threshold or bundle price should be tested with the Quebec total in mind.

Sellers based outside Quebec are not automatically outside the QST. Revenu Québec publishes registration rules for suppliers outside Quebec, with a C$30,000 threshold over 12 months in the cases it describes. Which rule applies depends on how you are set up, so read those pages with your accountant before scaling Quebec spend.`,
        list: [
          'Break-even ROAS for Quebec orders built on revenue before GST and QST',
          'Purchase value sent to ad platforms checked, so tax does not inflate reported ROAS',
          'Shipping thresholds and bundles tested against the 14.975 percent total',
          'Quebec results read on their own line when the province is a large share of sales'
        ],
        sources: [
          { href: 'https://www.revenuquebec.ca/en/businesses/consumption-taxes/gsthst-and-qst/basic-rules-for-applying-the-gsthst-and-qst/tables-of-gst-and-qst-rates/', text: 'Revenu Québec: Tables of GST and QST rates' },
          { href: 'https://www.revenuquebec.ca/en/businesses/consumption-taxes/gsthst-and-qst/collecting-gst-and-qst/calculating-the-taxes/', text: 'Revenu Québec: Calculating the taxes' },
          { href: 'https://www.revenuquebec.ca/en/businesses/consumption-taxes/gsthst-and-qst/special-cases-gsthst-and-qst/suppliers-outside-quebec/qst-registration-for-suppliers-outside-quebec/registration-under-the-specified-system-suppliers-outside-quebec-who-are-registered-under-the-general-gsthst-system/', text: 'Revenu Québec: QST registration for suppliers outside Quebec' }
        ]
      },
      {
        id: 'montreal-french',
        h2: 'French comes first for a Montreal brand',
        content: `Our Canada page treats French as a question for brands selling into Quebec from outside. A brand based in Montreal is in a different position, because it has an establishment in the province.

The Charter of the French Language gives consumers the right to be informed and served in French, and it requires enterprises that offer goods or services to consumers to respect that right. Section 52 requires catalogues, brochures and similar publications to be in French, whatever the medium. The Office québécois de la langue française says commercial publications on websites and social media aimed at the Quebec market must be in French. Another language may be used as well, as long as the French version is at least equivalent. The Office also notes that the Charter does not require French with customers outside Quebec. Checked on 11 December 2026.

Here is what we do and do not do. We do not write French. Your native French writer or reviewer supplies or approves every French ad, page and email. We plan the angles, build French and English campaigns separately, and report each language on its own numbers. How the Charter applies to your business is a question for a Quebec lawyer.`,
        sources: [
          { href: 'https://www.legisquebec.gouv.qc.ca/en/document/cs/c-11', text: 'Légis Québec: Charter of the French language, chapter C-11' },
          { href: 'https://www.oqlf.gouv.qc.ca/francisation/droits_linguistiques/droits/langue-du-commerce-et-des-affaires.html', text: 'Office québécois de la langue française: Langue du commerce et des affaires' },
          { href: 'https://www.quebec.ca/culture/langue-francaise/exercer-droits-langue-francaise/obligations', text: 'Gouvernement du Québec: Obligations en matière de langue française' }
        ]
      },
      {
        id: 'quebec-law-25',
        h2: 'Law 25 and the rule on advertising to children',
        content: `Quebec has its own private sector privacy law, the Act respecting the protection of personal information in the private sector, updated by what is known as Law 25. The regulator is the Commission d'accès à l'information. Its guidance sets out duties that reach a marketing setup. Checked on 11 December 2026.

A person in charge of the protection of personal information must be identified, and that person's title and contact details published on the company website. Consent must be manifest, free, informed and given for specific purposes. And when a business collects personal information with technology that can identify, locate or profile a person, it must say so first, and those functions cannot be switched on by default. How that applies to ad pixels and similar tags on your store is a question to settle with privacy counsel before launch. Our part is to set up the consent tool and the Conversions API to match the answer.

Quebec also has an advertising rule most provinces do not. Section 248 of the Consumer Protection Act prohibits commercial advertising directed at children under 13, subject to the regulations, and the Office de la protection du consommateur enforces it. If you sell toys, kids' products or family goods, we review audience and creative choices for Quebec with that rule in mind.`,
        sources: [
          { href: 'https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25', text: 'Commission d\'accès à l\'information: Principaux changements, Loi 25' },
          { href: 'https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/collecte-renseignements-personnels_entreprises', text: 'Commission d\'accès à l\'information: Collecte de renseignements personnels, entreprises' },
          { href: 'https://www.opc.gouv.qc.ca/en/consumer/topic/illegal-practice/advertising-children', text: 'Office de la protection du consommateur: Advertising directed at children' }
        ]
      },
      {
        id: 'quebec-holidays-2027',
        h2: 'Quebec statutory holidays in 2027',
        content: `Quebec's labour standards body, the CNESST, lists eight statutory holidays. Two are different from the rest of Canada. The Monday before 25 May is National Patriots' Day in Quebec, on the same Monday other provinces call Victoria Day. And 24 June is the Quebec national holiday, which no other province has, one week before Canada Day. Late June is a stretch of two short weeks in a row for a Montreal team.

Boxing Day is not on the CNESST list. Shoppers still treat 26 December as a sale day, so the offer is planned ahead. The dates below were checked on 11 December 2026.`,
        table: {
          headers: ['Quebec statutory holiday', '2027 date', 'Planning note'],
          rows: [
            ['New Year\'s Day', 'Friday 1 January', 'Approvals needed before the break'],
            ['Good Friday or Easter Monday', 'Friday 26 March or Monday 29 March', 'Employer chooses which day'],
            ['National Patriots\' Day', 'Monday 24 May', 'Victoria Day elsewhere in Canada'],
            ['Quebec national holiday', 'Thursday 24 June', 'Quebec only'],
            ['Canada Day', 'Thursday 1 July', 'One week after 24 June'],
            ['Labour Day', 'Monday 6 September', 'Long weekend, creative scheduled ahead'],
            ['Thanksgiving', 'Monday 11 October', 'Start of the Q4 run'],
            ['Christmas Day', 'Saturday 25 December', 'Boxing Day offer planned in advance']
          ]
        },
        sources: [
          { href: 'https://www.cnesst.gouv.qc.ca/en/working-conditions/leave/statutory-holidays/statutory-holidays', text: 'CNESST: Statutory holidays in Quebec' }
        ]
      },
      {
        id: 'montreal-engagement',
        h2: 'How a Montreal engagement runs',
        content: `It starts with a free Brand Growth Audit with Gaurav Kapoor over video, at any hour of your working day. Then four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90. In Foundation we agree who on your side writes or reviews French, and how long approval takes, so French creative is never the reason a test starts late.

Pricing is quoted after the audit. We work with brands spending at least $10K to $20K a month on ads, or the CAD equivalent.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide, not Montreal-specific', href: '/meta-ads-agency' },
      { value: '11.6x ROAS', label: '$2.3M in sales on $200K Meta spend, full year', note: 'Agency-wide result, not a Canadian client', href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide, in English', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Montreal?',
        answer: 'No. Our only office is in New York, at 27 W 24th Street, Suite 702. We have no office, team or in-person meetings in Montreal or elsewhere in Quebec. We work with Montreal brands remotely over video and written reports. Both cities keep Eastern time, so calls and decisions happen during your normal working day.'
      },
      {
        question: 'Do you write French ad copy for Montreal brands?',
        answer: 'No. We work in English and do not claim French copywriting. French ads, product pages and emails need a native French writer or reviewer on your side. We plan the angles, build separate French and English campaigns and read the results, so each language is judged on its own numbers and not blended into one average.'
      },
      {
        question: 'What sales tax applies to an order delivered in Quebec?',
        answer: 'Two taxes. Revenu Québec lists the GST at 5 percent and the QST at 9.975 percent, both on the price before tax, for a combined 14.975 percent. Checked on 11 December 2026. Prices are normally shown before tax. This is general information, not tax advice, so confirm your own obligations with an accountant.'
      },
      {
        question: 'Does a Montreal store have to be in French?',
        answer: 'The Office québécois de la langue française says commercial publications on websites and social media aimed at the Quebec market must be in French, and may also appear in another language if the French version is at least equivalent. How that applies to your business is a legal question. This is general information, not legal advice.'
      },
      {
        question: 'Have you published a result for a Montreal or Quebec brand?',
        answer: 'No. We have no published result from Montreal, Quebec or anywhere in Canada yet, and we will not imply one. Our proof is agency-wide: $50M+ in Meta ad spend managed, $2.3M in sales at 11.6x ROAS on $200K of Meta spend over a full year, and 30 to 50+ new ad creatives a month.'
      }
    ],
    related: ['/locations/canada', '/locations/toronto', '/locations/vancouver', '/locations/calgary', '/locations', '/klaviyo-agency', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit on Eastern time',
      text: 'Meet Gaurav on a video call during your working day. We review your ad account, creative, store and margins before GST and QST, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing, in English, for brands in Montreal and Quebec'
  },
  {
    path: '/locations/calgary',
    kind: 'location',
    primaryKeyword: 'ecommerce marketing agency calgary',
    location: { city: 'Calgary', region: 'Alberta', country: 'CA' },
    published: '2026-12-11',
    updated: '2026-12-11',
    titleTag: 'Ecommerce Marketing Agency Calgary | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency Calgary brands can work with remotely from New York: one to two hours apart on Alberta Time, 5% GST only and Alberta holidays.',
    h1: 'Ecommerce Marketing Agency Calgary: Paid Growth on Alberta Time',
    eyebrow: 'Calgary and Alberta',
    quickAnswer: {
      question: 'How does a New York agency work with a Calgary ecommerce brand?',
      answer: 'Remotely, with almost the whole working day shared. Alberta stopped changing its clocks on 1 November 2026, so Calgary is one hour behind New York in winter and two in summer. Brand Scaling has no Calgary office. We set accounts up for Alberta\'s 5 percent GST with no provincial sales tax, and for Alberta holidays.'
    },
    intro: `If you are searching for an ecommerce marketing agency Calgary founders can work with in real time, here is the plain version. Brand Scaling has one office, at 27 W 24th Street, Suite 702, New York. We have no office, team or meetings in Calgary or anywhere in Alberta. We work remotely, and we have no published result from a Canadian client yet, so the proof on this page is agency-wide.

This page covers only what is specific to Calgary and Alberta: the new year-round clock, the absence of a provincial sales tax, Alberta's general holidays and the provincial privacy law. The national rules, including CASL, cross-border shipping and Quebec French, are on our Canada page. Tax and privacy points are general information, not legal or tax advice.`,
    sections: [
      {
        id: 'alberta-time',
        h2: 'Alberta Time: one hour behind New York in winter, two in summer',
        content: `Alberta has ended its twice-yearly clock change. The province did not turn its clocks back on 1 November 2026 and now keeps what it calls Alberta Time, six hours behind UTC, all year. That is the offset Alberta used to keep only in summer. Checked against the Government of Alberta on 11 December 2026.

New York still changes twice a year, so the gap is no longer fixed. Right now Calgary is one hour behind New York. From 14 March 2027, when New York moves to daylight time, the gap is two hours, until 7 November 2027.

Either way, nearly all of your day overlaps with ours. A 9am Calgary call is 10am in New York in winter and 11am in summer. The only part to plan is your late afternoon, after New York has finished, so we schedule creative approvals and budget decisions before 3pm in Calgary.

One side effect: British Columbia also keeps one time all year, seven hours behind UTC, so Calgary is now a steady one hour ahead of Vancouver. If your calendar tools or scheduled sends still assume the old winter offset, check them.`,
        table: {
          headers: ['Period', 'Calgary vs New York', '9am in Calgary is', '5pm in New York is'],
          rows: [
            ['Now until 14 March 2027', '1 hour behind', '10am in New York', '4pm in Calgary'],
            ['14 March to 7 November 2027', '2 hours behind', '11am in New York', '3pm in Calgary'],
            ['From 7 November 2027', '1 hour behind', '10am in New York', '4pm in Calgary']
          ]
        },
        sources: [
          { href: 'https://www.alberta.ca/albertas-new-time-system-abt', text: 'Government of Alberta: Alberta\'s new time system (ABT)' },
          { href: 'https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time', text: 'Government of British Columbia: B.C.\'s new time zone (Pacific time)' },
          { href: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst', text: 'NIST: Daylight Saving Time rules' }
        ]
      },
      {
        id: 'alberta-no-pst',
        h2: 'Alberta has no provincial sales tax',
        content: `Alberta has no provincial sales tax. An order delivered in Alberta carries the 5 percent federal GST and nothing else, which is the lowest combined rate in Canada, going by the Canada Revenue Agency's rate table. A C$100 basket costs an Alberta buyer C$105. Checked on 11 December 2026.

That is good news for local customers. It does not make the rest of Canada simpler for a Calgary brand. Tax follows the delivery address, not the store, so your Ontario, B.C. and Quebec orders still carry their own rates, set out on the Canada page. Other provinces also have their own registration rules for sellers outside their borders, so ask your accountant which apply to you.

In the ad account, three things follow. Break-even ROAS is built on pre-tax revenue. The purchase value your store sends to ad platforms is checked, so tax collected for other provinces does not inflate reported ROAS. And when you test a free shipping threshold, remember an Alberta buyer sees a lower checkout total than a buyer in a higher tax province, so the same threshold can convert differently.`,
        list: [
          'Alberta orders: GST at 5 percent only',
          'Orders to other provinces: the rate of the delivery address applies',
          'Break-even ROAS built on revenue before tax',
          'Shipping thresholds read by province when Alberta is a large share of sales'
        ],
        sources: [
          { href: 'https://www.alberta.ca/about-tra', text: 'Government of Alberta: About Tax and Revenue Administration' },
          { href: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html', text: 'Canada Revenue Agency: GST/HST calculator and rates' }
        ]
      },
      {
        id: 'alberta-general-holidays-2027',
        h2: 'Alberta general holidays in 2027',
        content: `Alberta's employment standards list nine general holidays. Three more days are optional, which means each employer decides: Easter Monday, Heritage Day on the first Monday of August, and Boxing Day. So we do not assume your team is off on 2 August or 26 December. We ask.

That question matters most for Boxing Day. Shoppers treat 26 December as a sale day whether or not your office is open, so the offer and creative are approved well ahead and budgets stay live. The dates below were checked on 11 December 2026.`,
        table: {
          headers: ['Alberta holiday', '2027 date', 'Status'],
          rows: [
            ['New Year\'s Day', 'Friday 1 January', 'General holiday'],
            ['Alberta Family Day', 'Monday 15 February', 'General holiday'],
            ['Good Friday', 'Friday 26 March', 'General holiday'],
            ['Victoria Day', 'Monday 24 May', 'General holiday'],
            ['Canada Day', 'Thursday 1 July', 'General holiday'],
            ['Heritage Day', 'Monday 2 August', 'Optional, employer decides'],
            ['Labour Day', 'Monday 6 September', 'General holiday'],
            ['Thanksgiving', 'Monday 11 October', 'General holiday'],
            ['Remembrance Day', 'Thursday 11 November', 'General holiday, two weeks before Black Friday'],
            ['Christmas Day', 'Saturday 25 December', 'General holiday'],
            ['Boxing Day', 'Sunday 26 December', 'Optional, employer decides']
          ]
        },
        sources: [
          { href: 'https://www.alberta.ca/alberta-general-holidays', text: 'Government of Alberta: Alberta general holidays' }
        ]
      },
      {
        id: 'alberta-pipa',
        h2: 'Alberta has its own privacy law',
        content: `Alberta is one of three provinces with its own private sector privacy law. The Office of the Privacy Commissioner of Canada says Alberta's Personal Information Protection Act, known as PIPA, was deemed substantially similar to the federal law in 2004. It covers how provincially regulated organizations collect, use and disclose personal information inside Alberta. The federal law, PIPEDA, still applies when personal information crosses provincial or national borders in the course of commercial activity, which describes most ecommerce data.

For a Calgary brand, that means two laws can be in play at once, and which one applies is decided case by case. The practical work on our side does not change: a clear privacy notice, a consent tool that works, and server-side events sent through the Conversions API so ad platforms receive reliable purchase data. Email and SMS consent falls under the national anti-spam law, covered on the Canada page.`,
        sources: [
          { href: 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/r_o_p/prov-pipeda/', text: 'Office of the Privacy Commissioner of Canada: Provincial laws that may apply instead of PIPEDA' },
          { href: 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/02_05_d_15/', text: 'Office of the Privacy Commissioner of Canada: Summary of privacy laws in Canada' }
        ]
      },
      {
        id: 'calgary-engagement',
        h2: 'How a Calgary engagement runs',
        content: `It starts with a free Brand Growth Audit with Gaurav Kapoor over video, booked in your morning. Then four phases: Foundation in days 1 to 14, Test in days 15 to 45, Optimize in days 45 to 90 and Scale from day 90.

The week has a simple shape. One live call sits in your morning, when both teams are at their desks. A written report covers spend, revenue, MER, the creatives that won and lost, and what we changed. Anything that needs your approval reaches you before 3pm Calgary time, so it can launch the same day.

Pricing is quoted after the audit. We work with brands spending at least $10K to $20K a month on ads, or the CAD equivalent. We have no published result from a Calgary, Alberta or Canadian brand, and the proof below is agency-wide.`
      }
    ],
    proof: [
      { value: '$50M+', label: 'Meta ad spend managed', note: 'Across our client accounts, agency-wide, not Calgary-specific', href: '/meta-ads-agency' },
      { value: '$146,184', label: 'In 27 days at 3.64x ROAS, skincare', note: 'Agency-wide result, not a Canadian client', href: '/cases/skincare-case-study-146184-in-27-days' },
      { value: '30 to 50+', label: 'New ad creatives a month', note: 'Delivered to partner brands, agency-wide', href: '/creative-strategy-agency' }
    ],
    faqs: [
      {
        question: 'Do you have an office in Calgary?',
        answer: 'No. Our only office is in New York, at 27 W 24th Street, Suite 702. We have no office, team or in-person meetings in Calgary or elsewhere in Alberta. We work with Calgary brands remotely, with live video calls in the Calgary morning, when both teams are at their desks, and written reports in between.'
      },
      {
        question: 'What is the time difference between Calgary and New York now?',
        answer: 'Checked on 11 December 2026, Calgary is one hour behind New York. Alberta stopped changing its clocks on 1 November 2026 and stays six hours behind UTC all year. New York still moves to daylight time, on 14 March in 2027, and from then until 7 November 2027 the gap is two hours.'
      },
      {
        question: 'Does Alberta charge provincial sales tax on online orders?',
        answer: 'No. Alberta has no provincial sales tax, so an order delivered in Alberta carries only the 5 percent federal GST, checked on 11 December 2026. Orders you ship to other provinces carry the rate of the delivery address. This is general information, not tax advice, so confirm your own obligations with an accountant.'
      },
      {
        question: 'Is Boxing Day a holiday in Alberta?',
        answer: 'It is optional. Alberta lists nine general holidays, and Boxing Day, Easter Monday and Heritage Day are optional days that each employer can choose to recognize. Shoppers still treat 26 December as a sale day, so we plan the Boxing Day offer and creative in advance, keep budgets live, and ask who on your team is working.'
      },
      {
        question: 'Have you worked with Calgary or Alberta brands before?',
        answer: 'We have no published result from a Canadian client yet, so we will not claim one for Calgary or Alberta. Our proof is agency-wide: $50M+ in Meta ad spend managed, $146,184 in 27 days at 3.64x ROAS for a skincare brand, and 30 to 50+ new ad creatives a month. The free audit shows whether we are a fit.'
      }
    ],
    related: ['/locations/canada', '/locations/toronto', '/locations/vancouver', '/locations/montreal', '/locations', '/meta-ads-agency', '/tools/break-even-roas-calculator'],
    cta: {
      heading: 'Book a free Brand Growth Audit in your Calgary morning',
      text: 'Meet Gaurav on a video call before lunch your time. We review your ad account, creative, store and pre-tax margins in CAD, and tell you what to fix first.'
    },
    serviceType: 'Ecommerce performance marketing for brands in Calgary and Alberta'
  }
];
