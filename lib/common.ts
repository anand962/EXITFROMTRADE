import type { Answers, BuyerType, Driver, Question, TradeSlug } from "./types";

/**
 * Drivers every trade shares. Each trade still words its questions differently
 * (license names, roles), so owners never see a generic question set.
 */
export const commonDrivers: Driver[] = [
  {
    slug: "owner-dependence",
    name: "Owner dependence",
    summary: "How much of the business runs through you: selling, estimating, scheduling, key relationships.",
    whyBuyersCare:
      "A buyer is paying for future profit. If that profit walks out the door when you do, the buyer is buying a job, not a business. Owner-heavy companies get lower multiples, longer transition requirements and more of the price pushed into earnouts.",
    goodLooksLike: [
      "A manager or lead who runs daily operations without calling you",
      "Sales and estimating handled by staff, with you reviewing rather than doing",
      "Customers who know the company name, not just your name",
      "You can take two weeks off and revenue does not dip",
    ],
    howToImprove: [
      "Pick the one task only you do today and train someone to do it within 90 days",
      "Move key customer and supplier relationships to a named staff member",
      "Take a planned week away and write down every call that came to you",
    ],
    impact: "Estimate: from about -20% (owner does everything) to +5% (owner fully removable) on the multiple.",
    buyerNotes:
      "PE platforms and strategic acquirers will pay up for a business with a second layer of management. Individual SBA buyers expect to step into your role, so they mind less, but lenders still want to see a credible transition plan.",
  },
  {
    slug: "license-transfer",
    name: "License and qualifier risk",
    summary: "Who holds the contractor license the business operates under, and whether it survives a sale.",
    whyBuyersCare:
      "In most states the license that lets the company pull permits is tied to a qualifying individual. If that person is you and you leave, the business may not be able to operate legally until someone else qualifies. Buyers price that risk in or require you to stay on.",
    goodLooksLike: [
      "At least one employee besides you holds or qualifies for the license",
      "The license is held at the entity level with a replaceable qualifier",
      "You are willing to stay on as qualifier for a defined transition period",
    ],
    howToImprove: [
      "Sponsor a senior employee to sit for the license exam this year",
      "Check with your state board how a change of qualifier works and how long it takes",
      "Put a qualifier agreement in writing before you go to market",
    ],
    impact: "Estimate: from about -12% (owner is the only possible qualifier) to +3% (two or more qualified staff).",
    buyerNotes:
      "Strategic buyers already in your state may have their own qualifiers and worry less. Out-of-state PE platforms and first-time individual buyers worry most.",
  },
  {
    slug: "customer-concentration",
    name: "Customer concentration",
    summary: "How much of your revenue depends on your largest customers or referral sources.",
    whyBuyersCare:
      "If one builder, property manager, insurance program or home warranty company is a big slice of revenue, losing them after the sale would crater the numbers. Buyers discount for that or demand contracts and earnouts.",
    goodLooksLike: [
      "No single customer above 10% of revenue",
      "Large accounts on written agreements that are assignable to a buyer",
      "A broad base of homeowners or many small commercial accounts",
    ],
    howToImprove: [
      "Get large accounts onto written service agreements",
      "Grow other channels so the top account shrinks as a share of revenue",
      "Document the relationship history and who the contacts are",
    ],
    impact: "Estimate: from about -15% (one customer over 30%) to +2% (no customer over 10%).",
    buyerNotes:
      "Every buyer type cares. Lenders behind SBA deals are especially strict on concentration above 20%.",
  },
  {
    slug: "financial-records",
    name: "Quality of your books",
    summary: "Whether your financials are clean, consistent and match your tax returns.",
    whyBuyersCare:
      "Buyers and lenders price what they can verify. Messy books mean a longer due diligence, more re-trading of the price late in the deal, and sometimes no deal at all. Clean books also make your add-backs believable.",
    goodLooksLike: [
      "Accrual-basis monthly P&L and balance sheet, closed within 30 days",
      "Three years of tax returns that reconcile to the P&L",
      "Job costing so you can show gross margin by job type",
      "Personal expenses kept out of the business, or clearly documented",
    ],
    howToImprove: [
      "Move to accrual accounting with a bookkeeper or outsourced controller",
      "Have a CPA prepare reviewed (not just compiled) statements for the next year",
      "Stop running personal expenses through the company 2 to 3 years before a sale",
    ],
    impact: "Estimate: from about -12% (cash basis, does not match returns) to +4% (reviewed accrual statements with job costing).",
    buyerNotes:
      "PE buyers will commission a Quality of Earnings report regardless; good books make it faster and protect your price. Individual buyers rely on lenders, who need the tax returns to support the numbers.",
  },
  {
    slug: "team-depth",
    name: "Team depth and tenure",
    summary: "Whether you have a stable, experienced crew and a second layer of leadership.",
    whyBuyersCare:
      "Skilled labor is the bottleneck in every trade. A buyer is partly buying your team. Long tenure, a field lead or service manager, and low turnover all reduce risk and make growth possible after the sale.",
    goodLooksLike: [
      "A field or service manager who is not the owner",
      "Most technicians or crew with 3+ years at the company",
      "Pay and benefits roughly at market, so people stay after you leave",
    ],
    howToImprove: [
      "Name a field or service manager and give them real authority",
      "Consider a stay bonus for key staff tied to the sale",
      "Write down roles and pay bands so a buyer sees a structure, not a family",
    ],
    impact: "Estimate: from about -10% (thin, high-turnover team) to +6% (management layer and long tenure).",
    buyerNotes:
      "Roll-ups often keep the team and remove the owner, so a strong second layer is worth the most to them.",
  },
  {
    slug: "documented-processes",
    name: "Documented systems and software",
    summary: "Whether the way the company works lives in software and checklists or only in people's heads.",
    whyBuyersCare:
      "Documented pricing, dispatch, job checklists and a field service platform let a buyer run and scale the business. Undocumented businesses feel risky and take longer to integrate.",
    goodLooksLike: [
      "Field service or CRM software used for scheduling, quoting and invoicing",
      "Written price book and job checklists",
      "Customer list with history that transfers with the business",
    ],
    howToImprove: [
      "Get every job and customer into one system and keep it current",
      "Write a one-page checklist for your five most common job types",
      "Record how you price work so someone else can do it",
    ],
    impact: "Estimate: from about -6% (all in the owner's head) to +4% (fully systemized).",
    buyerNotes: "Platforms integrating many acquisitions value this highly. It also shortens due diligence for everyone.",
  },
  {
    slug: "growth-trend",
    name: "Revenue trend and track record",
    summary: "Whether revenue has grown, held or fallen over the last three years, and how long you have been operating.",
    whyBuyersCare:
      "Buyers pay for where the business is going, not just where it is. Steady growth earns a higher multiple. A decline needs a clear, one-off explanation or it will drag value down.",
    goodLooksLike: [
      "Revenue up year over year for three years",
      "Growth that came from repeatable channels, not one big job",
      "A long track record in the same market",
    ],
    howToImprove: [
      "Avoid letting the business coast in the last two years before a sale",
      "If a year dipped, document why and show it has recovered",
    ],
    impact: "Estimate: from about -12% (falling revenue) to +8% (strong steady growth).",
    buyerNotes: "PE buyers model growth explicitly. Individual buyers care most that the business is not shrinking.",
  },
];

const licenseName: Record<TradeSlug, string> = {
  hvac: "HVAC or mechanical contractor license",
  plumbing: "master plumber or plumbing contractor license",
  roofing: "roofing or contractor license (where your state requires one)",
};

const salesRole: Record<TradeSlug, string> = {
  hvac: "replacement sales and estimates",
  plumbing: "larger estimates such as repipes and sewer jobs",
  roofing: "roof inspections and estimates",
};

/** Tier B questions every trade asks, worded for that trade. */
export function commonQuestions(trade: TradeSlug): Question[] {
  return [
    {
      id: "owner_role",
      tier: "B",
      driver: "owner-dependence",
      text: `Who handles ${salesRole[trade]} today?`,
      why: "Buyers pay less when sales run through the owner.",
      fix: "Train a salesperson or manager to run estimates without you",
      options: [
        { value: "owner_all", label: "Almost always me", adj: -0.12, readiness: { ownerDependence: 0.1 } },
        { value: "owner_most", label: "Mostly me, staff help", adj: -0.06, readiness: { ownerDependence: 0.4 } },
        { value: "staff_most", label: "Mostly staff, I review", adj: 0, readiness: { ownerDependence: 0.75 } },
        { value: "staff_all", label: "Staff do it without me", adj: 0.03, readiness: { ownerDependence: 1 } },
      ],
    },
    {
      id: "time_away",
      tier: "B",
      driver: "owner-dependence",
      text: "If you took four weeks off with no phone, what would happen?",
      why: "This is the simplest test of whether the business survives without you.",
      fix: "Take planned time away and fix whatever breaks",
      options: [
        { value: "stop", label: "Things would stop or fall apart", adj: -0.08, readiness: { ownerDependence: 0 }, redFlag: "The business may not run without you. Most buyers will require a long transition or an earnout." },
        { value: "struggle", label: "We would get by, but it would hurt", adj: -0.03, readiness: { ownerDependence: 0.4 } },
        { value: "fine", label: "It would run fine", adj: 0.02, readiness: { ownerDependence: 1 } },
      ],
    },
    {
      id: "license_holder",
      tier: "B",
      driver: "license-transfer",
      text: `Who holds the ${licenseName[trade]} the company works under?`,
      why: "If the license leaves with you, the buyer may not be able to pull permits.",
      fix: "Get a second person licensed or qualified before you sell",
      options: [
        { value: "owner_only", label: "Only me", adj: -0.06, readiness: { ownerDependence: 0.2 } },
        { value: "owner_plus_one", label: "Me and one other person", adj: 0, readiness: { ownerDependence: 0.7 } },
        { value: "several", label: "Two or more people besides me", adj: 0.03, readiness: { ownerDependence: 1 } },
        { value: "not_required", label: "Not required in my state", adj: 0, readiness: { ownerDependence: 0.8 } },
      ],
    },
    {
      id: "manager",
      tier: "B",
      driver: "team-depth",
      text: "Do you have a general manager, operations manager or service manager who is not you?",
      why: "A second layer of management is one of the biggest value drivers for larger buyers.",
      fix: "Name and develop a manager who runs daily operations",
      options: [
        { value: "none", label: "No", adj: -0.05, readiness: { team: 0.1, ownerDependence: 0.2 } },
        { value: "lead", label: "A lead or foreman, but no real manager", adj: 0, readiness: { team: 0.5, ownerDependence: 0.5 } },
        { value: "manager", label: "Yes, a manager who runs day to day", adj: 0.06, readiness: { team: 1, ownerDependence: 0.9 } },
      ],
    },
    {
      id: "tenure",
      tier: "B",
      driver: "team-depth",
      text: "How long have most of your field staff been with you?",
      why: "Stable crews reduce the risk a buyer takes on.",
      fix: "Reduce turnover with pay review and a stay bonus for key people",
      options: [
        { value: "lt1", label: "Less than a year", adj: -0.05, readiness: { team: 0.1 } },
        { value: "1to3", label: "1 to 3 years", adj: 0, readiness: { team: 0.5 } },
        { value: "3plus", label: "More than 3 years", adj: 0.03, readiness: { team: 1 } },
      ],
    },
    {
      id: "concentration",
      tier: "B",
      driver: "customer-concentration",
      text:
        trade === "roofing"
          ? "What share of revenue comes from your single largest customer or lead source (a builder, property manager, insurer program or lead vendor)?"
          : "What share of revenue comes from your single largest customer (a builder, property manager, warranty company or commercial account)?",
      why: "Heavy reliance on one customer is one of the most common reasons deals fall through.",
      fix: "Reduce reliance on your largest customer or get them under contract",
      options: [
        { value: "lt10", label: "Under 10%", adj: 0.02, readiness: { concentration: 1 } },
        { value: "10to20", label: "10% to 20%", adj: 0, readiness: { concentration: 0.7 } },
        { value: "20to30", label: "20% to 30%", adj: -0.06, readiness: { concentration: 0.35 } },
        { value: "gt30", label: "Over 30%", adj: -0.15, readiness: { concentration: 0 }, redFlag: "One customer is over 30% of revenue. Expect buyers and lenders to push back hard or structure part of the price as an earnout." },
      ],
    },
    {
      id: "books",
      tier: "B",
      driver: "financial-records",
      text: "Which best describes your bookkeeping?",
      why: "Buyers only pay for profit they can verify.",
      fix: "Move to accrual books that reconcile to your tax returns",
      options: [
        { value: "shoebox", label: "Basic, mostly for taxes, cash basis", adj: -0.1, readiness: { financials: 0.1 }, redFlag: "Books kept only for taxes make it hard for a buyer or lender to verify profit. Expect a lower offer or a longer process." },
        { value: "bookkeeper", label: "Bookkeeper, monthly P&L, cash basis", adj: -0.03, readiness: { financials: 0.5 } },
        { value: "accrual", label: "Accrual basis with monthly statements", adj: 0.02, readiness: { financials: 0.85 } },
        { value: "reviewed", label: "Accrual, job costing, CPA-reviewed statements", adj: 0.04, readiness: { financials: 1 } },
      ],
    },
    {
      id: "systems",
      tier: "B",
      driver: "documented-processes",
      text: "How do you run scheduling, quoting and invoicing?",
      why: "Documented systems make the business easier to hand over.",
      fix: "Run every job through one field service system and write down your pricing",
      options: [
        { value: "paper", label: "Paper, whiteboard or in my head", adj: -0.05, readiness: { processes: 0.1 } },
        { value: "mixed", label: "Spreadsheets and a few apps", adj: -0.01, readiness: { processes: 0.5 } },
        { value: "fsm", label: "Field service software for most of it", adj: 0.02, readiness: { processes: 0.85 } },
        { value: "fsm_docs", label: "Software plus written price book and checklists", adj: 0.04, readiness: { processes: 1 } },
      ],
    },
  ];
}

/** Tier C follow-ups every trade can trigger. */
export function commonFollowUps(trade: TradeSlug): Question[] {
  return [
    {
      id: "fu_concentration_contract",
      tier: "C",
      driver: "customer-concentration",
      trigger: "Largest customer is 20% of revenue or more",
      when: (a) => a.concentration === "20to30" || a.concentration === "gt30",
      text: "Is your largest customer under a written agreement that a new owner could take over?",
      why: "A transferable contract makes a big customer much less risky to a buyer.",
      fix: "Put your largest customer on a written, assignable agreement",
      options: [
        { value: "none", label: "No written agreement", adj: -0.04 },
        { value: "not_assignable", label: "Yes, but I am not sure it transfers", adj: -0.01 },
        { value: "assignable", label: "Yes, and it can be assigned to a buyer", adj: 0.03 },
      ],
    },
    {
      id: "fu_license_successor",
      tier: "C",
      driver: "license-transfer",
      trigger: "Owner is the only license holder",
      when: (a) => a.license_holder === "owner_only",
      text: "Could someone on your team qualify for the license within the next 12 months?",
      why: "Buyers need to know the company can keep pulling permits after you leave.",
      fix: "Sponsor a team member to sit for the license exam",
      options: [
        { value: "no", label: "No one is close", adj: -0.06, redFlag: "You are the only person who can hold the license and no one is close to qualifying. This is a serious obstacle for most buyers." },
        { value: "maybe", label: "Possibly, with support", adj: -0.02 },
        { value: "yes", label: "Yes, someone is ready or already studying", adj: 0.01 },
      ],
    },
    {
      id: "fu_margin_check",
      tier: "C",
      driver: "financial-records",
      trigger: "Profit margin falls outside the normal range for the trade",
      when: (_a, ctx) => ctx.sdeMargin !== null && (ctx.sdeMargin < 0.05 || ctx.sdeMargin > (trade === "roofing" ? 0.3 : 0.35)),
      text: "Your profit margin looks unusual for the trade. Which is closest to the truth?",
      why: "We check unusual numbers so the estimate is not built on a typo or a one-off year.",
      fix: "Have a CPA normalize last year's profit before talking to buyers",
      options: [
        { value: "accurate", label: "The figures are accurate and typical for us", adj: 0 },
        { value: "one_off", label: "Last year included a one-off gain or cost", adj: -0.02 },
        { value: "unsure", label: "I am not sure the figures are right", adj: -0.04 },
      ],
    },
    {
      id: "fu_decline_reason",
      tier: "C",
      driver: "growth-trend",
      trigger: "Revenue fell more than 10% over three years",
      when: (_a, ctx) => ctx.revenueTrend !== null && ctx.revenueTrend < -0.1,
      text: "Revenue dropped over the last few years. What best explains it?",
      why: "A buyer will ask. A one-off reason is far less damaging than a steady decline.",
      fix: "Document the cause of the revenue dip and show the recovery",
      options: [
        { value: "one_off", label: "A one-off event (illness, lost large job, storm year ending)", adj: 0.03 },
        { value: "chose", label: "I deliberately scaled back", adj: 0 },
        { value: "market", label: "Market or competition, and it is continuing", adj: -0.05 },
      ],
    },
    {
      id: "fu_tax_returns",
      tier: "C",
      driver: "financial-records",
      trigger: "Books are basic or cash basis",
      when: (a) => a.books === "shoebox" || a.books === "bookkeeper",
      text: "Do your last three years of tax returns show roughly the same profit as your own figures?",
      why: "SBA lenders underwrite to your tax returns, not your internal reports.",
      fix: "Reconcile your P&L to your tax returns for the last three years",
      options: [
        { value: "match", label: "Yes, they match", adj: 0.02 },
        { value: "lower", label: "Returns show less profit than reality", adj: -0.05, redFlag: "If tax returns show less profit than you claim, most lenders will only finance the lower figure." },
        { value: "unsure", label: "Not sure", adj: -0.02 },
      ],
    },
  ];
}

/** Buyer types common to all three trades; each trade adds its own notes. */
export function commonBuyers(trade: TradeSlug, peNote: string, strategicNote: string): BuyerType[] {
  return [
    {
      name: "Private equity platforms and roll-ups",
      typicalSize: "Usually $1M+ of EBITDA for a platform, smaller as an add-on to an existing platform",
      wants: `A management team that stays, clean books, recurring revenue and room to grow. ${peNote}`,
      pays: "Highest headline multiples for the right business, often with some equity rollover",
      watchOut: "Rollover equity and earnouts mean part of your price depends on the future. Quality of Earnings reviews are thorough.",
    },
    {
      name: "Strategic acquirers",
      typicalSize: "Any size that fits their territory",
      wants: `Customers, technicians and territory they can absorb. ${strategicNote}`,
      pays: "Solid multiples, sometimes higher for a strategic fit; fewer surprises in structure",
      watchOut: "They may not keep your brand, office or every employee.",
    },
    {
      name: "Individual buyers with SBA financing",
      typicalSize: `Typically ${trade === "roofing" ? "$300K to $2M" : "$300K to $2.5M"} of SDE`,
      wants: "A profitable business they can run themselves, with a lender-friendly track record",
      pays: "SDE-based prices; SBA 7(a) loans can fund much of the deal up to $5M",
      watchOut: "Financing depends on tax returns. Expect a seller note and a transition period.",
    },
    {
      name: "Employees or management",
      typicalSize: "Any size, but financing is the constraint",
      wants: "A fair price and time to pay it, often over several years",
      pays: "Usually below market, funded by seller financing, SBA loans or an ESOP",
      watchOut: "You carry more risk because you are often the lender.",
    },
    {
      name: "Family members",
      typicalSize: "Any size",
      wants: "Continuity, a manageable payment plan and clear roles",
      pays: "Often below market; gifting and estate planning matter more than price",
      watchOut: "Mixing family and money needs written agreements and tax advice.",
    },
  ];
}

export function isAnswered(a: Answers, id: string): boolean {
  return a[id] !== undefined && a[id] !== "";
}
