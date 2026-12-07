export const SITE = {
  name: 'Peyote Labs',
  url: 'https://www.peyote-labs.com',
  email: 'hello@peyotelabs.com',
  linkedin: 'https://www.linkedin.com/company/peyote-labs-software-company/',
  location: 'Kraków',
  founders: 'Andrii & Bohdan',
  phone: '+48792221846',
  phoneDisplay: '+48 792 221 846',
}

export type ServiceFaq = { q: string; a: string }

export type Service = {
  slug: string
  index: string
  name: string
  short: string
  outcome: string
  problem: string
  /** Extra depth for SEO — plain paragraphs under the problem */
  depth: string[]
  deliver: string[]
  process: string[]
  outcomes: string[]
  whoFor: string[]
  faqs: ServiceFaq[]
}

export const SERVICES: Service[] = [
  {
    slug: 'websites',
    index: 'I',
    name: 'Websites',
    short: 'Fast, sharp websites that explain what you sell and turn visitors into leads — design, build and SEO in one.',
    outcome: 'A site that loads fast, reads clearly and ranks — shipped, not stuck in revisions.',
    problem:
      'Most company sites are slow, vague and built to impress an agency — not to convert a visitor. They read like brochures and rank like ghosts.',
    depth: [
      'A site should do one job well: make the next step obvious. That means clear positioning, honest copy and pages structured for both people and search engines — not a slideshow of features.',
      'We write before we decorate. Message, funnel and technical SEO land in the first version. Design follows the argument, so you do not end up with a pretty page that cannot explain what you sell.',
      'You own the codebase. We ship on modern stacks (typically Next.js) with a component system your team can extend, plus SEO automation that keeps pages, metadata and internal links in shape as the site grows.',
    ],
    deliver: [
      'A fast, responsive site with a clear message and one obvious action per page',
      'Technical SEO from the first commit: structure, metadata, sitemap, internal links',
      'A component system your team can extend without breaking the design',
      'Analytics and event tracking wired to the goals that matter',
    ],
    process: [
      'Map the offer, the audience and the one decision each page should drive',
      'Write the copy first, design around the argument',
      'Build in production-grade components, ship a real version early',
      'Measure, then improve what does not earn its place',
    ],
    outcomes: [
      'A site that loads fast and reads clearly',
      'Pages structured to rank and to convert',
      'A codebase you own and can maintain',
    ],
    whoFor: [
      'Companies that need a credible web presence for sales and outreach',
      'Teams stuck with a brochure site that does not convert or rank',
      'Founders launching a new product or brand',
    ],
    faqs: [
      { q: 'How long does a typical site take?', a: 'Most sites ship in weeks, not quarters — once message and scope are clear. We prefer an early real version over a long design phase.' },
      { q: 'Do you write the copy?', a: 'Yes. Copy is part of the build. We draft from your positioning and tighten it with you — no “lorem ipsum” left for later.' },
      { q: 'Is SEO included?', a: 'Technical SEO is built in: crawlable pages, titles, meta, headings, sitemap and sensible internal links. Rankings still need content depth and time — we tell you honestly what that takes.' },
      { q: 'Who owns the code?', a: 'You do. We hand over the repository and a deploy setup you can keep, extend or move.' },
      { q: 'Can you redesign an existing site?', a: 'Yes — when keeping the domain and fixing design, speed and SEO is smarter than starting from zero. We say so when a rebuild is the wrong spend.' },
    ],
  },
  {
    slug: 'mobile-apps',
    index: 'II',
    name: 'Mobile apps',
    short: 'iOS and Android apps, from the first prototype to the App Store and Google Play.',
    outcome: 'An app people keep on their home screen — not a website squeezed into a wrapper.',
    problem:
      'Mobile projects stall in endless specs and agency hand-offs. By the time anything reaches a phone, the budget is gone and the idea has not met a single user.',
    depth: [
      'We start with the one flow that matters — the thing a user opens the app to do — and get it running on a real phone fast. Everything else is built around evidence from that first version.',
      'We build cross-platform (typically React Native / Expo) so one codebase serves iOS and Android, with native features where they earn their place: push notifications, camera, payments, offline mode.',
      'Design, backend, store listings and release are handled by the same two people, so nothing is lost between a designer, a developer and a project manager.',
    ],
    deliver: [
      'A clickable prototype you can test before the real build',
      'A production app for iOS and Android from one codebase',
      'Backend, accounts, payments and push notifications as needed',
      'App Store and Google Play release, with analytics and crash reporting',
    ],
    process: [
      'Find the core flow and sketch it on a real screen',
      'Prototype, test with real users, cut what nobody needs',
      'Build the production app and its backend',
      'Release to the stores, then improve on usage data',
    ],
    outcomes: [
      'A working app in users’ hands early',
      'One codebase for both platforms',
      'A release and update process you control',
    ],
    whoFor: [
      'Founders turning an idea into a first app',
      'Companies that need a customer or field-team app',
      'Teams whose app project stalled with another vendor',
    ],
    faqs: [
      { q: 'Native or cross-platform?', a: 'Usually cross-platform — one codebase, both stores, faster updates. If your app truly needs native-only features, we say so up front.' },
      { q: 'Do you handle the App Store and Google Play?', a: 'Yes: builds, listings, screenshots, review submissions and updates.' },
      { q: 'Can you build the backend too?', a: 'Yes. Accounts, databases, payments, admin panels and integrations are part of the job.' },
      { q: 'Can we start with a prototype only?', a: 'Yes. A tested prototype is often the smartest first step before committing to a full build.' },
    ],
  },
  {
    slug: 'automation',
    index: 'III',
    name: 'Automation',
    short: 'AI agents and workflows that take repetitive work off your team — leads, documents, reports, support.',
    outcome: 'Hours of manual work handled by systems that run on their own.',
    problem:
      'Teams lose whole days to copy-paste: moving data between tools, answering the same questions, building the same report every Monday. It is slow, error-prone and nobody’s real job.',
    depth: [
      'We map how work actually flows through your company and find the steps a system can do better than a person. Then we automate those — and leave judgement calls with people.',
      'We use AI where it earns its place: reading documents, drafting replies, sorting requests, summarising calls. Around it we build plain, reliable plumbing between the tools you already use.',
      'Every automation comes with logging and a human fallback, so when something unusual happens it is flagged, not silently broken.',
    ],
    deliver: [
      'A map of the processes worth automating, ranked by time saved',
      'AI assistants and agents for support, sales and operations',
      'Integrations between your CRM, email, docs, sheets and other tools',
      'Monitoring, logs and alerts so you can trust what runs',
    ],
    process: [
      'Shadow the work and measure where time goes',
      'Automate the highest-value process first',
      'Run it alongside people, compare, then switch over',
      'Expand to the next process once the first one pays off',
    ],
    outcomes: [
      'Fewer manual steps and fewer mistakes',
      'Faster response to leads and customers',
      'A team that spends time on work that needs people',
    ],
    whoFor: [
      'Teams drowning in repetitive admin and copy-paste',
      'Companies that want AI to do real work, not demos',
      'Founders who need to scale without hiring for routine tasks',
    ],
    faqs: [
      { q: 'Which tools can you connect?', a: 'Most tools with an API or export: CRMs, email, calendars, Google Workspace, Notion, spreadsheets, accounting and messaging apps.' },
      { q: 'Is our data safe with AI?', a: 'We choose providers and settings per project, keep sensitive data out of prompts where possible and never train models on your data.' },
      { q: 'What if the AI gets something wrong?', a: 'Automations are built with checks, logs and a human fallback. Anything uncertain is routed to a person instead of guessed.' },
      { q: 'Where should we start?', a: 'With one process that eats the most time each week. One working automation teaches more than a long strategy deck.' },
    ],
  },
  {
    slug: 'internal-systems',
    index: 'IV',
    name: 'Internal systems',
    short: 'CRMs, dashboards, portals and back-office tools shaped to how your company actually works.',
    outcome: 'One place for your clients, orders and numbers — instead of ten spreadsheets.',
    problem:
      'Off-the-shelf software forces your process into someone else’s shape, and spreadsheets fall apart the moment two people edit them. The result: lost data, double work and decisions made on stale numbers.',
    depth: [
      'We build the tools your team uses every day: a CRM that matches your sales cycle, a booking or order system, a client portal, a dashboard that shows today’s numbers instead of last month’s.',
      'Each system is designed around real workflows — who enters what, who approves, who needs to see it — so it is adopted, not abandoned after a week.',
      'Systems connect to what you already run, and we add automation and AI where they save time: auto-filled records, smart search, generated reports.',
    ],
    deliver: [
      'Custom CRMs, booking, order and inventory tools',
      'Client and partner portals with secure access',
      'Live dashboards connected to your real data',
      'Roles, permissions, audit history and exports',
    ],
    process: [
      'Map the workflow and the people in it',
      'Design screens around daily tasks, not features',
      'Ship a first version to a small group, then roll out',
      'Iterate as the team uses it',
    ],
    outcomes: [
      'One source of truth for the business',
      'Less double entry and fewer lost details',
      'Decisions based on live numbers',
    ],
    whoFor: [
      'Companies outgrowing spreadsheets',
      'Teams fighting a generic tool that does not fit',
      'Businesses that want their data in one place',
    ],
    faqs: [
      { q: 'Why not just buy an off-the-shelf tool?', a: 'Sometimes you should — and we will tell you. Custom pays off when your process is your edge or when generic tools cost more in workarounds than they save.' },
      { q: 'Can you migrate our existing data?', a: 'Yes. We import from spreadsheets, old systems and exports, and clean the data on the way in.' },
      { q: 'Who hosts it?', a: 'Your accounts, your infrastructure. We set it up and hand over full access.' },
      { q: 'Can it grow later?', a: 'Yes. Systems are built in modules, so new features and integrations do not mean a rebuild.' },
    ],
  },
  {
    slug: 'design',
    index: 'V',
    name: 'Design',
    short: 'Brand identity, UI/UX and creative — the look that makes your product and marketing feel like one thing.',
    outcome: 'A recognisable brand and interfaces people understand without a manual.',
    problem:
      'Without a clear visual system, every page, ad and screen looks slightly different. Customers do not remember you, and the team re-invents the look every time.',
    depth: [
      'We design brands and interfaces together, so the logo, the website, the app and the ads speak one language — like this site, from the painted hero to the favicon.',
      'UI/UX work starts from what users need to do, then makes it feel effortless: clear hierarchy, readable type, honest states for loading, errors and empty screens.',
      'We use AI image and video generation to produce creative fast — illustrations, campaign visuals, social assets — always art-directed, never generic stock.',
    ],
    deliver: [
      'Brand identity: logo, colours, type and a usable style guide',
      'UI/UX design for websites, apps and internal tools',
      'Design systems and component libraries your developers can use',
      'Creative for campaigns and social, including AI-generated art',
    ],
    process: [
      'Collect references and define what the brand should feel like',
      'Explore directions, pick one, refine it in real layouts',
      'Build the system: tokens, components, rules',
      'Produce assets and hand over files your team can reuse',
    ],
    outcomes: [
      'A brand people recognise at a glance',
      'Consistent screens and marketing materials',
      'Faster production of new pages and creatives',
    ],
    whoFor: [
      'New companies that need an identity from scratch',
      'Products with a dated or inconsistent look',
      'Teams that need steady, on-brand creative output',
    ],
    faqs: [
      { q: 'Can you design only, without building?', a: 'Yes. We deliver files and a design system your own developers can implement — though building it ourselves keeps the details intact.' },
      { q: 'Do you use AI for design?', a: 'For exploration and creative production, yes — like the paintings on this site. Every result is art-directed and edited by people.' },
      { q: 'What do we get at the end?', a: 'Source files, exports, a style guide and, for UI work, a component library ready for development.' },
    ],
  },
]

export type Product = {
  slug: string
  name: string
  domain: string
  url: string
  tagline: string
  differentiator?: string
  features: { title: string; body: string }[]
}

export const PRODUCTS: Product[] = [
  {
    slug: 'jobcommand',
    name: 'JobCommand',
    domain: 'job-command.com',
    url: 'https://job-command.com',
    tagline: 'AI resume, cover letters, and a job pipeline in one place.',
    features: [
      {
        title: 'Tailored resumes',
        body: 'Paste a job description and get a resume aligned to it — built from what you actually did.',
      },
      {
        title: 'Cover letters',
        body: 'Generate a focused cover letter per application, editable before you send.',
      },
      {
        title: 'Visual pipeline',
        body: 'Track every application through Saved, Applied, Interview, and Offer.',
      },
      {
        title: 'Interview prep',
        body: 'Prepare with questions and notes tied to each role you are chasing.',
      },
    ],
  },
  {
    slug: 'wellfitcv',
    name: 'WellFitCV',
    domain: 'wellfitcv.com',
    url: 'https://wellfitcv.com',
    tagline: 'ATS-friendly resume tailoring from your real experience.',
    differentiator: 'Never fabricates experience.',
    features: [
      {
        title: 'ATS-parseable output',
        body: 'Resumes structured to pass applicant tracking systems cleanly.',
      },
      {
        title: 'Job-matched tailoring',
        body: 'Paste your resume and a job description — get a version aligned to the role.',
      },
      {
        title: 'Grounded in truth',
        body: 'Tailors only from experience you already have. It never invents roles or skills.',
      },
      {
        title: 'Fast iterations',
        body: 'Adjust and regenerate until the fit is right, without starting over.',
      },
    ],
  },
]

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug)
}

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug)
}
