# Facebook Ads for Shopify: The 2026 Setup

URL: https://www.brandscalinghacks.com/blog/facebook-ads-for-shopify
Summary: Facebook ads for Shopify, set up right: connect the Facebook and Instagram app, pixel and Conversions API, first campaign, budget and creative plan.

By [Gaurav Kapoor](https://www.brandscalinghacks.com/about), Founder, Brand Scaling · Updated 2026-12-26

      Direct Answer: To run Facebook ads for a Shopify store in 2026, connect Shopify's Facebook and Instagram app to your Meta Business account, turn on the pixel and Conversions API with maximum data sharing, verify your domain, then launch one Advantage+ sales campaign with 5 to 10 different creatives. Start with a daily budget you can hold for 7 days without touching it, and judge results on cost per purchase, not clicks.

      
      Facebook ads for Shopify: Paid campaigns on Facebook and Instagram, bought through Meta Ads Manager, that send shoppers to a Shopify store and are optimised for purchases. Shopify's Facebook and Instagram app connects the store's product catalog, pixel and Conversions API so Meta can see who bought and find more people like them.

      
        
## Before you start: what you need

        Most broken Shopify ad accounts were broken on day one: a pixel installed twice, a personal ad account, a catalog that never synced. Fifteen minutes on this checklist saves weeks of bad data.

        - A Meta Business account (business.facebook.com) that you own, not one owned by a freelancer.
- An ad account inside that Business account, with a payment method and the correct currency and time zone. Currency cannot be changed later.
- A Facebook page and an Instagram professional account for the brand, both added to the Business account.
- Admin access to the Shopify store.
- A clean product catalog in Shopify: titles, prices, images and stock that you would be happy to show in an ad.
- Your store domain ready to verify (you will need access to DNS or the ability to upload a file or meta tag).

        
        
        
      
        
## How to connect Facebook ads to Shopify

        The connection runs through one Shopify app. It replaces the old method of pasting pixel code into your theme, and it is the only setup we recommend for Shopify stores.

        
        
        
        
### 1. Install the Facebook and Instagram app
In Shopify admin, open the Shopify App Store and install the Facebook and Instagram app published by Meta. If an old pixel snippet is still pasted in your theme code, remove it first, or every event will be counted twice.

### 2. Connect your business assets
The app walks you through choosing the Business account, ad account, Facebook page, Instagram account and pixel (dataset). Pick the assets owned by your Business account. If you see assets you do not recognise, stop and clean up access in Business Settings first.

### 3. Set data sharing to maximum
The app offers several data sharing levels. Choose the maximum level. This turns on the [Conversions API](https://www.brandscalinghacks.com/glossary/attribution), which sends purchase events from Shopify's servers to Meta as well as from the browser. Browser-only tracking misses a share of purchases because of ad blockers and privacy settings; server events fill that gap, and Meta deduplicates the two.

### 4. Verify your domain and sync the catalog
In Meta Business Settings, add and verify your store domain. Then confirm that the product catalog has synced from Shopify and that products show as approved. A synced catalog unlocks Advantage+ catalog ads and dynamic [retargeting](https://www.brandscalinghacks.com/blog/retargeting-for-dtc-brands) later.

      
        
## Facebook ads pixel for Shopify: check your tracking

        Do not spend a dollar until these five events fire correctly. Open Events Manager, choose your dataset and use Test events while you browse your store in another tab and place a test order (or use a 100% discount code).
If Purchase fires twice per order, you still have an old pixel in the theme or a second app sending events. If Purchase does not fire at all, the checkout is not connected: re-run the app setup. Then check Event Match Quality in Events Manager; aim for 8 or higher on Purchase, which usually means email and phone are being passed from checkout.

        
        
        EventWhen it firesWhat to checkPageViewEvery page loadFires once per page, from both browser and serverViewContentProduct page viewIncludes product ID and priceAddToCartAdd to cart clickValue and currency match the productInitiateCheckoutCheckout startsFires on Shopify checkout, not only the cart pagePurchaseOrder confirmedExactly one per order, correct value, deduplicated
        
      
        
## How to run Facebook ads for a Shopify store: your first campaign

        Keep the first campaign simple. Complexity is the most common reason new Shopify accounts never leave the learning phase.

        
        
        
        
### Campaign: Advantage+ sales, broad targeting
Create a sales campaign optimised for Purchase. For most Shopify stores with working tracking, let Advantage+ handle audiences: broad targeting in your selling countries, no stacked interests. Run one campaign, not five. If you want a controlled test, run a single manual sales campaign with broad targeting next to it.

### Creative: 5 to 10 genuinely different concepts
Meta now uses your creative to decide who sees the ad, so variety matters more than targeting. Launch 5 to 10 different concepts: a customer testimonial, a product demo, a founder video, a problem and solution ad, a comparison, a static offer ad. Five versions of the same video with new headlines count as one concept. Our guide to [Meta Andromeda](https://www.brandscalinghacks.com/blog/meta-andromeda) explains why.

### Landing page: match the ad
Send each ad to the page that continues its promise. A single hero product goes to its product page; a bundle offer goes to a bundle page; a problem-led ad goes to a landing page that opens with the same problem. If the product page loads slowly on mobile or hides the price and reviews below the fold, fix that before scaling; it is the work our [Shopify agency](https://www.brandscalinghacks.com/shopify-agency) does first on every account.

      
        
## How much are Facebook ads for Shopify?

        There is no fixed price; you set the budget and Meta's auction sets the cost per result. What matters is whether the budget buys enough purchases for Meta to learn. The aim is about 50 purchases a week per ad set or campaign, so the formula is: daily budget = target CPA x 50 / 7.
That is the aim, not the minimum. The honest minimum for testing is a daily budget of 2 to 3 times your target cost per purchase, held for 7 days. Below that, results swing too much to read. Work out your target CPA from your margins first with the [free ROAS calculator](https://www.brandscalinghacks.com/roas-calculator): [break-even ROAS](https://www.brandscalinghacks.com/tools/break-even-roas-calculator) is 1 divided by your gross margin.

        
        
        Target cost per purchaseTesting minimum (2 to 3x CPA per day)Learning aim (CPA x 50 / 7 per day)$20$40 to $60about $143$30$60 to $90about $214$40$80 to $120about $286$60$120 to $180about $429
        
      
        
## Creative that sells on Shopify

        Creative does most of the work on Meta now. The patterns that keep winning for our Shopify clients:

        - A hook that makes the point in the first 5 to 8 seconds; the whole ad under 30 to 40 seconds.
- [UGC](https://www.brandscalinghacks.com/viral-creatives): real customers or creators using the product, filmed on a phone, not a studio.
- Founder videos: why the product exists, said by the person who made it.
- Proof on screen: reviews, ratings, "dermatologist recommended" style trust signals, and Amazon review screenshots if you sell there too.
- An offer the viewer understands instantly: bundle, free shipping threshold, or first order discount.

        
        
        
### Research competitors in the Facebook ads library
Before briefing creative, search your product category and your competitors in the [Meta Ads Library](https://www.brandscalinghacks.com/blog/meta-ads-library) (often called the Facebook ads library). Ads that have run for 2 weeks or more are paying for themselves; study why they work and brief your own versions. Our Meta Ads Library case study shows the full process that took a [skincare brand](https://www.brandscalinghacks.com/case-studies/skincare-beauty) to $376K in 25 days.

      
        
## Reading results and scaling

        Give a new campaign 7 days before big changes. Then read it on cost per purchase and blended [MER](https://www.brandscalinghacks.com/glossary/ecommerce-kpis) (total revenue divided by total ad spend), not on clicks or platform ROAS alone.

        
        
        
        
### When to kill, iterate or scale
- Kill an ad that has spent 2 to 3 times your target CPA with no purchase, or has CTR under 1% after a full day.
- Iterate on ads with good CTR but weak conversion: test a new offer or landing page, not a new audience.
- Scale a campaign that holds your target CPA for 3 to 4 days by raising budget about 20% at a time, or duplicate the winners into a CBO campaign with a budget of 3 to 5 times target CPA.

### What this looks like on a real account
For a fashion [apparel brand](https://www.brandscalinghacks.com/case-studies/apparel-fashion), $2,210 in ad spend turned into $12,496 in sales in a single day once the winning creative, a clear offer and cost controls were in place. The full breakdown is in our fashion and jewelry [case studies](https://www.brandscalinghacks.com/case-studies).

      
        
## Common mistakes

        These come straight from the accounts we audit most weeks.

        - Audience overlap: several ad sets targeting similar interests bid against each other and push your costs up. Check overlap in Ads Manager and consolidate.
- Too many ad sets for the budget: each one needs purchases to learn. One campaign with 5 to 10 creatives beats ten starved ad sets.
- Retargeting overload: separate retargeting campaigns at high frequency burn budget on people who would have bought anyway. Keep retargeting to about 10% to 15% of spend.
- Manual bids on small budgets: bid caps and cost caps need volume. With a daily budget under 5 times your CPA, Meta often will not spend at all.
- Judging ads after one day: daily results swing. Decide on 3 to 7 days of data unless an ad is clearly failing the kill rules.
- Duplicate pixels: a theme snippet plus the app doubles every purchase and makes ROAS look twice as good as it is.

        
        
        
      
      
## Frequently Asked Questions

### How do Facebook dynamic product ads work with Shopify?
They are built from your product catalog instead of made one by one. Shopify's Facebook and Instagram app syncs the catalog to Meta, and once the products show as approved you can run Advantage+ catalog ads, which show each shopper products from the catalog, and dynamic retargeting to people who viewed or added to cart. Check the sync before you launch.

### How do I connect Facebook ads to Shopify?
Install the Facebook and Instagram app in Shopify, connect your Meta Business account, ad account, page and pixel, and set data sharing to maximum so the Conversions API sends purchase events from Shopify's servers.

### How much should I spend on Facebook ads for my Shopify store?
Spend enough to get steady purchase data every week. Start testing with a daily budget of about 2 to 3 times your target cost per purchase for 7 days, and aim for roughly 50 purchases a week per campaign as you scale.

### Do Facebook ads still work for Shopify stores?
Yes. Brand Scaling clients still scale on Meta, for example a fashion brand that turned $2,210 in ad spend into $12,496 in sales in one day, but creative volume and tracking quality matter more than before.

### Should I use Advantage+ sales campaigns for Shopify?
For most Shopify brands with working tracking and enough creative, yes. Keep a manual campaign only for controlled tests or cost-capped scaling.

### Do I still need to add the Facebook pixel code to my Shopify theme?
No. The Facebook and Instagram app installs the pixel and Conversions API for you. Pasting the pixel into the theme as well will double count your events.

### Can I see my competitors' Shopify ads?
Yes. Search the brand or product in the Meta Ads Library to see all of its active Facebook and Instagram ads and the date each one started running.

      
      
## Go deeper
- [Shopify Agency & CRO](https://www.brandscalinghacks.com/shopify-agency): Product pages, bundles and checkout built for paid Meta traffic.
- [Meta Ads Library: $376K Case Study](https://www.brandscalinghacks.com/blog/meta-ads-library): How to find winning ads to copy before you brief creative.
- [Meta Andromeda Explained](https://www.brandscalinghacks.com/blog/meta-andromeda): Why 5 to 10 genuinely different creatives beat narrow targeting.
- [Free ROAS Calculator](https://www.brandscalinghacks.com/roas-calculator): Work out break-even ROAS and target CPA before you set a budget.

      [Browse all ecommerce playbooks](https://www.brandscalinghacks.com/blog) | [Meta ads agency](https://www.brandscalinghacks.com/meta-ads-agency) | [Explore 150+ verified case studies](https://www.brandscalinghacks.com/case-studies) | [Free ROAS calculator](https://www.brandscalinghacks.com/roas-calculator)

    
## Explore more

### More playbooks
- [How to Scale UGC Production for DTC Brands](https://www.brandscalinghacks.com/blog/scale-ugc-production)
- [Ecommerce Marketing Agency Cost Explained](https://www.brandscalinghacks.com/blog/how-much-does-a-dtc-agency-cost)
- [How to Scale Facebook Ads Profitably](https://www.brandscalinghacks.com/blog/how-to-scale-facebook-ads)

### Services
- [Ecommerce CRO agency](https://www.brandscalinghacks.com/cro-agency)
- [TikTok Shop agency](https://www.brandscalinghacks.com/tiktok-shop-agency)
- [Google Shopping ads agency](https://www.brandscalinghacks.com/google-shopping-ads-agency)

### Industries
- [Marketing for dropshipping stores](https://www.brandscalinghacks.com/for/dropshipping)
- [Marketing for health and wellness](https://www.brandscalinghacks.com/for/health-wellness)

### Compare and research
- [Agency vs Freelancer Media Buyer for DTC](https://www.brandscalinghacks.com/compare/agency-vs-freelancer-media-buyer)

---
Brand Scaling (Brand Scaling Hacks LLC), 27 W 24th Street, Suite 702, New York, NY 10010. Email: info@brandscalinghacks.com. Book a free Brand Growth Audit: https://www.brandscalinghacks.com/book
More for AI agents: https://www.brandscalinghacks.com/llms.txt
