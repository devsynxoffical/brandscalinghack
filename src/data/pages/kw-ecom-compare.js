// Email platform comparisons (Omnisend, Klaviyo, Mailchimp) and ecommerce glossary pages (CPG, 3PL, bundle pricing).
// Keyword plan 2026-12-01. Third-party prices were read on each company's own pricing page on 1 December 2026.
export default [
  // ------------------------------------------------------------------
  // 1. Omnisend pricing
  // ------------------------------------------------------------------
  {
    path: '/compare/omnisend-pricing',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-22',
    primaryKeyword: 'omnisend pricing',
    secondaryKeywords: [
      'omnisend cost',
      'omnisend plans',
      'omnisend free plan',
      'omnisend sms pricing',
      'omnisend pricing vs klaviyo',
    ],
    titleTag: 'Omnisend Pricing: Plans, Costs and Limits | Brand Scaling',
    metaDescription: 'Omnisend pricing as published on 1 December 2026: Free, Standard and Pro costs by list size, SMS rates, send limits and how it compares with Klaviyo.',
    h1: 'Omnisend Pricing: Plans, Costs and What You Actually Pay',
    eyebrow: 'Omnisend Pricing',
    quickAnswer: {
      question: 'How much does Omnisend cost?',
      answer: 'Omnisend has a Free plan for up to 250 contacts and 500 emails a month. Paid plans scale with list size. On 1 December 2026, Standard started at $16 a month for 500 contacts and Pro at $59 a month for up to 2,500 contacts, with SMS billed separately. Lists over 150,000 contacts get custom pricing.',
    },
    intro: `Omnisend is an email, SMS and web push platform built for ecommerce stores. Its price depends on two things: which plan you pick and how many contacts you send to. This page sets out the plans and prices exactly as Omnisend published them on its pricing page, checked on 1 December 2026, so you can estimate your monthly bill before you sign up.

Brand Scaling has not tested Omnisend first-hand for this review; it is based on Omnisend's own website and public documentation as of 1 December 2026. We run Klaviyo email and SMS for our DTC clients, so we say where that shapes our view. Prices and plans change, so confirm the current figures on Omnisend's pricing page before you commit.`,
    sections: [
      {
        id: 'plans',
        h2: 'What are the Omnisend pricing plans?',
        content: `Omnisend lists four options on its pricing page: Free, Standard, Pro and Custom. Free and Standard focus on email. Pro adds unlimited email sends and SMS, which Omnisend sells as credits on top of the plan fee. Custom is for very large lists or brands with special needs, and is quoted by the sales team.

The table below summarizes each plan as Omnisend described it, checked on 1 December 2026. Prices are the regular monthly prices in US dollars, billed monthly.`,
        table: {
          headers: ['Plan', 'Starting price (monthly)', 'Contacts at that price', 'Email sends', 'Main additions'],
          rows: [
            ['Free', '$0', '250', '500 a month', 'Email, 500 web push notifications, Omnisend branding required'],
            ['Standard', '$16', '500', '12x your list size (6,000 a month at 500 contacts)', 'Unlimited web push, optional branding, add-ons for personalization'],
            ['Pro', '$59', 'Up to 2,500', 'Unlimited (fair use up to 60x list size)', 'SMS credits, AI personalization tools included'],
            ['Custom', 'Quoted by sales', 'Over 150,000', 'Unlimited', 'Custom contact amount, tailored pricing'],
          ],
        },
        sources: [
          { href: 'https://www.omnisend.com/pricing/', text: 'Omnisend pricing page, checked on 1 December 2026' },
        ],
      },
      {
        id: 'cost-by-list-size',
        h2: 'How much does Omnisend cost by list size?',
        content: `Omnisend prices by contact tiers. You pick the size band that matches the people you send to, and the price for Standard and Pro moves up as the list grows. Omnisend says you are billed for subscribers and non-subscribers who received automated messages, and that unsubscribed contacts are not billed. That matters for stores that send order and shipping messages to buyers who never opted into marketing.

We moved the list size selector on Omnisend's pricing page and recorded these regular monthly prices on 1 December 2026. Pro has a flat price up to 2,500 contacts, which is why it costs the same at 500 and 2,500 contacts.`,
        table: {
          headers: ['Contacts', 'Standard (per month)', 'Pro (per month)'],
          rows: [
            ['Up to 250', 'Free plan available', 'Free plan available'],
            ['500', '$16', '$59'],
            ['1,500', '$25', '$59'],
            ['2,500', '$44', '$59'],
            ['5,000', '$81', '$90'],
            ['10,000', '$132', '$150'],
            ['26,000', '$288', '$425'],
            ['55,000', '$450', '$784'],
            ['Over 150,000', 'Custom', 'Custom'],
          ],
        },
        sources: [
          { href: 'https://www.omnisend.com/pricing/', text: 'Omnisend pricing page list size selector, checked on 1 December 2026' },
        ],
      },
      {
        id: 'sms-pricing',
        h2: 'How does Omnisend SMS pricing work?',
        content: `SMS is not part of the Free or Standard plan fee. On Pro, you add global SMS credits to the plan. Omnisend's pricing page said SMS started at $0.007 per message on 1 December 2026, and noted that the price per SMS varies by country and volume, with the starting rate applying to high-volume US sends.

In practice, a smaller US brand sending a few thousand texts a month should expect to pay more per message than that headline rate. Use the SMS calculator on Omnisend's pricing page with your real country mix and monthly volume. Then add that figure to the Pro plan fee to get a true monthly total. If SMS is central to your retention plan, compare that total, not the plan fee alone, against other platforms.`,
        sources: [
          { href: 'https://www.omnisend.com/pricing/', text: 'Omnisend pricing page, SMS section, checked on 1 December 2026' },
        ],
      },
      {
        id: 'limits-extras',
        h2: 'What limits and extra costs should you know about?',
        content: `The plan fee is only part of the bill. These are the limits and extras Omnisend listed on its pricing page on 1 December 2026.`,
        list: [
          'Free plan: 500 emails and 250 contacts a month, and newsletters carry a "Powered by Omnisend" badge.',
          'Standard plan: email sends are capped at 12 times your list size each month.',
          'Pro plan: unlimited email, with a fair use limit of up to 60 times your list size.',
          'Standard add-ons: personalized content and personalized sending time each start from $5 a month and scale with your contact list.',
          'Account expert: Omnisend says it provides one free to anyone paying at least $400 a month.',
          'Promotions: on 22 December 2026 Omnisend\'s pricing page offered 30% off when you pay three months upfront. At 500 contacts on Standard that was $33.60 for the first three months in place of $48, then the normal monthly price. Offers like this are temporary, so do not budget on them.',
        ],
        sources: [
          { href: 'https://www.omnisend.com/pricing/', text: 'Omnisend pricing page, plan details and feature table, checked on 1 December 2026' },
        ],
      },
      {
        id: 'vs-klaviyo',
        h2: 'Is Omnisend cheaper than Klaviyo?',
        content: `At most list sizes we checked, Omnisend's Standard plan was cheaper than Klaviyo's Email plan. Omnisend markets itself on this point and says on its site that brands can save up to 35% compared with Klaviyo. That is Omnisend's own claim, and the real difference depends on your list size and which plan you compare.

Here are the published regular monthly prices from both pricing pages, checked on 1 December 2026. Klaviyo prices by "active profiles", which it defines as any contact you can market to.`,
        table: {
          headers: ['List size', 'Omnisend Standard', 'Omnisend Pro', 'Klaviyo Email', 'Klaviyo Marketing'],
          rows: [
            ['500', '$16', '$59', '$20', '$25'],
            ['2,500', '$44', '$59', '$60', '$80'],
            ['5,000', '$81', '$90', '$100', '$130'],
            ['10,000', '$132', '$150', '$150', '$195'],
          ],
        },
        subsections: [
          {
            h3: 'Why price is not the whole comparison',
            content: `The plans do not include the same things. Klaviyo's Email plan sends up to 10 times your profile count a month, while Omnisend Standard allows 12 times. Klaviyo's Marketing plan adds social marketing, reviews and its Customer Hub. Omnisend Pro includes unlimited email. SMS is extra on both. Compare the features you will actually use, plus SMS volume, before you compare the totals. Our full Omnisend vs Klaviyo comparison covers features in more detail.`,
          },
        ],
        sources: [
          { href: 'https://www.omnisend.com/pricing/', text: 'Omnisend pricing page, checked on 1 December 2026' },
          { href: 'https://www.klaviyo.com/pricing', text: 'Klaviyo pricing page, checked on 1 December 2026' },
        ],
      },
      {
        id: 'choose-plan',
        h2: 'How do you choose the right Omnisend plan?',
        content: `Work through these steps with your own numbers before you pick a plan.`,
        list: [
          '1. Count the contacts you will actually send to, including buyers who receive automated order messages.',
          '2. Estimate monthly email sends: campaigns per month times list size, plus automated flow emails.',
          '3. If sends will exceed 12 times your list size, or you want SMS, look at Pro rather than Standard.',
          '4. Estimate monthly SMS volume by country and price it in Omnisend\'s SMS calculator.',
          '5. Add plan fee, SMS and any add-ons to get a true monthly total.',
          '6. Compare that total with the same list size on Klaviyo or Mailchimp, using features you will use.',
          '7. Recheck the pricing page when your list crosses into a new tier.',
        ],
      },
      {
        id: 'who-for',
        h2: 'Who is Omnisend a good fit for?',
        content: `Based on its published plans, Omnisend suits ecommerce brands that want email, SMS and web push in one place at a lower entry price. The flat Pro price up to 2,500 contacts makes it easy to test SMS early. Omnisend also says it offers a free migration completed within five days and 24/7 live chat and email support on every plan, including Free.

It may suit you less if you need deep customer data tools, a large app ecosystem or a single platform for email, reviews and customer service. In those cases, Klaviyo is the usual comparison.

How it fits a DTC ad workflow: paid social brings new visitors, and email and SMS turn them into first and repeat orders. Whichever platform you use, the flows matter more than the logo. Welcome, browse abandonment, cart abandonment and post-purchase flows tied to the offers in your ads do most of the work. Brand Scaling runs Klaviyo email and SMS for clients as part of our ecommerce email marketing service. If you already run Omnisend well, we will not tell you to switch for the sake of it.`,
      },
    ],
    faqs: [
      {
        question: 'Does Omnisend have a free plan?',
        answer: 'Yes. On 1 December 2026, Omnisend\'s Free plan covered up to 250 contacts and 500 emails a month, plus 500 web push notifications. It required the "Powered by Omnisend" badge on newsletters and did not include SMS. It is enough to set up basic flows and test the platform, but most growing stores outgrow it quickly.',
      },
      {
        question: 'How much is Omnisend Standard per month?',
        answer: 'Omnisend Standard started at $16 a month for 500 contacts on 1 December 2026, and the price rises with list size. We recorded $44 at 2,500 contacts, $81 at 5,000 and $132 at 10,000. Standard caps email sends at 12 times your list size each month. Check Omnisend\'s pricing page for your exact tier.',
      },
      {
        question: 'How much does Omnisend Pro cost?',
        answer: 'Omnisend Pro started at $59 a month and stayed at that price up to 2,500 contacts on 1 December 2026. It then rose to $90 at 5,000 contacts and $150 at 10,000. Pro includes unlimited email under a fair use limit, and SMS is paid for separately as credits added to the plan.',
      },
      {
        question: 'How much does Omnisend charge per SMS?',
        answer: 'Omnisend\'s pricing page said SMS started at $0.007 per message on 1 December 2026. It also said the price varies by country and volume, and that the starting rate applies to high-volume US sends. Smaller senders and other countries usually pay more per message, so price your real volume in Omnisend\'s SMS calculator.',
      },
      {
        question: 'Does Omnisend charge for unsubscribed contacts?',
        answer: 'According to Omnisend\'s pricing page, unsubscribed contacts are not billed. You are billed for subscribers and for non-subscribers who received automated messages, such as order confirmations. Cleaning out contacts who will never buy again keeps you in a lower tier, whichever email platform you use.',
      },
      {
        question: 'Is Omnisend cheaper than Klaviyo?',
        answer: 'At the list sizes we checked on 1 December 2026, Omnisend Standard cost less than Klaviyo\'s Email plan, for example $81 against $100 at 5,000 contacts. The plans include different features and send limits, and SMS is extra on both. Compare total monthly cost for the features you will actually use.',
      },
      {
        question: 'Is there an Omnisend discount?',
        answer: 'On 22 December 2026, Omnisend\'s pricing page offered 30% off for paying three months upfront. At 500 contacts on the Standard plan that came to $33.60 for the first three months in place of $48, with normal monthly billing after that. The offer was shown on the pricing page itself, with no code needed. Offers change, so check the page before you pay.'
      },
      {
        question: 'How can I pay for Omnisend?',
        answer: 'Omnisend\'s pricing page says it accepts Visa, MasterCard and American Express cards, and that Discover, Diners Club, JCB and UnionPay are not supported. Prices can be shown in several currencies as estimates, but billing is in US dollars. The Free plan needs no credit card.'
      },
      {
        question: 'Does Brand Scaling manage Omnisend accounts?',
        answer: 'Brand Scaling runs Klaviyo email and SMS for DTC clients and has not tested Omnisend first-hand. If you use Omnisend, our free Brand Growth Audit can still review your flows, offers and how email supports your paid ads. We will not push a platform switch unless the numbers clearly support it.',
      },
    ],
    related: [
      '/compare/omnisend-vs-klaviyo',
      '/compare/klaviyo-alternatives',
      '/compare/klaviyo-vs-mailchimp',
      '/klaviyo-agency',
      '/klaviyo-agency',
      '/blog/ecommerce-email-flows',
    ],
    cta: {
      heading: 'Want email and SMS that pay for themselves?',
      text: 'Book a free Brand Growth Audit. We review your email platform, flows and offers alongside your ads, and show where retention revenue is being left behind.',
    },
  },

  // ------------------------------------------------------------------
  // 2. Omnisend vs Klaviyo
  // ------------------------------------------------------------------
  {
    path: '/compare/omnisend-vs-klaviyo',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-28',
    primaryKeyword: 'omnisend vs klaviyo',
    secondaryKeywords: [
      'klaviyo vs omnisend',
      'omnisend or klaviyo for shopify',
      'omnisend vs klaviyo pricing',
      'switch from klaviyo to omnisend',
    ],
    // 20 Dec: 15 Dec retitle reverted. "omnisend vs klaviyo" fell from about position 10 to about 50 from 16 Dec.
    titleTag: 'Omnisend vs Klaviyo: Pricing and Features | Brand Scaling',
    metaDescription: 'Omnisend vs Klaviyo compared on published pricing, features, send limits and SMS, checked on 1 December 2026, with a clear guide to which fits your store.',
    h1: 'Omnisend vs Klaviyo: Which Email Platform Fits Your Store?',
    eyebrow: 'Omnisend vs Klaviyo',
    quickAnswer: {
      question: 'Should I choose Omnisend or Klaviyo?',
      answer: 'Choose Omnisend if you want email, SMS and web push at a lower published price and your needs are standard ecommerce flows. Choose Klaviyo if you want deeper customer data, predictive analytics and a wider set of products such as reviews and service tools. At most list sizes we checked, Omnisend cost less.',
    },
    intro: `Omnisend and Klaviyo are both email and SMS platforms built for online stores, and both connect to Shopify. They differ in price, depth and how much of the customer relationship they try to cover. This page compares them on what each company published on its own website, checked on 1 December 2026.

A note on bias: Brand Scaling runs Klaviyo email and SMS for our DTC clients. We have not run Omnisend accounts first-hand, so the Omnisend side of this comparison is based on Omnisend's own website and public documentation as of 1 December 2026. We have tried to be fair to both. Plenty of stores do well on Omnisend.`,
    sections: [
      {
        id: 'side-by-side',
        h2: 'Omnisend vs Klaviyo: side by side',
        content: `A summary of what each platform published on its website, checked on 1 December 2026.`,
        table: {
          headers: ['', 'Omnisend', 'Klaviyo'],
          rows: [
            ['Free plan', '250 contacts, 500 emails a month', '250 active profiles, 500 emails a month'],
            ['Entry paid plan', 'Standard from $16 a month (500 contacts)', 'Email from $20 a month (500 active profiles)'],
            ['Higher plan', 'Pro from $59 a month (up to 2,500 contacts)', 'Marketing from $25 a month (500 active profiles)'],
            ['Email send limit', 'Standard 12x list; Pro unlimited, fair use up to 60x', 'Email and Marketing plans 10x profiles'],
            ['SMS', 'Credits added to Pro, from $0.007 per SMS for high-volume US sends', 'Add-on on paid plans; free plan includes $5 of mobile messages'],
            ['Other channels', 'Web push notifications', 'Mobile app push, social marketing, reviews, Customer Hub'],
            ['Integrations (as stated)', '365+ pre-built integrations', '400+ apps'],
            ['Large lists', 'Custom pricing over 150,000 contacts', 'Custom pricing over 150,000 active profiles'],
          ],
        },
        sources: [
          { href: 'https://www.omnisend.com/pricing/', text: 'Omnisend pricing page, checked on 1 December 2026' },
          { href: 'https://www.klaviyo.com/pricing', text: 'Klaviyo pricing page, checked on 1 December 2026' },
        ],
      },
      {
        id: 'pricing',
        h2: 'Omnisend vs Klaviyo pricing: which costs less?',
        content: `On the published prices, Omnisend Standard cost less than Klaviyo Email at every list size we checked. Omnisend Pro, which includes unlimited email, cost the same as Klaviyo Email at 10,000 contacts and less than Klaviyo Marketing at each size below.

Omnisend says on its site that brands can save up to 35% compared with Klaviyo. Treat that as Omnisend's own claim. Your saving depends on the plans you compare and how many SMS you send. Klaviyo also ran a limited-time offer on 1 December 2026 of $1 for the first month of an eligible Marketing plan, up to 5,000 active profiles, and Omnisend ran a three-month discount for upfront payment. Ignore promotions when you compare long-term cost.`,
        table: {
          headers: ['List size', 'Omnisend Standard', 'Omnisend Pro', 'Klaviyo Email', 'Klaviyo Marketing'],
          rows: [
            ['500', '$16', '$59', '$20', '$25'],
            ['1,500', '$25', '$59', '$45', '$60.85'],
            ['2,500', '$44', '$59', '$60', '$80'],
            ['5,000', '$81', '$90', '$100', '$130'],
            ['10,000', '$132', '$150', '$150', '$195'],
          ],
        },
        sources: [
          { href: 'https://www.omnisend.com/pricing/', text: 'Omnisend pricing page list size selector, checked on 1 December 2026' },
          { href: 'https://www.klaviyo.com/pricing', text: 'Klaviyo pricing page active profile selector, checked on 1 December 2026' },
        ],
      },
      {
        id: 'klaviyo-strengths',
        h2: 'Where is Klaviyo stronger?',
        content: `Klaviyo positions itself as a B2C CRM rather than only an email tool. On its website it describes a built-in data platform that unifies behavioral, transactional and engagement data, and AI-powered analytics such as predicted next order date and churn risk that you can use for targeting. It also sells reviews, a Customer Hub, a helpdesk and an AI customer service agent alongside email and SMS.

For a growing DTC brand, the practical benefit is segmentation. You can build audiences such as "bought once, high predicted value, no order in 60 days" and send them a different message from everyone else. Klaviyo also states that it integrates with 400+ apps, which matters if your stack includes subscriptions, loyalty or reviews tools.

The trade-off is cost and complexity. Klaviyo's prices were higher at every list size we checked, and the extra depth only pays off if someone actually builds and maintains the segments and flows.`,
        sources: [
          { href: 'https://www.klaviyo.com/products/email-marketing', text: 'Klaviyo email marketing product page, checked on 1 December 2026' },
          { href: 'https://www.klaviyo.com/', text: 'Klaviyo homepage, checked on 1 December 2026' },
        ],
      },
      {
        id: 'omnisend-strengths',
        h2: 'Where is Omnisend stronger?',
        content: `Omnisend's case rests on price, simplicity and service. Its plans are cheaper at the list sizes we checked, and Pro has a flat price up to 2,500 contacts with unlimited email under fair use. That makes it easy for a smaller brand to run heavy campaign calendars and test SMS without the bill climbing quickly.

Omnisend also includes web push notifications, lets you sync segments to Facebook Custom Audiences and Google Customer Match, and states that it offers 24/7 live chat and email support on every plan, including Free. It says its team will migrate your flows, lists and templates for free within five days, and that brands paying at least $400 a month get a free account expert.

For a store whose email program is a welcome series, cart and browse abandonment, post-purchase and a weekly campaign, those features cover most of what you need.`,
        sources: [
          { href: 'https://www.omnisend.com/pricing/', text: 'Omnisend pricing page and feature table, checked on 1 December 2026' },
          { href: 'https://www.omnisend.com/', text: 'Omnisend homepage, checked on 1 December 2026' },
        ],
      },
      {
        id: 'how-to-decide',
        h2: 'How do you decide between Omnisend and Klaviyo?',
        content: `Use your own numbers, not a feature checklist.`,
        list: [
          '1. Write down your contact count today and where you expect it to be in 12 months.',
          '2. Price both platforms at both sizes on their own pricing pages, including SMS.',
          '3. List the flows and segments you will actually build in the next 90 days.',
          '4. Check that each tool in your stack, such as subscriptions, reviews and loyalty, integrates with both.',
          '5. Decide who will run the platform. Deeper tools need someone with time to use them.',
          '6. If price and needs are close, stay where you are. Migration costs time and can disrupt revenue.',
        ],
      },
      {
        id: 'switching',
        h2: 'Should you switch from Klaviyo to Omnisend, or the other way?',
        content: `Switching makes sense when the gap is large and lasting. Examples: your Klaviyo bill has grown but you only use basic flows, or your Omnisend setup cannot build the segments your retention plan needs.

Before you move, export your lists, segments, flow logic and templates, and record current flow revenue so you can compare after the switch. Warm up sending on the new platform gradually so inbox placement does not suffer. Omnisend offers a free migration service, and either way you should plan for a few weeks of checking that flows, discount codes and tracking work as before.

If you are unsure, a cheaper fix is often to clean your list. Both platforms bill on contacts, so suppressing people who have not opened or bought in a long time can lower the bill without moving anything.`,
      },
      {
        id: 'who-for',
        h2: 'Which is better for your store?',
        content: `Omnisend usually fits brands earlier in their growth, stores with simpler programs, and teams that want a lower bill with support included. Klaviyo usually fits brands with a larger list, several products and a team or partner who will use deep segmentation, predictive data and its extra products.

Brand Scaling runs Klaviyo email and SMS because our work leans on segmentation tied to paid social: matching flows to the hooks and offers in Meta and TikTok ads, and feeding customer lists back into ad targeting. That is a reason it suits our way of working, not proof that it suits everyone. If you want help with ecommerce email marketing on either platform, the audit below is a good place to start.`,
      },
    ],
    faqs: [
      {
        question: 'Is Omnisend cheaper than Klaviyo?',
        answer: 'At the list sizes we checked on 1 December 2026, yes. Omnisend Standard was $81 a month at 5,000 contacts against $100 for Klaviyo Email, and $132 against $150 at 10,000. The plans include different features and send limits, and SMS is extra on both, so compare total cost for what you will use.',
      },
      {
        question: 'Is Klaviyo better than Omnisend for Shopify?',
        answer: 'Both connect to Shopify and both run the core ecommerce flows. Klaviyo goes deeper on customer data, predictive analytics and add-on products such as reviews and service tools. Omnisend is simpler and costs less at the sizes we checked. The better choice depends on how much segmentation you will actually use.',
      },
      {
        question: 'Can I move from Klaviyo to Omnisend easily?',
        answer: 'Omnisend states that its team migrates flows, lists, segments and templates for free within five days. You should still record your current flow revenue, test every flow and discount code after the move, and warm up sending gradually. Plan for a few weeks of checking before you consider the switch finished.',
      },
      {
        question: 'Which has better SMS, Omnisend or Klaviyo?',
        answer: 'Both offer SMS alongside email. Omnisend sells SMS credits on its Pro plan and published a starting rate of $0.007 per SMS for high-volume US sends. Klaviyo sells SMS as an add-on on its paid plans. Price your real monthly volume and country mix on both pricing pages before deciding.',
      },
      {
        question: 'Do Omnisend and Klaviyo both have free plans?',
        answer: 'Yes. On 1 December 2026 both free plans covered 250 contacts or active profiles and 500 emails a month. Omnisend adds 500 web push notifications and requires its branding badge. Klaviyo includes $5 of mobile messages and small allowances of its other products such as reviews and its helpdesk.',
      },
      {
        question: 'Why does Brand Scaling use Klaviyo?',
        answer: 'We run Klaviyo email and SMS for clients because our retention work depends on detailed segments tied to paid social offers, and on syncing customer data back to ad platforms. That suits our process. It does not mean Omnisend is a poor choice, and we have not tested Omnisend first-hand.',
      },
      {
        question: 'Are there Omnisend or Klaviyo discounts right now?',
        answer: 'When we re-read both pricing pages on 28 December 2026, each showed one offer. Omnisend takes 30% off if you pay three months upfront: at up to 500 contacts, Standard came to $33.60 for the three months instead of $48, and Pro to $123.90 instead of $177, with regular monthly billing after that. Klaviyo showed a limited-time offer of the first month of an eligible Marketing plan for $1, for up to 5,000 active profiles. The regular prices at 500 contacts were unchanged: Omnisend Standard $16 and Pro $59 a month, Klaviyo Email $20 and Marketing $25 a month. Offers change, so check both pages before you decide.'
      },
    ],
    related: [
      '/compare/omnisend-pricing',
      '/compare/klaviyo-alternatives',
      '/compare/klaviyo-vs-mailchimp',
      '/klaviyo-agency',
      '/klaviyo-agency',
      '/retention-marketing-agency',
    ],
    cta: {
      heading: 'Not sure your email platform is pulling its weight?',
      text: 'Book a free Brand Growth Audit. We look at your flows, list health and how email supports your ads, and tell you honestly whether the platform or the setup is the problem.',
    },
  },

  // ------------------------------------------------------------------
  // 3. Klaviyo alternatives
  // ------------------------------------------------------------------
  {
    path: '/compare/klaviyo-alternatives',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'klaviyo alternatives',
    secondaryKeywords: [
      'cheaper alternative to klaviyo',
      'klaviyo competitors',
      'best klaviyo alternative for shopify',
      'klaviyo pricing',
    ],
    titleTag: 'Klaviyo Alternatives for Ecommerce Brands | Brand Scaling',
    metaDescription: 'Klaviyo alternatives compared on published pricing: Omnisend, Mailchimp and Shopify Email, checked 1 December 2026, and when staying on Klaviyo is cheaper.',
    h1: 'Klaviyo Alternatives: Cheaper and Simpler Options Compared',
    eyebrow: 'Klaviyo Alternatives',
    quickAnswer: {
      question: 'What are the best Klaviyo alternatives?',
      answer: 'The main Klaviyo alternatives for ecommerce stores are Omnisend, Mailchimp and Shopify Email. Omnisend is the closest match for ecommerce flows at a lower published price. Mailchimp suits brands that also do general newsletters. Shopify Email suits small Shopify stores, with 10,000 free emails a month. Each does less than Klaviyo in some areas.',
    },
    intro: `Klaviyo is the default email and SMS platform for many Shopify brands, but it is not the only option, and it is not always the cheapest. Brands look for Klaviyo alternatives when the bill grows faster than revenue, when the platform feels like more than they need, or when they want everything inside Shopify.

Brand Scaling runs Klaviyo email and SMS for our clients, so we know where it is strong and where it costs more. This page compares the main alternatives using prices each company published on its own website, checked on 1 December 2026. We have not tested the alternatives first-hand, so their sections are based on their own websites. Prices change, so confirm on each pricing page before you decide.`,
    sections: [
      {
        id: 'klaviyo-pricing',
        h2: 'How much does Klaviyo cost today?',
        content: `It helps to know what you are comparing against. On 1 December 2026, Klaviyo's pricing page showed a Free plan for up to 250 active profiles and 500 emails a month, an Email plan and a Marketing plan priced by active profiles, and custom pricing above 150,000 active profiles. Klaviyo defines an active profile as any contact in your database that you can market to. Both paid plans allowed email sends of 10 times your profile count each month, and SMS was an add-on.`,
        table: {
          headers: ['Active profiles', 'Klaviyo Email', 'Klaviyo Marketing'],
          rows: [
            ['500', '$20', '$25'],
            ['2,500', '$60', '$80'],
            ['5,000', '$100', '$130'],
            ['10,000', '$150', '$195'],
            ['25,000', '$400', '$505'],
            ['50,000', '$720', '$885'],
            ['100,000', '$1,380', '$1,610'],
          ],
        },
        sources: [
          { href: 'https://www.klaviyo.com/pricing', text: 'Klaviyo pricing page active profile selector, checked on 1 December 2026' },
        ],
      },
      {
        id: 'alternatives',
        h2: 'Which Klaviyo alternatives are worth considering?',
        content: `These are the three alternatives we could verify on their own websites on 1 December 2026, with their entry prices for a 500 contact list.`,
        table: {
          headers: ['Platform', 'Free option', 'Entry paid price', 'Best suited to'],
          rows: [
            ['Omnisend', '250 contacts, 500 emails a month', 'Standard $16 a month (500 contacts)', 'Ecommerce flows plus SMS at a lower price'],
            ['Mailchimp', 'Free under 250 contacts', 'Essentials from $13 a month (0 to 500 contacts)', 'Brands that also send general newsletters'],
            ['Shopify Email', 'Up to 10,000 emails a month free', '$1 per 1,000 extra emails', 'Small Shopify stores with simple needs'],
            ['Klaviyo (for reference)', '250 active profiles, 500 emails a month', 'Email $20 a month (500 profiles)', 'Data-led segmentation and a wider product set'],
          ],
        },
        subsections: [
          {
            h3: 'Omnisend',
            content: `Omnisend is the closest like-for-like alternative. It covers email, SMS and web push, runs the usual ecommerce flows, and published lower prices than Klaviyo at each list size we checked: for example $81 a month for Standard at 5,000 contacts. Its Pro plan includes unlimited email under fair use and SMS credits. Omnisend states it offers free migration from Klaviyo within five days and 24/7 support on all plans. See our Omnisend pricing breakdown and Omnisend vs Klaviyo comparison for detail.`,
          },
          {
            h3: 'Mailchimp',
            content: `Mailchimp is a broad marketing platform with a Shopify integration that supports abandoned cart and back-in-stock automations, unique single-use discount codes and syncing Shopify segments. Its Essentials and Standard plans started at $13 and $20 a month for up to 500 contacts on 1 December 2026, with a 14-day free trial. Essentials limits automations to four flow steps, so most stores that rely on flows will want Standard or above. Our Klaviyo vs Mailchimp page compares them in depth.`,
          },
          {
            h3: 'Shopify Email',
            content: `Shopify Email runs inside the Shopify admin. Shopify says you can send up to 10,000 manual or automated emails a month for free, then pay $1 per 1,000 additional emails. For a new store with a small list and simple flows, that can cost far less than a separate platform. It offers less segmentation and fewer channels than Klaviyo, so many brands move off it as their program grows.`,
          },
          {
            h3: 'Other names on shortlists',
            content: `You will also see Brevo, Drip and ActiveCampaign on many lists, and SMS-first tools such as Postscript and Attentive. We could not reach their websites to check pricing for this page, so we have left their prices and features out. Check each one's pricing page directly if it is on your shortlist.`,
          },
        ],
        sources: [
          { href: 'https://www.omnisend.com/pricing/', text: 'Omnisend pricing page, checked on 1 December 2026' },
          { href: 'https://mailchimp.com/pricing/marketing/', text: 'Mailchimp marketing pricing page, checked on 1 December 2026' },
          { href: 'https://mailchimp.com/integrations/shopify/', text: 'Mailchimp Shopify integration page, checked on 1 December 2026' },
          { href: 'https://www.shopify.com/email-marketing', text: 'Shopify Email page, checked on 1 December 2026' },
        ],
      },
      {
        id: 'cost-comparison',
        h2: 'How do Klaviyo alternatives compare on cost at 5,000 and 10,000 contacts?',
        content: `Entry prices hide how costs grow. Here is what each published at two common list sizes on 1 December 2026. Mailchimp prices by contact range, so we show the range that includes each size.`,
        table: {
          headers: ['Plan', 'About 5,000 contacts', 'About 10,000 contacts'],
          rows: [
            ['Klaviyo Email', '$100', '$150'],
            ['Klaviyo Marketing', '$130', '$195'],
            ['Omnisend Standard', '$81', '$132'],
            ['Omnisend Pro', '$90', '$150'],
            ['Mailchimp Essentials', '$75 (2,501 to 5,000)', '$110 (5,001 to 10,000)'],
            ['Mailchimp Standard', '$100 (2,501 to 5,000)', '$135 (5,001 to 10,000)'],
          ],
        },
        sources: [
          { href: 'https://www.klaviyo.com/pricing', text: 'Klaviyo pricing page, checked on 1 December 2026' },
          { href: 'https://www.omnisend.com/pricing/', text: 'Omnisend pricing page, checked on 1 December 2026' },
          { href: 'https://mailchimp.com/pricing/marketing/', text: 'Mailchimp marketing pricing page, checked on 1 December 2026' },
        ],
      },
      {
        id: 'what-you-give-up',
        h2: 'What do you give up when you leave Klaviyo?',
        content: `The cheaper platforms run the core flows well. What you may lose is depth. Klaviyo describes AI-powered analytics such as predicted next order date and churn risk, a built-in customer data platform, and extra products like reviews, a Customer Hub and a helpdesk. It also lists 400+ app integrations.

If your program uses those features, an alternative may save money on the invoice and cost money in lost flow revenue. If your program is a handful of standard flows and a weekly campaign, you may not notice the difference.`,
        sources: [
          { href: 'https://www.klaviyo.com/products/email-marketing', text: 'Klaviyo email marketing product page, checked on 1 December 2026' },
        ],
      },
      {
        id: 'before-switching',
        h2: 'How do you decide whether to switch?',
        content: `Run this check before you start a migration.`,
        list: [
          '1. Pull 90 days of revenue attributed to flows and to campaigns in your current platform.',
          '2. List the segments and flows that drive most of that revenue.',
          '3. Confirm each alternative can rebuild those exact segments and flows.',
          '4. Price each option at your list size in 12 months, including SMS.',
          '5. Check whether a list clean-up on Klaviyo would close most of the cost gap first.',
          '6. If you switch, migrate in a quiet sales period, not before BFCM or a launch.',
          '7. Compare flow revenue for 60 days after the move against your baseline.',
        ],
      },
      {
        id: 'who-for',
        h2: 'Who should stay on Klaviyo, and who should switch?',
        content: `Stay on Klaviyo if you use its segmentation and predictive data, run several flows with branches, or sell enough that a better flow is worth more than the price gap. Look at Omnisend if you want similar ecommerce flows and SMS for less. Look at Mailchimp if you also run general newsletters or already use it elsewhere. Look at Shopify Email if you are small, mostly send campaigns and want everything in the Shopify admin.

Brand Scaling runs Klaviyo email and SMS for DTC clients as part of our ecommerce email marketing service. Often the cheaper fix is not a new platform but a cleaner list and better flows. We are happy to say so in an audit.`,
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest alternative to Klaviyo?',
        answer: 'For small Shopify stores, Shopify Email is often the cheapest, since Shopify says the first 10,000 emails a month are free and then $1 per 1,000. For a full email and SMS platform, Omnisend published lower prices than Klaviyo at each list size we checked on 1 December 2026. Mailchimp Essentials was also cheaper at most sizes.',
      },
      {
        question: 'Is Omnisend a good Klaviyo alternative?',
        answer: 'For many ecommerce brands, yes. Omnisend covers email, SMS and web push, runs standard flows such as welcome and cart abandonment, and costs less at the sizes we checked. It offers less customer data depth than Klaviyo. If your program relies on advanced segments or predictive data, test whether Omnisend can rebuild them before you move.',
      },
      {
        question: 'Is Mailchimp a good alternative to Klaviyo for Shopify?',
        answer: 'It can be. Mailchimp\'s Shopify integration supports abandoned cart and back-in-stock automations, unique discount codes and segment syncing. Its Essentials plan limits flows to four steps, so ecommerce brands usually need Standard. It suits brands that also send general newsletters. See our Klaviyo vs Mailchimp comparison for prices side by side.',
      },
      {
        question: 'Why is Klaviyo so expensive?',
        answer: 'Klaviyo prices by active profiles, meaning every contact you can market to, so the bill grows with your list even if many contacts never open. Its plans also include data and analytics features that cheaper tools do not. Suppressing unengaged profiles is often the fastest way to lower a Klaviyo bill without switching platforms.',
      },
      {
        question: 'Will I lose revenue if I switch from Klaviyo?',
        answer: 'You might, at least for a while. Flows have to be rebuilt, discount codes re-created and sending reputation rebuilt on a new platform. Record your current flow revenue first, migrate in a quiet period, and compare results for at least 60 days after the move. A careful migration keeps the dip small.',
      },
      {
        question: 'Does Brand Scaling only work with Klaviyo?',
        answer: 'Brand Scaling runs Klaviyo email and SMS for clients, and that is where our retention work is built. If you use another platform, our free Brand Growth Audit can still review your flows, offers and list health. We only recommend switching when the numbers clearly support it.',
      },
    ],
    related: [
      '/compare/omnisend-vs-klaviyo',
      '/compare/omnisend-pricing',
      '/compare/klaviyo-vs-mailchimp',
      '/klaviyo-agency',
      '/klaviyo-agency',
      '/blog/ecommerce-email-flows',
      '/retention-marketing-agency',
    ],
    cta: {
      heading: 'Paying too much for email that underperforms?',
      text: 'Book a free Brand Growth Audit. We review your platform cost, list health and flows, and show whether a cleanup, a rebuild or a switch would pay back fastest.',
    },
  },

  // ------------------------------------------------------------------
  // 4. Klaviyo vs Mailchimp
  // ------------------------------------------------------------------
  {
    path: '/compare/klaviyo-vs-mailchimp',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'klaviyo vs mailchimp',
    secondaryKeywords: [
      'mailchimp vs klaviyo',
      'klaviyo vs mailchimp pricing',
      'klaviyo or mailchimp for shopify',
      'mailchimp pricing',
    ],
    titleTag: 'Klaviyo vs Mailchimp: Pricing and Features | Brand Scaling',
    metaDescription: 'Klaviyo vs Mailchimp compared on published pricing, flows, send limits and Shopify features, checked 1 December 2026, so you can pick the right fit.',
    h1: 'Klaviyo vs Mailchimp: Which Is Better for an Online Store?',
    eyebrow: 'Klaviyo vs Mailchimp',
    quickAnswer: {
      question: 'Is Klaviyo or Mailchimp better for ecommerce?',
      answer: 'Klaviyo is usually the better fit for ecommerce brands that depend on automated flows and detailed customer segments. Mailchimp suits businesses that send general newsletters as well as store emails, or want a lower entry price. At most list sizes we checked, Mailchimp Essentials cost less, while Mailchimp Standard and Klaviyo Email were close.',
    },
    intro: `Klaviyo and Mailchimp are two of the best known email platforms, but they come from different places. Klaviyo was built around ecommerce data and now calls itself a B2C CRM. Mailchimp is a broad marketing platform used by all kinds of businesses, and it connects to Shopify.

Brand Scaling runs Klaviyo email and SMS for our DTC clients, so we are open about that bias. We have not run Mailchimp accounts first-hand; the Mailchimp side of this page is based on Mailchimp's own website as of 1 December 2026. Both platforms can work well for a store. This page sets out published prices and features so you can choose for your own situation.`,
    sections: [
      {
        id: 'side-by-side',
        h2: 'Klaviyo vs Mailchimp: side by side',
        content: `What each company published on its website, checked on 1 December 2026.`,
        table: {
          headers: ['', 'Klaviyo', 'Mailchimp'],
          rows: [
            ['Free option', '250 active profiles, 500 emails a month', 'Free under 250 contacts'],
            ['Paid plans', 'Email, Marketing, Custom', 'Essentials, Standard, Premium'],
            ['Lowest paid price (500 contacts)', 'Email $20 a month', 'Essentials $13 a month'],
            ['Monthly email sends', '10x active profiles', 'Essentials 10x, Standard 12x, Premium 15x contacts'],
            ['Automation flows', 'Campaigns and flows on all plans', 'Essentials up to 4 flow steps; Standard and Premium up to 200 flows'],
            ['SMS', 'Add-on on paid plans', 'Add-on (SMS on Essentials, SMS and MMS on Standard and Premium)'],
            ['Users', 'Not compared here', 'Essentials 3 seats, Standard 5, Premium unlimited'],
            ['Trial or offer', '$1 first month of an eligible Marketing plan (limited time)', '14-day free trial; 15% off first 12 months on 10,000+ contacts'],
          ],
        },
        sources: [
          { href: 'https://www.klaviyo.com/pricing', text: 'Klaviyo pricing page, checked on 1 December 2026' },
          { href: 'https://mailchimp.com/pricing/marketing/', text: 'Mailchimp marketing pricing page, checked on 1 December 2026' },
        ],
      },
      {
        id: 'pricing',
        h2: 'Klaviyo vs Mailchimp pricing: which costs more?',
        content: `Both price by audience size, but they count it slightly differently. Klaviyo prices by active profiles, which it defines as any contact you can market to. Mailchimp prices by contact ranges. The table shows regular monthly prices we recorded by moving each pricing page's selector on 1 December 2026. Mailchimp lists these as "starts at" prices, and both companies note overages or limits if you exceed your plan.`,
        table: {
          headers: ['Audience size', 'Klaviyo Email', 'Klaviyo Marketing', 'Mailchimp Essentials', 'Mailchimp Standard', 'Mailchimp Premium'],
          rows: [
            ['Up to 500', '$20', '$25', '$13', '$20', '$350'],
            ['About 2,500', '$60', '$80', '$45 (1,501 to 2,500)', '$60 (1,501 to 2,500)', '$350'],
            ['About 5,000', '$100', '$130', '$75 (2,501 to 5,000)', '$100 (2,501 to 5,000)', '$350'],
            ['About 10,000', '$150', '$195', '$110 (5,001 to 10,000)', '$135 (5,001 to 10,000)', '$350'],
            ['About 50,000', '$720', '$885', '$385 (40,001 to 50,000)', '$450 (40,001 to 50,000)', '$815'],
          ],
        },
        subsections: [
          {
            h3: 'Reading the price table fairly',
            content: `At small and mid sizes, Mailchimp Standard and Klaviyo Email were priced the same or close. At 50,000 contacts, Mailchimp Standard was well below Klaviyo Email. Mailchimp Essentials was the cheapest at every size but limits flows to four steps, and Mailchimp's pricing page did not offer Essentials above 50,000 contacts. Mailchimp also offered 15% off the first 12 months for lists of 10,000+ contacts on 1 December 2026, which we have left out of the table.`,
          },
        ],
        sources: [
          { href: 'https://www.klaviyo.com/pricing', text: 'Klaviyo pricing page active profile selector, checked on 1 December 2026' },
          { href: 'https://mailchimp.com/pricing/marketing/', text: 'Mailchimp pricing page contact selector, checked on 1 December 2026' },
        ],
      },
      {
        id: 'klaviyo-strengths',
        h2: 'Where is Klaviyo stronger than Mailchimp?',
        content: `Klaviyo's focus is the customer record. Its website describes a built-in data platform that unifies behavioral, transactional and engagement data in real time, and AI-powered analytics such as predicted next order date and churn risk that can drive targeting. It sells reviews, a Customer Hub, a helpdesk and an AI customer service agent on the same platform, and lists 400+ app integrations.

For a DTC store, that depth shows up in segments and flow branches: sending different post-purchase messages by product bought, holding back discounts from full-price buyers, or targeting customers who are due to reorder. Klaviyo's paid plans include campaigns and flows from the entry tier, so you do not need a higher plan just to build multi-step automations.`,
        sources: [
          { href: 'https://www.klaviyo.com/products/email-marketing', text: 'Klaviyo email marketing product page, checked on 1 December 2026' },
          { href: 'https://www.klaviyo.com/pricing', text: 'Klaviyo pricing page, checked on 1 December 2026' },
        ],
      },
      {
        id: 'mailchimp-strengths',
        h2: 'Where is Mailchimp stronger than Klaviyo?',
        content: `Mailchimp is often cheaper at the entry level and at large list sizes on its Standard plan, and it is familiar to many teams. It suits businesses that send newsletters, event invites or content alongside store emails.

Its Shopify integration page describes the store features most brands need: welcome, abandoned cart and back-in-stock automations, unique single-use discount codes in email, SMS and pop-up forms, syncing Shopify segments for personalization, and seeing campaign revenue in the Shopify dashboard. Standard and Premium allow up to 200 flows, and Premium adds unlimited seats and audiences, enterprise SSO and phone and priority support, according to Mailchimp's pricing page.`,
        sources: [
          { href: 'https://mailchimp.com/integrations/shopify/', text: 'Mailchimp Shopify integration page, checked on 1 December 2026' },
          { href: 'https://mailchimp.com/pricing/marketing/', text: 'Mailchimp marketing pricing page, checked on 1 December 2026' },
        ],
      },
      {
        id: 'how-to-decide',
        h2: 'How do you choose between Klaviyo and Mailchimp?',
        content: `Work through these steps with your real list and goals.`,
        list: [
          '1. Decide what share of your email revenue should come from automated flows rather than campaigns.',
          '2. If flows matter, rule out Mailchimp Essentials, since it limits flows to four steps.',
          '3. Price Klaviyo Email or Marketing against Mailchimp Standard at your list size now and in 12 months.',
          '4. Add SMS costs for both, using each platform\'s own SMS pricing.',
          '5. Check that your reviews, subscriptions and loyalty apps integrate with your choice.',
          '6. Pick the platform your team, or your agency, will actually run well every week.',
        ],
      },
      {
        id: 'who-for',
        h2: 'Who is each platform for?',
        content: `Klaviyo usually fits Shopify and DTC brands whose growth depends on retention: repeat purchase, replenishment and segment-based offers. It also fits brands that want email, SMS, reviews and service data in one place.

Mailchimp usually fits businesses with mixed email needs, small stores that want a low entry price, and larger lists where Mailchimp Standard's price matters more than advanced segmentation.

Brand Scaling runs Klaviyo email and SMS for DTC clients, and builds flows that match the offers and angles in our Meta and TikTok ads. If you are on Mailchimp and it works, we will tell you. Our ecommerce email marketing service focuses on the flows, offers and list health that drive revenue on any platform.`,
      },
    ],
    faqs: [
      {
        question: 'Is Mailchimp cheaper than Klaviyo?',
        answer: 'Usually at the entry level. On 1 December 2026, Mailchimp Essentials started at $13 a month for up to 500 contacts against $20 for Klaviyo Email. Mailchimp Standard and Klaviyo Email were the same or close at small and mid sizes, while Mailchimp Standard was much cheaper at 50,000 contacts. Check both pricing pages for your size.',
      },
      {
        question: 'Is Klaviyo better than Mailchimp for Shopify?',
        answer: 'For most Shopify brands that rely on automated flows and detailed segments, Klaviyo is the stronger fit because it is built around ecommerce customer data. Mailchimp\'s Shopify integration covers the core automations and discount codes, and suits stores with simpler needs or mixed newsletter content. Both connect to Shopify.',
      },
      {
        question: 'Does Mailchimp have a free plan?',
        answer: 'Mailchimp\'s pricing page said on 1 December 2026 that businesses under 250 contacts can use it free, with core features for early growth. Sending pauses if you exceed the contact or send limit. Paid plans offered a 14-day free trial. Check Mailchimp\'s pricing page for the current free plan limits.',
      },
      {
        question: 'Can Mailchimp do abandoned cart emails?',
        answer: 'Yes. Mailchimp\'s Shopify integration page lists abandoned cart reminders, welcome emails and back-in-stock alerts as automations. On the Essentials plan, automation flows are limited to four steps, while Standard and Premium allow up to 200 flows. Most stores that rely on flows choose Standard or above.',
      },
      {
        question: 'How many emails can I send on Klaviyo and Mailchimp?',
        answer: 'Klaviyo\'s Email and Marketing plans allow 10 times your active profile count each month. Mailchimp allows 10 times contacts on Essentials, 12 times on Standard and 15 times on Premium. A brand with 5,000 contacts could send 50,000 emails on Klaviyo Email or 60,000 on Mailchimp Standard.',
      },
      {
        question: 'Should I switch from Mailchimp to Klaviyo?',
        answer: 'Switch when your growth depends on segmentation and flows that Mailchimp cannot easily support, and the extra revenue covers any price difference. Record current flow revenue first, migrate in a quiet sales period and compare results for 60 days. If Mailchimp already runs your flows well, switching may not be worth it.',
      },
    ],
    related: [
      '/compare/klaviyo-alternatives',
      '/compare/omnisend-vs-klaviyo',
      '/compare/omnisend-pricing',
      '/klaviyo-agency',
      '/klaviyo-agency',
      '/blog/ecommerce-email-flows',
    ],
    cta: {
      heading: 'Want flows that match your ads?',
      text: 'Book a free Brand Growth Audit. We review your email platform, flows and offers next to your Meta and TikTok ads, and map the retention revenue you are missing.',
    },
  },

  // ------------------------------------------------------------------
  // 5. Glossary: CPG
  // ------------------------------------------------------------------
  {
    path: '/glossary/cpg',
    kind: 'glossary',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'cpg meaning',
    secondaryKeywords: [
      'what does cpg stand for',
      'consumer packaged goods',
      'cpg vs dtc',
      'cpg examples',
      'cpg brands online',
    ],
    titleTag: 'CPG Meaning: Consumer Packaged Goods | Brand Scaling',
    metaDescription: 'CPG meaning explained: what consumer packaged goods are, examples by category, CPG vs DTC, and how CPG brands sell on their own store and marketplaces.',
    h1: 'CPG Meaning: What Consumer Packaged Goods Are and How They Sell Online',
    eyebrow: 'Glossary: CPG',
    quickAnswer: {
      question: 'What does CPG mean?',
      answer: 'CPG stands for consumer packaged goods: everyday products people use up and buy again, such as food, drinks, skincare, cleaning supplies and vitamins. CPG describes what a brand sells. It is not a sales channel, so a CPG brand can sell through supermarkets, Amazon, its own Shopify store, or all three at once.',
    },
    intro: `CPG means consumer packaged goods. The term covers products sold to consumers in packaging, used up fairly quickly and bought again: snacks, coffee, shampoo, supplements, pet food and dish soap are all CPG. You will also hear FMCG, short for fast-moving consumer goods, which means much the same thing and is more common outside the US.

The term matters for marketing because CPG products share the same economics. Prices per unit are low, competition on the shelf and in search results is intense, and profit depends on customers coming back. That shapes how a CPG brand should spend on ads, email and retail.`,
    sections: [
      {
        id: 'examples',
        h2: 'What are examples of CPG products?',
        content: `Most CPG products fall into a handful of categories. What they have in common is regular use and repeat purchase, rather than a one-off buy like furniture or electronics.`,
        table: {
          headers: ['Category', 'Typical products', 'Why it counts as CPG'],
          rows: [
            ['Food and snacks', 'Cereal, chips, protein bars, sauces', 'Eaten and replaced every few days or weeks'],
            ['Beverages', 'Coffee, tea, soda, energy drinks', 'High repeat rate, often bought in multiples'],
            ['Personal care and beauty', 'Shampoo, skincare, deodorant, cosmetics', 'Used daily and replenished'],
            ['Health and wellness', 'Vitamins, supplements, over-the-counter remedies', 'Taken on a routine, suits subscriptions'],
            ['Household', 'Detergent, cleaning sprays, paper towels', 'Consumed steadily, bought on a cycle'],
            ['Pet care', 'Pet food, treats, litter', 'Predictable reorder timing'],
          ],
        },
      },
      {
        id: 'cpg-vs-dtc',
        h2: 'What is the difference between CPG and DTC?',
        content: `CPG describes the product. DTC, direct to consumer, describes the sales channel: the brand sells straight to buyers, usually through its own website, without a retailer in between. The two overlap. A skincare brand selling cleanser on its own Shopify store is both a CPG brand and a DTC brand.

Traditional CPG companies sell mostly through retailers and distributors and market for awareness at scale. Digitally native CPG brands often start DTC, learn who buys and why from their own data, then add Amazon and retail later. Our guide to what DTC marketing is covers the channel side in more detail.`,
        table: {
          headers: ['', 'Traditional CPG (retail-led)', 'DTC CPG brand'],
          rows: [
            ['Main channel', 'Supermarkets, pharmacies, mass retail', 'Own website, then marketplaces and retail'],
            ['Customer data', 'Mostly held by the retailer', 'Owned by the brand: emails, orders, behavior'],
            ['Pricing control', 'Shared with retailers and promotions', 'Set by the brand'],
            ['Marketing focus', 'Reach, shelf placement, trade promotions', 'Paid social, search, email and SMS retention'],
            ['Margin pressure', 'Retailer and distributor margins', 'Ad costs, shipping and fulfillment'],
          ],
        },
      },
      {
        id: 'how-cpg-sells-online',
        h2: 'How do CPG brands sell online?',
        content: `Most CPG brands that grow online use several channels at once, in roughly this order.`,
        list: [
          '1. Launch a DTC store, often on Shopify, to own customer data and test pricing and bundles.',
          '2. Use paid social on Meta and TikTok to find first buyers and learn which angles work.',
          '3. Build email and SMS flows for replenishment, since CPG buyers reorder on a cycle.',
          '4. Add subscriptions for products used on a routine, such as supplements or coffee.',
          '5. Expand to Amazon and TikTok Shop, where many shoppers already search for the category.',
          '6. Use online sales data to win retail placement, then support stores with local demand.',
        ],
      },
      {
        id: 'economics',
        h2: 'Why do CPG brands depend on repeat purchase?',
        content: `A CPG product usually has a low price per order. Paying to acquire a customer through ads can cost as much as the first order earns, or more. The profit comes from the second, third and tenth order, which is why lifetime value and retention matter more in CPG than in categories people buy once.

That has three practical effects. First, average order value matters, so bundles and multi-packs are common. Second, email and SMS flows timed to when a product runs out often drive a large share of profit. Third, the brand needs to know its contribution margin per order, so it knows how much it can afford to pay for a new customer. Our LTV and contribution margin glossary pages explain both measures.`,
      },
      {
        id: 'marketing',
        h2: 'How should a CPG brand approach marketing?',
        content: `Smaller CPG brands cannot outspend large companies on awareness, so they win on precision. Paid social lets a brand reach people with a specific need, such as a vegan protein or a fragrance-free cleanser, and test many hooks quickly. Content from real customers tends to work well, because CPG purchases are personal and low risk.

Set your acquisition targets from your own margins and repeat rate, not from a generic benchmark. Then make sure every new buyer enters a retention program. A DTC marketing agency that runs ads, creative and email together can connect those steps, so the brand pays for customers who come back. Food and beverage brands have extra concerns around shelf life, shipping weight and retail pricing, which our food and beverage page covers.`,
      },
    ],
    faqs: [
      {
        question: 'What does CPG stand for?',
        answer: 'CPG stands for consumer packaged goods. It means products sold to consumers in packaging that are used up and bought again fairly often, such as food, drinks, toiletries, cosmetics, cleaning products, vitamins and pet food. The term describes the type of product, not where or how it is sold.',
      },
      {
        question: 'Is CPG the same as FMCG?',
        answer: 'They are very close. FMCG means fast-moving consumer goods and is more common in the UK, Europe and Asia. CPG is the usual term in the US. Both describe everyday, frequently purchased products. Some people use FMCG for the fastest-selling items, such as groceries, but in practice the terms are used interchangeably.',
      },
      {
        question: 'What is a CPG brand?',
        answer: 'A CPG brand is a company that makes and sells consumer packaged goods, such as a snack, beverage, skincare or supplement brand. It might sell in supermarkets, on Amazon, through its own website or all of these. Many newer CPG brands start by selling direct to consumers online and add retail later.',
      },
      {
        question: 'What is the difference between CPG and retail?',
        answer: 'CPG refers to the products and the companies that make them. Retail refers to the stores, online or physical, that sell products to consumers. A CPG brand makes a shampoo; a retailer such as a pharmacy or an online marketplace sells it. A DTC brand acts as its own retailer by selling on its website.',
      },
      {
        question: 'Is CPG marketing different from other ecommerce marketing?',
        answer: 'The channels are the same, but the economics differ. CPG products have low order values and high repeat purchase, so brands focus on bundles to raise order value and on email, SMS and subscriptions to drive reorders. Acquisition targets should be set using lifetime value and contribution margin rather than first-order profit alone.',
      },
      {
        question: 'Can a small CPG brand compete online?',
        answer: 'Yes. Online channels let small CPG brands reach a specific audience without paying for retail shelf space. Paid social, a focused product range, strong reviews and good retention flows let them compete on relevance rather than budget. Many build demand online first, then use that sales history to approach retailers.',
      },
    ],
    related: [
      '/blog/what-is-dtc-marketing',
      '/for/food-beverage',
      '/glossary/ecommerce-kpis',
      '/glossary/ecommerce-kpis',
      '/glossary/shopify-terms',
      '/',
    ],
    cta: {
      heading: 'Growing a CPG brand online?',
      text: 'Book a free Brand Growth Audit. We review your ads, store and retention flows, and show where repeat purchase and order value can carry more of your growth.',
    },
    term: {
      name: 'CPG',
      alternateName: 'Consumer packaged goods',
      shortDefinition: 'CPG, or consumer packaged goods, are everyday products sold to consumers in packaging that are used up and bought again, such as food, drinks, personal care, household and pet products.',
    },
  },

  // ------------------------------------------------------------------
  // 6. Glossary: 3PL
  // ------------------------------------------------------------------
  {
    path: '/glossary/3pl',
    kind: 'glossary',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'what is a 3pl',
    secondaryKeywords: [
      'fulfillment center',
      'third-party logistics',
      '3pl meaning',
      '3pl vs fulfillment center',
      'ecommerce fulfillment',
    ],
    titleTag: 'What Is a 3PL? Third-Party Logistics | Brand Scaling',
    metaDescription: 'What is a 3PL? Learn what third-party logistics companies do, how a 3PL differs from a fulfillment center, how pricing works and when to outsource.',
    h1: 'What Is a 3PL? Third-Party Logistics for Ecommerce Brands',
    eyebrow: 'Glossary: 3PL',
    quickAnswer: {
      question: 'What is a 3PL?',
      answer: 'A 3PL, or third-party logistics provider, is a company that stores your inventory and ships your orders for you. It receives stock, keeps it in its fulfillment centers, picks and packs each order, hands it to carriers and often processes returns. Ecommerce brands use a 3PL when packing orders in-house stops being practical.',
    },
    intro: `What is a 3PL? It is an outside company that runs the physical side of ecommerce for you: warehousing, order fulfillment, shipping and returns. Instead of packing boxes in a garage or your own warehouse, you send stock to the 3PL, connect your store, and orders flow to them automatically.

The term "third party" separates it from first-party logistics, where you handle everything yourself, and second-party carriers such as postal services that only move parcels. For DTC brands, choosing a 3PL is a growth decision as much as an operations one, because delivery speed, accuracy and stock levels all affect conversion rate and repeat purchase.`,
    sections: [
      {
        id: 'what-3pl-does',
        h2: 'What does a 3PL do?',
        content: `Services vary by provider, but most ecommerce 3PLs handle the same core steps.`,
        list: [
          'Receiving: checking in inventory from your manufacturer and logging it into stock.',
          'Storage: holding products on shelves, bins or pallets in a fulfillment center.',
          'Pick and pack: pulling the right items for each order and packing them, often with inserts or branded packaging.',
          'Shipping: printing labels, choosing carriers and handing parcels over, with tracking sent back to your store.',
          'Returns: receiving returned items, inspecting them and restocking or writing them off.',
          'Kitting and bundling: assembling multi-product sets or gift boxes before or as orders arrive.',
          'Inventory reporting: stock levels and reorder alerts synced to your store.',
        ],
      },
      {
        id: '3pl-vs-fulfillment-center',
        h2: 'What is the difference between a 3PL and a fulfillment center?',
        content: `A fulfillment center is a building: a warehouse set up to store products and ship individual orders to consumers. A 3PL is a company. Most 3PLs operate one or more fulfillment centers, so the terms are often used interchangeably, but a 3PL may also offer freight, customs, B2B wholesale shipping and returns management. A traditional warehouse, by contrast, is built mainly for bulk storage and pallet shipments rather than single parcels.`,
        table: {
          headers: ['Option', 'What it is', 'Who holds stock', 'Best for'],
          rows: [
            ['Self-fulfillment', 'You pack and ship orders yourself', 'You', 'Early stage, low order volume'],
            ['3PL', 'Outside company runs storage, packing and shipping', 'The 3PL, on your behalf', 'Growing brands with steady order volume'],
            ['Fulfillment center', 'The facility where orders are stored and shipped', 'Whoever runs it: you or a 3PL', 'Shipping individual consumer orders'],
            ['Warehouse', 'Building for bulk storage', 'You or a logistics firm', 'Pallets, wholesale and long-term storage'],
            ['Dropshipping', 'Supplier ships direct to your customer', 'The supplier', 'Testing products without buying inventory'],
          ],
        },
      },
      {
        id: 'when-to-use',
        h2: 'When should an ecommerce brand use a 3PL?',
        content: `There is no fixed order count. The switch usually makes sense when packing orders takes time the founder or team should spend on growth, or when mistakes and delays start to cost sales. Common signs include orders shipping late after a sales spike, running out of space, wanting faster delivery to customers in other regions, and needing a reliable partner before scaling paid ads.

Ads are a good test. If a campaign doubles orders for a week, can you still ship on time? If not, scaling spend will create late deliveries, refunds and poor reviews. Brands moving from dropshipping to holding their own stock, a common step covered on our dropshipping page, often go straight to a 3PL.`,
      },
      {
        id: 'pricing',
        h2: 'How does 3PL pricing work?',
        content: `3PLs set their own rates, and they vary widely by location, product size and volume, so get written quotes rather than relying on averages. Most bills are built from the same fee types.`,
        table: {
          headers: ['Fee type', 'What it covers'],
          rows: [
            ['Receiving', 'Checking in inbound stock, often per hour, pallet or carton'],
            ['Storage', 'Space your inventory uses, per bin, shelf, pallet or cubic foot each month'],
            ['Pick and pack', 'Fee per order, plus a fee per extra item'],
            ['Packaging', 'Boxes, mailers and fillers, unless you supply your own'],
            ['Shipping', 'Carrier postage, often at rates the 3PL has negotiated'],
            ['Returns', 'Processing each returned item'],
            ['Setup or minimums', 'Onboarding fees or a minimum monthly bill at some providers'],
          ],
        },
      },
      {
        id: 'how-to-choose',
        h2: 'How do you choose a 3PL?',
        content: `Shortlist three providers and compare them on the same order profile.`,
        list: [
          '1. Pull last quarter\'s data: orders a month, items per order, product sizes and where customers live.',
          '2. Ask each 3PL to quote that exact profile, including receiving, storage, pick and pack and shipping.',
          '3. Check the integration with your store platform, so orders and tracking sync automatically.',
          '4. Ask about order cut-off times, accuracy targets and how they handle peaks such as BFCM.',
          '5. Confirm whether they can do kitting, inserts and custom packaging if you sell bundles.',
          '6. Read the contract for minimums, notice periods and who pays for lost or damaged stock.',
          '7. Start with a small inbound shipment and test real orders before moving all inventory.',
        ],
      },
      {
        id: 'margin-impact',
        h2: 'How does a 3PL affect margins and marketing?',
        content: `Fulfillment is a cost on every order, so it belongs in your contribution margin and break-even ROAS. A 3PL can raise or lower your cost per order compared with doing it yourself, depending on volume and the shipping rates it can get. Run the numbers in our profit margin calculator with the quoted fees included.

Fulfillment also shapes marketing results. Faster, reliable delivery helps conversion and reviews, and accurate stock levels stop you paying for ads that send people to sold-out products. When we scale Meta ads for a client, stock depth and shipping capacity are part of the plan.`,
      },
    ],
    faqs: [
      {
        question: 'What does 3PL stand for?',
        answer: '3PL stands for third-party logistics. It refers to a company that handles logistics for another business, typically storing inventory, picking and packing orders, shipping them and processing returns. For ecommerce brands, a 3PL replaces packing orders in-house and lets the team spend more time on product and marketing.',
      },
      {
        question: 'Is a 3PL the same as a fulfillment center?',
        answer: 'Not exactly. A fulfillment center is the facility where products are stored and orders are packed and shipped. A 3PL is the company providing the service, and it usually runs one or more fulfillment centers. The terms are often used interchangeably, but a 3PL may also offer freight, wholesale shipping and other logistics services.',
      },
      {
        question: 'How much does a 3PL cost?',
        answer: 'It depends on the provider, your product size, order volume and where you ship. Most 3PLs charge separately for receiving, storage, pick and pack, packaging and postage, and some have setup fees or monthly minimums. Ask several providers to quote the same order profile so you can compare full cost per order.',
      },
      {
        question: 'When should I switch to a 3PL?',
        answer: 'Switch when packing orders takes time that should go into growth, when shipping delays or errors start costing sales, or before you scale ad spend. A good test is whether you could ship on time if orders doubled for a week. If not, a 3PL is likely worth pricing out.',
      },
      {
        question: 'Can a 3PL ship bundles and custom packaging?',
        answer: 'Many can. Ask about kitting, which means assembling several products into one set, and about inserts, branded boxes and gift notes. These services usually carry extra fees. If bundles are part of your pricing strategy, confirm the 3PL can build them accurately before you launch a bundle offer in ads.',
      },
      {
        question: 'Is a 3PL better than dropshipping?',
        answer: 'They solve different problems. Dropshipping avoids buying inventory, but you control less of the product quality, packaging and delivery time. A 3PL ships stock you own, which gives you more control over branding and speed but requires buying inventory upfront. Many brands start with dropshipping and move to a 3PL once a product proves itself.',
      },
    ],
    related: [
      '/glossary/ecommerce-kpis',
      '/tools/profit-margin-calculator',
      '/for/dropshipping',
      '/glossary/shopify-terms',
      '/shopify-agency',
      '/glossary/shopify-terms',
    ],
    cta: {
      heading: 'Ready to scale without breaking fulfillment?',
      text: 'Book a free Brand Growth Audit. We review your ads, store and unit economics, including fulfillment costs, and plan growth your operations can keep up with.',
    },
    term: {
      name: '3PL',
      alternateName: 'Third-party logistics provider',
      shortDefinition: 'A 3PL is a third-party logistics company that stores a brand\'s inventory in its fulfillment centers and picks, packs, ships and processes returns for its orders.',
    },
  },

  // ------------------------------------------------------------------
  // 7. Glossary: Bundle pricing
  // ------------------------------------------------------------------
  {
    path: '/glossary/bundle-pricing',
    kind: 'glossary',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'bundle pricing',
    secondaryKeywords: [
      'product bundling',
      'bundle pricing strategy',
      'bundle pricing examples',
      'how to price a bundle',
    ],
    titleTag: 'Bundle Pricing: Examples and Margin Math | Brand Scaling',
    metaDescription: 'Bundle pricing explained: types of bundles, a worked margin example, how to price a bundle without giving away profit, and when bundles raise AOV.',
    h1: 'Bundle Pricing: How to Price Product Bundles Profitably',
    eyebrow: 'Glossary: Bundle Pricing',
    quickAnswer: {
      question: 'What is bundle pricing?',
      answer: 'Bundle pricing means selling two or more products together for one price, usually lower than buying each item separately. Ecommerce brands use it to raise average order value and spread shipping and ad costs across more items. A bundle is profitable when the extra margin from added items outweighs the discount you give.',
    },
    intro: `Bundle pricing is a pricing strategy where you combine products into one offer, such as a cleanser, serum and moisturizer sold as a routine, and charge a single price for the set. The bundle price is normally below the total of the individual prices, which gives the shopper a reason to buy more at once.

For DTC brands, bundles are one of the most direct levers on average order value. Ad cost, payment processing and much of shipping are paid per order, not per item. Putting more items into each order spreads those costs further, as long as the discount does not eat the gain.`,
    sections: [
      {
        id: 'types',
        h2: 'What are the main types of bundle pricing?',
        content: `Most ecommerce bundles fit one of these patterns.`,
        table: {
          headers: ['Type', 'How it works', 'Example'],
          rows: [
            ['Pure bundle', 'Items are only sold together', 'A gift set not sold as separate products'],
            ['Mixed bundle', 'Items sold alone or as a set at a lower combined price', 'Shampoo and conditioner, each available separately'],
            ['Multi-pack', 'Several units of the same product', 'Three-month supply of a supplement'],
            ['Build your own', 'Shopper picks any items from a range for a set price', 'Any three candles for one price'],
            ['Tiered or volume', 'Discount grows with quantity', '10% off two items, 15% off three'],
            ['Buy one, get one', 'A second item free or discounted', 'Buy one serum, get a second at half price'],
          ],
        },
      },
      {
        id: 'worked-example',
        h2: 'How does bundle pricing affect margin? A worked example',
        content: `Illustrative numbers only. These figures are made up to show the math. They are not benchmarks or results from any brand.

Assume a skincare store sells a serum at $40 with a product cost of $10, and a moisturizer at $30 with a product cost of $8. Shipping and fulfillment cost $8 for a single-item order and $9 for a two-item order. Payment fees are 3% of the order value.

Single serum order: revenue $40. Costs are $10 product, $8 shipping and $1.20 fees, so $19.20. Contribution before ads is $20.80.

Bundle of serum and moisturizer at $60, which is about 14% off the $70 separate price: costs are $18 product, $9 shipping and $1.80 fees, so $28.80. Contribution before ads is $31.20.

The bundle earns $10.40 more per order than the serum alone, even after a $10 discount. If it costs $20 in ad spend to win each order, the single serum leaves $0.80 and the bundle leaves $11.20.`,
        table: {
          headers: ['Illustrative only', 'Serum alone', 'Bundle at $60', 'Both items at full price ($70)'],
          rows: [
            ['Revenue', '$40.00', '$60.00', '$70.00'],
            ['Product cost', '$10.00', '$18.00', '$18.00'],
            ['Shipping and fulfillment', '$8.00', '$9.00', '$9.00'],
            ['Payment fees (3%)', '$1.20', '$1.80', '$2.10'],
            ['Contribution before ads', '$20.80', '$31.20', '$40.90'],
            ['After $20 ad cost per order', '$0.80', '$11.20', '$20.90'],
          ],
        },
        subsections: [
          {
            h3: 'Where the bundle loses money',
            content: `The last column shows the risk. A shopper who would have bought both items at full price leaves $40.90 before ads. If that shopper buys the bundle instead, you give up $9.70 per order. A bundle pays when it turns one-item buyers into two-item buyers, not when it discounts orders that were already coming. Use our discount break-even calculator to test how many extra orders a discount needs, and our AOV calculator to track the change in order value.`,
          },
        ],
      },
      {
        id: 'how-to-price',
        h2: 'How do you price a bundle?',
        content: `Follow these steps with your real costs.`,
        list: [
          '1. List the full price, product cost and shipping cost of each item in the bundle.',
          '2. Work out contribution margin for the most common single-item order today.',
          '3. Set a bundle discount and calculate contribution for the bundle at that price.',
          '4. Check that the bundle contribution beats the single-item contribution by a clear margin.',
          '5. Estimate how many bundle buyers would have bought every item anyway, and subtract that lost margin.',
          '6. Launch the bundle and track AOV, items per order and contribution per order for several weeks.',
          '7. Adjust the discount or bundle contents based on what the numbers show.',
        ],
      },
      {
        id: 'bundle-vs-discount',
        h2: 'Is bundle pricing better than a sitewide discount?',
        content: `Often, yes. A sitewide discount lowers the price of every order, including orders that would have happened at full price. A bundle discount only applies when the shopper adds more items, so the discount is tied to extra revenue. Bundles also protect the perceived value of individual products, because the single price does not change.

Discounts still have a place, for example in seasonal sales or to clear stock. The point is to know what each offer costs. Our Black Friday discount strategy guide covers how to plan promotions that protect margin.`,
      },
      {
        id: 'best-practices',
        h2: 'What makes a bundle work?',
        content: `The best bundles solve a real need: a full routine, a starter kit, or a supply that lasts until the next order. They are easy to understand, show the saving clearly, and use products that are better together.

Bundles also make strong ad offers, because a complete set is easier to show and explain than a single item. On the store, place bundles on product pages and in the cart, and test bundle versus single-item offers as part of your ecommerce CRO agency work or in-house testing. Check that your fulfillment partner can pick bundles accurately before you promote them.`,
      },
    ],
    faqs: [
      {
        question: 'What is an example of bundle pricing?',
        answer: 'A common example is a skincare routine of cleanser, serum and moisturizer sold together for less than the three items cost separately. Others include multi-packs of a supplement, any three candles for a set price, or buy one and get a second at half price. Each gives a reason to add more items.',
      },
      {
        question: 'Does bundle pricing increase profit?',
        answer: 'It can, when the bundle turns one-item orders into multi-item orders. Shipping, payment fees and ad costs are spread across more items, so contribution per order rises. It reduces profit when shoppers who would have bought everything at full price take the discount instead. Track contribution per order, not just revenue.',
      },
      {
        question: 'How much should you discount a bundle?',
        answer: 'There is no fixed figure. Work out contribution margin for the bundle at different prices, then compare it with the single-item order it replaces. The discount should be large enough to change behavior but leave more profit per order than before. Test a modest discount first and adjust based on results.',
      },
      {
        question: 'What is the difference between pure and mixed bundling?',
        answer: 'In pure bundling, the products are only available as a set, such as a gift box. In mixed bundling, each product is sold on its own and also as a set at a lower combined price. Most ecommerce brands use mixed bundling, because it gives shoppers a choice and makes the saving easy to see.',
      },
      {
        question: 'How does bundle pricing affect average order value?',
        answer: 'Bundles usually raise average order value because each bundle order includes more items at a higher total price than a typical single-item order. Measure AOV before and after launching a bundle, along with items per order and contribution per order, so you know the rise in order value is also a rise in profit.',
      },
      {
        question: 'Should bundles be used in paid ads?',
        answer: 'Often they make strong ad offers, because a full set is easy to show and the saving is clear. Higher order value also gives you more room on acquisition cost. Test bundle offers against single products in your ads, and send bundle traffic to a page that explains what is included and why.',
      },
    ],
    related: [
      '/tools/discount-break-even-calculator',
      '/tools/aov-calculator',
      '/glossary/ecommerce-kpis',
      '/glossary/ecommerce-kpis',
      '/blog/black-friday-discount-strategy',
      '/cro-agency',
    ],
    cta: {
      heading: 'Want bundles that raise profit, not just AOV?',
      text: 'Book a free Brand Growth Audit. We review your offers, margins and store, and design bundle tests that lift order value without giving margin away.',
    },
    term: {
      name: 'Bundle pricing',
      alternateName: 'Product bundling',
      shortDefinition: 'Bundle pricing is a strategy of selling two or more products together for a single price, usually lower than the sum of their individual prices, to raise order value.',
      formula: 'Bundle contribution = bundle price - product costs - shipping and fulfillment - payment fees',
    },
  },
];
