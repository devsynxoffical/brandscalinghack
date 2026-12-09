# Ecommerce Attribution: Blended ROAS, Attribution Windows and the Conversions API

URL: https://www.brandscalinghacks.com/glossary/attribution
Summary: Ecommerce attribution explained for DTC brands: blended ROAS, attribution windows and the Conversions API, and why Meta and Shopify numbers differ.

[Home](https://www.brandscalinghacks.com/) / [Glossary](https://www.brandscalinghacks.com/glossary) / Attribution

        By [Gaurav Kapoor](https://www.brandscalinghacks.com/about), Founder, Brand Scaling · Updated 2026-12-09

        Attribution is the question of which marketing gets credit for a sale. This guide covers the three ideas a DTC founder needs: the blended number that ignores platform claims, the window each platform uses to count a sale, and the server-side connection that keeps the data flowing.
We use platform numbers to manage campaigns and blended numbers to judge the month.

        
## How does attribution work for an ecommerce brand?
Each ad platform credits itself for sales inside its own attribution window, so platform totals overlap and rarely match Shopify. Blended ROAS fixes the view by dividing total store revenue by total ad spend. The Conversions API improves the data each platform receives, so its reporting and delivery are closer to real orders.

        
        
        
          Blended ROAS: What It Is and How to Calculate It
          Blended ROAS is total store revenue divided by total ad spend across all channels, measuring overall advertising efficiency without relying on platform attribution.
Formula: Blended ROAS = total revenue / total ad spend
Blended ROAS is total store revenue divided by total ad spend across every channel for the same period. Unlike platform ROAS, it does not rely on Meta, Google or TikTok attribution. It shows how efficiently all your advertising works together and is the most reliable top-line number for deciding whether to scale.
Blended ROAS is your total revenue divided by your total ad spend, across all channels, for the same time period. It is a store-level view of advertising efficiency that ignores how each platform attributes sales.
Platform ROAS figures often overlap. Meta, Google and TikTok can each claim credit for the same order, so adding up their reported revenue frequently gives more than your store actually took in. Blended ROAS avoids that by starting from the revenue your store really recorded.

          
          
          
          
          
        
          Blended ROAS formula and how to calculate it
          The formula is blended ROAS equals total revenue divided by total ad spend. Use net store revenue and add together spend from every paid platform for the same dates.
Worked example (illustrative numbers): in a month, a brand spends $70,000 on Meta and $30,000 on Google, for $100,000 in total. Shopify shows $400,000 of revenue. Blended ROAS is $400,000 divided by $100,000, or 4.0x.
Now look at the platforms. Meta reports $260,000 of revenue, a ROAS of about 3.71x. Google reports $110,000, about 3.67x. Together they claim $370,000, and the remaining $30,000 came from email, organic and direct traffic that ads may have influenced. Blended ROAS captures the whole picture in one number.
Blended ROAS is very close to [MER](https://www.brandscalinghacks.com/glossary/ecommerce-kpis). The usual difference is that MER can include non-ad marketing costs like agency fees and creators, while blended ROAS counts ad spend only.

          
          
          
          
          
        
          What a healthy blended ROAS depends on
          The right blended ROAS starts with your contribution margin. Divide 1 by your margin before marketing to find break-even, then add room for fixed costs and profit. For reference, the 25 [case studies](https://www.brandscalinghacks.com/case-studies) published on our site show a median ROAS of 3.97x, with the middle half between 3.61x and 4.39x and a full range from 2.06x to 11.6x. Those are our own client results, not an industry benchmark, and your target should come from your numbers. Factors include:

          - Contribution margin: higher margins allow a lower blended ROAS.
- Repeat revenue share: a large returning customer base lifts blended ROAS without new ad efficiency.
- Growth goals: brands buying market share may run lower blended ROAS on purpose.
- Seasonality: Q4 and launches move both revenue and costs.
- Channel mix: search, social and retention channels each contribute differently.

          
          
          
          
        
          How to improve blended ROAS
          Improve the store first. Higher conversion rate and AOV raise revenue from the same ad spend across every channel at once. Then improve the ads: fresh creative, clean tracking through the Conversions API and a sensible campaign structure all lower acquisition costs.
Grow retention so [email and SMS](https://www.brandscalinghacks.com/klaviyo-agency) bring in revenue without extra ad spend. When scaling, raise budgets in steps, often 20% to 30% at a time, and watch blended ROAS weekly rather than daily. A gentle decline as spend rises is normal, while a sharp drop usually means [creative fatigue](https://www.brandscalinghacks.com/glossary/meta-ads-metrics) or saturation.
Also check that each channel earns its place. Pause a small channel for a short, controlled period and watch total revenue. If blended ROAS rises and revenue barely moves, that spend was not adding much.

          
          
          
          
          
        
          Common blended ROAS mistakes
          
          - Adding up platform-reported revenue and calling it blended ROAS.
- Comparing periods with very different promotions or email sends.
- Forgetting a channel, such as TikTok or influencer whitelisting, in total spend.
- Judging blended ROAS without knowing your break-even figure.
- Ignoring new customer revenue, which can fall while blended ROAS looks stable.

          
          
          
          
        
          Attribution Window: What It Means for Your Ad Results
          An attribution window is the period after an ad click or view during which a purchase is credited to that ad by the ad platform.
An attribution window is the period after someone clicks or views an ad during which a purchase is credited to that ad. On Meta, a common setting is 7-day click and 1-day view. Longer windows credit more sales to ads, shorter windows credit fewer, so the window you choose changes reported ROAS.
An attribution window is the time limit an ad platform uses to decide whether a sale counts as a result of your ad. If someone clicks your Meta ad and buys three days later, a 7-day click attribution window credits the ad with that sale. A 1-day click window does not.
Windows come in two kinds. Click-through windows count purchases after someone clicked the ad. View-through windows count purchases after someone saw the ad but did not click. Understanding both explains why Ads Manager, Google Analytics and Shopify rarely agree on how many sales your ads drove.

          
          
          
          
          
        
          How attribution windows work and how to read them
          There is no formula in the usual sense. The window is a rule: count a conversion if it happens within X days of a click or Y days of a view. Meta lets you choose the setting used to optimise and report a campaign, and you can compare windows side by side in Ads Manager to see how results change.
Worked example (illustrative numbers): a campaign spends $5,000. Under 7-day click, Meta reports 100 purchases. Under 1-day click, it reports 70. With a $90 average order value, 7-day click ROAS is $9,000 divided by $5,000, or 1.8x. 1-day click ROAS is $6,300 divided by $5,000, or 1.26x.
Nothing about the campaign changed. Only the counting rule did. That is why you should always state the window next to any ROAS figure, and why comparing campaigns reported on different windows is misleading.

          
          
          
          
          
        
          Attribution window: what the right window depends on
          No single window is correct for every brand. The best choice reflects how long your customers usually take to decide, and how much you trust view-through credit. A low-priced impulse product may sell mostly within a day of the click, while a premium item may take a week or more of consideration. Key factors are:

          - Consideration time: higher priced products usually justify a longer click window.
- Purchase cycle: repeat and replenishment buyers often convert quickly.
- Role of view-through: video-heavy accounts may see many view-through conversions, some of which would have happened anyway.
- Optimisation signal: the window affects which conversions Meta learns from, not just what it reports.
- Reporting consistency: your team and any agency should use the same window when comparing results.

          
          
          
          
        
          How to use attribution windows well
          Pick one standard window for optimisation and reporting, then stick with it so results are comparable over time. Many [DTC brands](https://www.brandscalinghacks.com/blog/dtc-brands) use 7-day click with 1-day view as the default and also look at 1-day click as a stricter view.
Check the gap between click and view results. If a large share of reported purchases comes from 1-day view, test whether those sales are incremental, for example by watching what happens to store revenue when spend changes. Pair platform data with store-level metrics such as blended ROAS and MER, which do not depend on attribution at all. And make sure your pixel and Conversions API are reporting cleanly, because a perfect window is useless if events go missing. Our guide to what ROAS means explains how to read platform ROAS against these store numbers.

          
          
          
          
          
        
          Common attribution window mistakes
          
          - Comparing ROAS from campaigns or reports that use different windows.
- Switching windows to make results look better before a review.
- Treating every view-through conversion as fully caused by the ad.
- Expecting Meta, Google and Shopify numbers to match when each uses different attribution rules.
- Ignoring that Meta optimises toward the conversions counted in its window, so the setting affects delivery too.

          
          
          
          
        
          Conversions API: What It Is and Why DTC Brands Need It
          The Conversions API is Meta's server-side tracking tool that sends website events like purchases directly from your server to Meta for attribution and optimisation.
The Conversions API, often called CAPI, is Meta's server-side tracking tool. It sends events such as purchases and add to carts directly from your store's server to Meta, instead of relying only on the browser pixel. That fills gaps caused by ad blockers and browser privacy limits, giving Meta better data to optimise your campaigns.
The Conversions API is a way to send customer events from your website's server straight to Meta. It works alongside the Meta pixel, which tracks events in the visitor's browser. Because browsers, ad blockers and privacy settings can stop the pixel from firing, the conversions api acts as a second, more reliable line of tracking.
For ecommerce brands, this matters because Meta's delivery system learns from purchase data. The more accurately purchases are reported, the better Meta can find similar buyers. TikTok and Google have their own server-side tools that work on the same principle.

          
          
          
          
          
        
          How the Conversions API works
          When a customer views a product, adds to cart or buys, your store sends that event to Meta from the server, along with hashed customer details such as email and phone number. Meta matches those details to user accounts to attribute the event. Because the pixel often sends the same event from the browser, each event carries an event ID so Meta can remove duplicates.
On Shopify, the simplest route is connecting the Facebook and Instagram sales channel with maximum data sharing, which turns on server-side events. Other platforms use partner integrations or a custom setup.
Worked example (illustrative numbers): a store records 1,000 orders in a week but the pixel reports only 820, so Meta sees 82% of purchases. After setting up CAPI with deduplication, Meta reports 950, or 95%. The campaigns have not changed, but Meta now learns from 130 more purchases each week.

          
          
          
          
          
        
          Conversions API: what good tracking depends on
          There is no perfect match between store orders and Meta-reported purchases, because attribution windows and cross-device behaviour always create gaps. The goal is to send as many accurate events as possible, deduplicated, with strong customer information. Meta's Events Manager shows an Event Match Quality score out of 10 for each event, which is a useful guide. Quality depends on:

          - Customer parameters sent: email, phone, name, location and external ID all improve matching.
- Deduplication: browser and server events need matching event IDs.
- Event timing: events should be sent close to when they happen.
- Coverage: key events such as view content, add to cart, initiate checkout and purchase should all be sent.
- Consent handling: tracking must respect the privacy rules in each market you sell to.

          
          
          
          
        
          How to improve Conversions API data
          Start by checking Events Manager for each core event. Look for warnings about duplicate events, missing parameters or low match quality. If purchase match quality is low, send more customer information where you have consent, especially email and phone at checkout.
Compare Meta-reported purchases with store orders each week. A large, sudden gap usually means something broke, such as a theme change, a new checkout app or an expired integration. Test the full purchase flow after any store update. Make sure purchase value and currency are passed correctly, because value-based optimisation and ROAS reporting depend on them. Tracking and CAPI are the first job in our Foundation phase, during the first 14 days of every engagement.

          
          
          
          
          
        
          Common Conversions API mistakes
          
          - Sending server and browser events without matching event IDs, which double counts purchases.
- Passing too few customer details, leaving match quality low.
- Installing several apps that all send purchase events.
- Sending purchase values without currency or with tax and shipping handled inconsistently.
- Assuming setup is permanent and never checking it after store changes.

          
          
          
          
        
        
        
## Proof from real accounts
- 3.97x Median published case ROAS: 25 cases; middle half 3.61x to 4.39x ([see the proof](https://www.brandscalinghacks.com/case-studies))
- 11.6x Highest published ROAS: $2.3M in sales on $200K Meta spend in a year ([see the proof](https://www.brandscalinghacks.com/cases/dtc-case-study-2-3m-sales-at-11-6x-roas))
- 4.39x ROAS for a skincare brand: $115,416 on $26,271 spend ([see the proof](https://www.brandscalinghacks.com/cases/skincare-case-study-115416-in-20-days))

        
## Frequently asked questions

### What is the difference between blended ROAS and platform ROAS?
Platform ROAS is calculated by one ad platform using only the sales it attributes to its own ads. Blended ROAS divides all store revenue by all ad spend, with no attribution involved. Platform ROAS helps you optimise within a channel, while blended ROAS tells you whether total advertising is paying off for the business.

### Is blended ROAS the same as MER?
They are very similar and many brands use the terms interchangeably. The usual distinction is that blended ROAS divides revenue by ad spend only, while MER can divide by all marketing costs, including agency fees, creator payments and tools. Choose one definition, write it down and use it consistently in reports.

### What is the default attribution window on Meta?
For most sales campaigns Meta uses 7-day click and 1-day view as the standard setting. That means a purchase is credited if it happens within seven days of a click or one day of a view. You can compare other windows in Ads Manager reporting to see how results change, which helps you judge how much credit is coming from views.

### Should I use 1-day click or 7-day click?
It depends on how long your customers take to buy. A 7-day click window suits products with some consideration time, while 1-day click gives a stricter, more conservative view. Many brands optimise on 7-day click and also review 1-day click results. Whatever you choose, use it consistently so results can be compared over time.

### Do I still need the Meta pixel if I use the Conversions API?
Yes. Meta recommends using both together. The pixel captures browser events and some details the server may not have, while the Conversions API fills gaps when the browser blocks tracking. With deduplication through matching event IDs, Meta combines the two into one more complete record of what customers did on your site.

### How do I set up the Conversions API on Shopify?
The usual route is through the Facebook and Instagram sales channel app. Connect your Meta business account, pixel and catalogue, then choose the maximum data sharing setting, which enables server-side events. Afterwards, check Events Manager to confirm purchases arrive from both browser and server and are being deduplicated correctly.

        
## Related
- [What Is ROAS? Formula, Meaning & Examples](https://www.brandscalinghacks.com/blog/what-is-roas)
- [MER Calculator](https://www.brandscalinghacks.com/tools/mer-calculator)
- [Ecommerce KPIs: The Metrics That Decide Whether a DTC Brand Makes Money](https://www.brandscalinghacks.com/glossary/ecommerce-kpis)
- [Ecommerce Marketing Glossary for DTC Brands](https://www.brandscalinghacks.com/glossary)
- [Facebook Ads for Shopify: The 2026 Setup](https://www.brandscalinghacks.com/blog/facebook-ads-for-shopify)
- [Meta Ads Metrics and Terms for Ecommerce Brands](https://www.brandscalinghacks.com/glossary/meta-ads-metrics)

        
## Want a clear view of what your ads really return?
Book a Brand Growth Audit. We reconcile your platform reporting with store revenue and set blended ROAS targets based on your margins. [Book a Brand Growth Audit](https://www.brandscalinghacks.com/book).

      
## Explore more

### Related terms
- [Ecommerce KPIs: MER, CAC, LTV, AOV Explained](https://www.brandscalinghacks.com/glossary/ecommerce-kpis)
- [Meta Ads Metrics: CPM, CPC, CTR and More](https://www.brandscalinghacks.com/glossary/meta-ads-metrics)
- [Shopify Terms: Shop Pay, Payments, Flow](https://www.brandscalinghacks.com/glossary/shopify-terms)

### Free tools
- [CAC Calculator](https://www.brandscalinghacks.com/tools/cac-calculator)
- [LTV Calculator](https://www.brandscalinghacks.com/tools/ltv-calculator)

### Services
- [Direct-response creatives and UGC](https://www.brandscalinghacks.com/viral-creatives)
- [TikTok Shop Agency](https://www.brandscalinghacks.com/tiktok-shop-agency)

---
Brand Scaling (Brand Scaling Hacks LLC), 27 W 24th Street, Suite 702, New York, NY 10010. Email: info@brandscalinghacks.com. Book a free Brand Growth Audit: https://www.brandscalinghacks.com/book
More for AI agents: https://www.brandscalinghacks.com/llms.txt
