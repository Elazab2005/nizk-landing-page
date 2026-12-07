/* ============================================================================
   Nizk — all page text lives in this one file.
   ----------------------------------------------------------------------------
   Edit the values below. Do not rename the keys: index.html uses them.
   A "\n" inside a string becomes a line break on the page.
   {year} is replaced with the current year.
   ========================================================================== */

const CONTENT = {
  meta: {
    title: "Nizk — equity research, without the noise",
    description:
      "Nizk brings company fundamentals, price data and analyst-grade write-ups into one clear workspace for investors who read the numbers themselves."
  },

  brand: {
    name: "Nizk",
    tagline: "Equity research, without the noise",
    /* Leave empty for the drawn letter mark, or point to a logo file: "logo.svg" */
    logo: ""
  },

  nav: {
    links: [
      { label: "Platform" },
      { label: "How it works" },
      { label: "Method" },
      { label: "FAQ" }
    ],
    cta: "Get early access",
    menuLabel: "Open menu",
    closeMenuLabel: "Close menu"
  },

  hero: {
    eyebrow: "Market research platform",
    title: "Understand the market\nbefore you act.",
    sub: "Nizk puts company fundamentals, price history and analyst-grade write-ups in one workspace. Follow the names you care about, and read the reasoning behind every call.",
    primary: "Get early access",
    secondary: "See how it works",
    chips: ["Company fundamentals", "Full write-ups", "Watchlists and alerts"],
    card: {
      badge: "Sample",
      ticker: "ACME",
      name: "Acme Robotics Inc.",
      price: "$184.20",
      change: "+2.4%",
      chartLabel: "12 months",
      rows: [
        { label: "Rating", value: "Overweight" },
        { label: "Fair value", value: "$210.00" },
        { label: "Next earnings", value: "12 Feb" }
      ],
      note: "Illustrative sample data, not a real quote."
    },
    toast: "New note published"
  },

  coverage: {
    label: "Coverage at launch",
    items: ["US equities", "UK equities", "EU equities", "ETFs", "Indices", "Earnings calendar"]
  },

  features: {
    eyebrow: "Platform",
    title: "Everything you need to form a view",
    sub: "Four tools that replace the spreadsheet, the open tabs and the half-finished notes.",
    items: [
      {
        title: "Deep-dive write-ups",
        text: "The full thesis on a company: what drives the numbers, what breaks the story, and the level that would change the call."
      },
      {
        title: "Fundamentals that line up",
        text: "Ten years of statements, ratios and estimates in one table. Same layout for every company, so comparisons hold up."
      },
      {
        title: "Screens and watchlists",
        text: "Filter by valuation, growth or margin, then keep the names you follow in one list with the notes you wrote on them."
      },
      {
        title: "Earnings, tracked",
        text: "A calendar of what reports next, then the three numbers that moved the stock the morning after."
      }
    ]
  },

  how: {
    eyebrow: "How it works",
    title: "Three steps, no onboarding call",
    sub: "From an empty account to a research workflow in about ten minutes.",
    steps: [
      {
        title: "Create your account",
        text: "A name and an email. Nothing else, and no card to start reading."
      },
      {
        title: "Choose your coverage",
        text: "Follow the sectors and tickers you actually care about, and build a watchlist from the screen results."
      },
      {
        title: "Read, then decide",
        text: "Each note shows the model, the risks and the disclosure. You keep the judgement."
      }
    ]
  },

  method: {
    eyebrow: "Method",
    title: "Research you can check",
    sub: "Every note shows its work, so you can disagree with the reasoning instead of trusting a badge.",
    items: [
      {
        title: "Sources on the page",
        text: "Each figure traces back to the filing, the transcript or the data provider behind it. Open the source from the note."
      },
      {
        title: "No paid coverage",
        text: "A company cannot buy a rating or a place on the coverage list. Nothing published here is sponsored."
      },
      {
        title: "Calls stay on record",
        text: "Ratings are not quietly rewritten. When a view changes, the old one stays visible next to the reason for the change."
      }
    ]
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions worth asking",
    sub: "If something is missing, the signup form below reaches a person.",
    items: [
      {
        q: "What does it cost?",
        a: "Pricing is not final. Early access accounts start on the free tier, and we tell you before anything is ever charged."
      },
      {
        q: "Which markets do you cover?",
        a: "US, UK and EU listed equities at launch, with ETFs next. Tell us what you follow when you sign up and it moves up the list."
      },
      {
        q: "Where does the data come from?",
        a: "Licensed market data and company filings. Prices are delayed unless you connect your own broker feed."
      },
      {
        q: "Is this investment advice?",
        a: "No. Nizk publishes research and analysis. Nothing here is a personal recommendation, and the decision stays yours."
      },
      {
        q: "Can I delete my account?",
        a: "Yes, from settings at any time. Deleting the account removes your watchlists, notes and history."
      }
    ]
  },

  signup: {
    eyebrow: "Early access",
    title: "Get your invite",
    sub: "We open accounts in small batches so the research stays readable. Leave your name and email, and we send an invite with the first note.",
    note: "No card needed. One email when your invite is ready.",
    nameLabel: "Full name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    submit: "Request access",
    privacy: "We use your email for your invite and nothing else.",
    errors: {
      name: "Please write your name (at least 2 letters).",
      email: "Please write a valid email address."
    },
    successTitle: "You're on the list",
    successBody:
      "Thanks {name}, we saved {contact}. Your invite is in the queue and we email you as soon as a spot opens.",
    reset: "Send another request"
  },

  footer: {
    tagline: "Equity research, without the noise.",
    cols: [
      {
        title: "Product",
        links: [
          { label: "Platform" },
          { label: "How it works" },
          { label: "Method" },
          { label: "FAQ" }
        ]
      },
      {
        title: "Company",
        links: [
          { label: "About" },
          { label: "Contact" },
          { label: "Careers" }
        ]
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy" },
          { label: "Terms" },
          { label: "Disclosures" }
        ]
      }
    ],
    copyright: "© {year} Nizk. All rights reserved.",
    disclaimer:
      "Nizk publishes research and analysis, not investment advice. Markets carry risk, including the loss of capital."
  }
};
