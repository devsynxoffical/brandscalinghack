// Blog batch 11 (30 Nov 2026): daily blog plan, calendar day 2 (docs/daily-blog-plan-2026-11-29.md).
// The priority-queue posts (TikTok Shop fees, Shopify vs Shopify Plus, agency lists) wait until their
// source pages can be read; this one relies only on Meta's own Andromeda post (already cited on
// /blog/meta-andromeda) and Brand Scaling's published creative process. Plain text only, no em dashes.

const author = {
  name: 'Gaurav Kapoor',
  title: 'Founder, Brand Scaling',
  avatar: '/team/gaurav.webp',
  credentials: '12+ years in ecommerce, founder of Brand Scaling, published case studies with dashboard screenshots',
  profileUrl: '/about',
  youtubeUrl: 'https://www.youtube.com/@gauravecom',
  instagramUrl: 'https://www.instagram.com/gauravecomm/',
  linkedinUrl: 'https://www.linkedin.com/in/gauravecom/'
};

export default [
  {
    slug: 'meta-andromeda-creative-strategy',
    title: 'Meta Andromeda Creative Strategy: How to Build a Creative Bank That Scales',
    titleTag: 'Meta Andromeda Creative Strategy | Brand Scaling',
    metaDescription: 'A creative strategy for Meta Andromeda: what counts as a different ad, how to plan concepts with a hook and angle matrix, how many to test and when to cut.',
    primaryKeyword: 'andromeda creative strategy',
    secondaryKeywords: ['meta andromeda creative', 'creative diversification meta ads', 'andromeda creative testing', 'how many creatives meta ads'],
    publishDate: '2026-11-30',
    updatedDate: '2026-11-30',
    readTime: '9 min read',
    category: 'Meta Ads',
    relatedLinks: [
      { href: '/blog/meta-andromeda', title: 'Meta Andromeda Explained', text: 'What Andromeda is and how retrieval and ranking work.' },
      { href: '/creative-strategy-agency', title: 'Performance Creative Agency', text: 'Have the hook and angle matrix built and tested for you every week.' },
      { href: '/meta-ads-agency', title: 'Meta Ads Agency for Ecommerce', text: 'Account structure, bidding and scaling around the creative bank.' },
      { href: '/blog/meta-ads-creative-testing', title: 'Ad Creative Testing for Meta Ads', text: 'The testing framework that finds winners.' },
      { href: '/glossary/meta-ads-metrics', title: 'Creative Fatigue', text: 'How to spot it before costs rise.' }
    ],
    author,
    directAnswer: 'Under Meta Andromeda, creative variety decides how many people your ads can reach, so a creative strategy has to produce genuinely different ads, not small edits of one ad. Plan concepts from a hook and angle matrix: different buyer problems, promises, formats and creators. Run them in a few broad campaigns, test new concepts every week, iterate the winners, and retire ads that spend past your break-even cost per purchase without converting.',
    definitionBox: {
      term: 'Creative bank',
      definition: 'The set of live and ready-to-launch ads in an account, planned so that it covers many different buyer motivations and formats rather than many versions of the same ad.'
    },
    tableOfContents: [
      { id: 'why-creative', text: 'Why creative strategy matters more under Andromeda' },
      { id: 'what-is-different', text: 'What counts as a different ad?' },
      { id: 'matrix', text: 'How to plan concepts with a hook and angle matrix' },
      { id: 'how-many', text: 'How many new creatives should you make?' },
      { id: 'weekly-cycle', text: 'The weekly creative cycle, step by step' },
      { id: 'mistakes', text: 'Common Andromeda creative mistakes' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'why-creative',
        h2: 'Why creative strategy matters more under Andromeda',
        content: `Meta Andromeda is the retrieval system Meta uses to choose, from a very large pool of ads, the small set that could be shown to each person before the final ranking step. Meta described it on its engineering blog in December 2024. Because retrieval decides which ads are even considered for each person, an account full of near-identical ads gives the system little choice: those ads tend to reach the same people, compete with each other and fatigue together.

An account with many genuinely different ads gives Andromeda more ways to match a person with an ad that suits them. That is why, for ecommerce brands, the creative plan now does much of the work that detailed audience targeting used to do.`
      },
      {
        id: 'what-is-different',
        h2: 'What counts as a different ad?',
        content: `Changing a colour, a caption or the first frame of the same video is an iteration. It is useful for improving a winner, but it does not add a new way to reach people. A different ad changes the reason someone would buy.`,
        table: {
          headers: ['Change', 'Iteration or new concept?', 'Use it for'],
          rows: [
            ['New buyer problem or desire (for example, gifting instead of self-purchase)', 'New concept', 'Reaching a new group of buyers'],
            ['New promise or angle (price, speed, results, social proof)', 'New concept', 'Testing a different reason to buy'],
            ['New format (creator video, product demo, static, carousel)', 'New concept', 'Reaching people who respond to different formats'],
            ['New creator or on-screen person', 'Usually a new concept', 'Matching different audiences'],
            ['New hook on the same video', 'Iteration', 'Improving a proven concept'],
            ['New caption, colour or end card', 'Iteration', 'Small lifts on a winner']
          ]
        }
      },
      {
        id: 'matrix',
        h2: 'How to plan concepts with a hook and angle matrix',
        content: `A hook and angle matrix is a grid that turns research into a list of distinct concepts. Down one side are the buyer problems and desires your product answers. Across the top are the angles and formats you can use to show them. Each cell is one concept to brief. At Brand Scaling we brief from a matrix of 45+ cells, built from customer reviews, support questions, comments on past ads and long-running competitor ads in the Meta Ads Library.`,
        list: [
          '1. Collect the reasons people buy and the objections they raise, in their own words.',
          '2. Group them into 5 to 8 buyer problems or desires.',
          '3. List the angles and formats you can produce: demo, testimonial, comparison, founder story, problem and solution, unboxing.',
          '4. Fill the grid and mark which cells you have already tested.',
          '5. Brief the empty cells first; iterate on the cells that already produced winners.'
        ]
      },
      {
        id: 'how-many',
        h2: 'How many new creatives should you make?',
        content: `There is no number that suits every account; it depends on budget, product and how fast ads fatigue. Two rules hold in practice. First, keep adding genuinely new concepts every week, so the account never depends on one or two ads. Second, scale production with spend: the more budget an account runs, the faster each ad reaches its audience and the more new concepts it needs.

For the DTC accounts we manage, that means 30 to 50+ new ad creatives a month, briefed from the matrix above. Smaller brands can start with a handful of new concepts a week and grow output as budget grows.`
      },
      {
        id: 'weekly-cycle',
        h2: 'The weekly creative cycle, step by step',
        content: `Creative strategy only works as a routine. This is the cycle we run.`,
        list: [
          '1. Monday: read last week\'s results by concept, not by ad, against your break-even cost per purchase.',
          '2. Brief new concepts from empty matrix cells, plus iterations of last week\'s winners.',
          '3. Produce and edit: each shoot cut into several hooks and lengths.',
          '4. Launch new concepts into the testing campaign; keep proven ads in the scaling campaign.',
          '5. Cut ads that spend past your break-even cost per purchase without converting, and move winners into scaling.',
          '6. Update the matrix so next week\'s briefs fill the gaps.'
        ]
      },
      {
        id: 'mistakes',
        h2: 'Common Andromeda creative mistakes',
        content: `Most accounts that struggle after the Andromeda changes share the same habits.`,
        list: [
          'Launching ten versions of one video and calling it diversification.',
          'Splitting a small budget into many narrow ad sets, so no ad gathers enough purchases to learn from.',
          'Judging creative on clicks or thumb-stop rate instead of cost per purchase and revenue.',
          'Letting one winner run until it fatigues, with nothing new ready to replace it.',
          'Copying competitor ads exactly instead of using them to find untested angles.'
        ]
      }
    ],
    faqs: [
      { question: 'What is an Andromeda creative strategy?', answer: 'A plan for producing genuinely different ads, across buyer problems, angles, formats and creators, so Meta\'s Andromeda retrieval system has many ways to match people with your ads. It replaces narrow audience targeting as the main lever for reach on Meta.' },
      { question: 'Does creative diversification mean more ads or different ads?', answer: 'Different ads. Many small edits of one video count as one concept. Diversification means new reasons to buy, new formats and new creators, each tested and judged on cost per purchase.' },
      { question: 'How many creatives do I need for Meta ads after Andromeda?', answer: 'It depends on budget and how fast ads fatigue, so there is no fixed number. Add new concepts every week and scale output with spend. The DTC accounts we manage get 30 to 50+ new creatives a month.' },
      { question: 'Should I still use interest targeting with Andromeda?', answer: 'For most ecommerce accounts, broad targeting with a strong, varied creative bank works better than many narrow interest ad sets, because the creative now does much of the targeting. Narrow targeting can still help for small tests or specific offers.' },
      { question: 'Who can build a creative strategy for my Meta ads?', answer: 'An in-house creative strategist, a freelancer or a performance creative agency. Brand Scaling builds the hook and angle matrix, briefs and tests 30 to 50+ new ads a month, and runs them inside the Meta account.' }
    ]
  }
];
