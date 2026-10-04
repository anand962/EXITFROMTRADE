import type { TradeSlug } from "./types";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Guide {
  slug: string;
  category: "exit" | "retirement";
  title: string;
  question: string;
  summary: string;
  minutes: number;
  sections: GuideSection[];
  tradeCallouts: Record<TradeSlug, string>;
  relatedTools: { href: string; label: string }[];
}

/*
 * Shared core plus trade-specific callouts (the approach suggested in the plan).
 * General education only: every guide page carries the not-advice disclaimer.
 */
export const GUIDES: Guide[] = [
  {
    slug: "how-a-business-sale-works",
    category: "exit",
    title: "How selling a trades business works, step by step",
    question: "What actually happens when I sell my business?",
    summary: "The full process from first thinking about it to handing over the keys, and how long each stage takes.",
    minutes: 8,
    sections: [
      {
        heading: "The short version",
        paragraphs: [
          "Most sales of a $1M to $15M trades business take 6 to 12 months from the day you go to market to the day you close, and the best results come after 1 to 3 years of preparation before that. The process is the same whether you sell to a private equity platform, a competitor or an individual buyer. What changes is how much paperwork the buyer wants and how the price is paid.",
        ],
      },
      {
        heading: "The stages",
        paragraphs: ["Here is the order things usually happen in."],
        bullets: [
          "Preparation (1 to 3 years before): clean up the books, reduce owner dependence, document how the business runs.",
          "Valuation and advisors (1 to 3 months): get a realistic value range, choose a broker or M&A advisor, a CPA and a deal attorney.",
          "Marketing (2 to 4 months): your advisor prepares a confidential summary and approaches buyers under nondisclosure agreements.",
          "Offers and LOI (2 to 6 weeks): interested buyers send indications of interest, then you sign a Letter of Intent (LOI) with one buyer, usually with an exclusivity period.",
          "Due diligence (60 to 120 days): the buyer checks financials, licenses, contracts, employees, insurance and equipment. Larger buyers commission a Quality of Earnings (QoE) report.",
          "Purchase agreement and closing: attorneys negotiate the final terms, then funds move and ownership transfers.",
          "Transition (3 to 12 months or more): you help introduce the buyer to staff, customers and suppliers.",
        ],
      },
      {
        heading: "Where deals go wrong",
        paragraphs: [
          "Most failed or re-priced deals break during due diligence, when the buyer finds something that does not match what they were told. The usual causes are profit that cannot be verified, a big customer with no contract, a license that leaves with the owner, or a revenue dip in the months the deal is in progress. Each of these can be fixed or disclosed early, which is why preparation pays.",
        ],
      },
      {
        heading: "Keep running the business",
        paragraphs: [
          "Owners often take their eye off the business during a sale. Buyers watch monthly results right up to closing, and a soft quarter can lower the price. Keep selling, keep hiring and keep the books current.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "HVAC buyers will ask for maintenance agreement counts and renewal history early. Have a clean member list ready before you go to market.",
      plumbing: "Plumbing buyers will check who holds the master license and whether licensed staff are staying. Sort that out before signing an LOI.",
      roofing: "Roofing buyers will separate storm revenue from retail revenue. Having your books already split that way speeds up diligence.",
    },
    relatedTools: [
      { href: "/tools/exit-readiness", label: "Exit readiness score" },
      { href: "/tools/add-back-finder", label: "Add-back finder" },
    ],
  },
  {
    slug: "getting-ready-to-sell",
    category: "exit",
    title: "Getting your business ready to sell in 2 to 3 years",
    question: "What should I do now if I want to sell in a few years?",
    summary: "The changes that raise your price the most, in the order to tackle them.",
    minutes: 7,
    sections: [
      {
        heading: "Why the next few years matter most",
        paragraphs: [
          "Buyers mostly look at your last two to three years of results. That means the work you do now shows up directly in your price. Owners who prepare typically sell faster, with fewer surprises in due diligence and less of the price tied to earnouts.",
        ],
      },
      {
        heading: "The order to work in",
        paragraphs: ["Start with what takes longest to show up in the numbers."],
        bullets: [
          "Clean books first: move to accrual accounting and stop running personal costs through the business so profit is visible.",
          "Reduce owner dependence: hand off sales, estimating and key relationships to staff.",
          "Fix licensing: make sure someone besides you holds or can hold the license.",
          "Build recurring revenue: maintenance plans, memberships or service contracts.",
          "Reduce concentration: no single customer or lead source above 10% to 20%.",
          "Document systems: field service software, a price book and checklists.",
        ],
      },
      {
        heading: "What not to do",
        paragraphs: [
          "Do not cut marketing or let staff leave without replacing them to boost short-term profit. Buyers see through it, and a shrinking business sells for less. Do not sign long new leases or big contracts without thinking about how a buyer would view them.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "For HVAC, maintenance agreements are usually the fastest way to lift value. Offer the plan on every call and switch to monthly billing.",
      plumbing: "For plumbing, getting a second master plumber in place and growing drain and sewer work are the biggest levers.",
      roofing: "For roofing, building retail and repair revenue so that storm years matter less is the biggest lever.",
    },
    relatedTools: [
      { href: "/tools/exit-readiness", label: "Exit readiness score" },
      { href: "/tools/owner-dependence", label: "Owner dependence test" },
    ],
  },
  {
    slug: "sde-vs-ebitda",
    category: "exit",
    title: "SDE vs EBITDA: which profit number buyers use",
    question: "Why does the buyer's profit number not match mine?",
    summary: "How buyers turn your profit into the number they multiply, and why it changes as you grow.",
    minutes: 6,
    sections: [
      {
        heading: "Seller's Discretionary Earnings (SDE)",
        paragraphs: [
          "SDE is the total financial benefit one owner-operator gets from the business. Start with pre-tax net profit, then add back your salary and benefits, interest, depreciation and amortization, and any one-off or personal expenses. SDE is used for smaller businesses, roughly under $5M in revenue, where the buyer will usually step into the owner's role.",
        ],
      },
      {
        heading: "Adjusted EBITDA",
        paragraphs: [
          "EBITDA is earnings before interest, taxes, depreciation and amortization. Adjusted EBITDA adds back one-off costs, but unlike SDE it includes a market-rate salary for someone to do your job. Larger buyers, especially private equity, use it because they will hire a manager rather than run the business themselves.",
          "Because adjusted EBITDA subtracts a manager's salary, it is smaller than SDE. The multiples applied to it are higher, so the final value is not necessarily lower.",
        ],
      },
      {
        heading: "Add-backs: the part that is negotiated",
        paragraphs: [
          "Add-backs raise the profit a buyer pays for, so they are scrutinized. Strong add-backs are documented and clearly not needed to run the business. Weak add-backs look like normal costs relabeled as one-off.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "Common HVAC add-backs include owner vehicles, family payroll and one-off costs like a large equipment repair.",
      plumbing: "Common plumbing add-backs include owner trucks, family payroll and one-off costs like a large job write-off.",
      roofing: "In roofing, a one-off storm year is often treated as the opposite of an add-back: buyers may normalize revenue down.",
    },
    relatedTools: [{ href: "/tools/add-back-finder", label: "Add-back finder" }],
  },
  {
    slug: "asset-vs-stock-sale",
    category: "exit",
    title: "Asset sale vs stock sale",
    question: "What is the difference between an asset sale and a stock sale, and why does it matter for my taxes?",
    summary: "Most small trades businesses sell as asset sales. Here is what that means for you.",
    minutes: 6,
    sections: [
      {
        heading: "Asset sale",
        paragraphs: [
          "In an asset sale, the buyer buys the business's assets (trucks, equipment, inventory, customer list, phone number, brand and goodwill) and usually not its debts or past liabilities. Most smaller trades deals are structured this way because buyers prefer it: they avoid inheriting unknown problems and get tax deductions from writing up the assets.",
          "For you, the purchase price is split across asset classes. Goodwill is usually taxed as a long-term capital gain. Equipment and vehicles you have already depreciated can trigger depreciation recapture, which is taxed at ordinary income rates. The split is agreed with the buyer and reported to the IRS.",
        ],
      },
      {
        heading: "Stock sale",
        paragraphs: [
          "In a stock (or membership interest) sale, the buyer buys your ownership of the company itself, including its history and liabilities. Sellers often prefer this because more of the price is usually taxed as capital gain. Buyers often push back or ask for a lower price, stronger indemnities or escrow to cover the risk.",
        ],
      },
      {
        heading: "Your entity type matters",
        paragraphs: [
          "If your business is a C corporation, an asset sale can mean tax at the corporate level and again when you take the money out. S corporations and LLCs generally pass the gain through to you once. This is one of the most important questions to take to a CPA before you sign an LOI.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "HVAC companies with large fleets and equipment can see meaningful depreciation recapture in an asset sale. Get the allocation modeled early.",
      plumbing: "Plumbing companies with expensive drain and excavation equipment should model depreciation recapture early.",
      roofing: "Roofing buyers often want an asset sale to avoid inheriting old workmanship warranty claims.",
    },
    relatedTools: [{ href: "/tools/after-tax-proceeds", label: "After-tax proceeds estimator" }],
  },
  {
    slug: "seller-financing-and-earnouts",
    category: "exit",
    title: "Seller financing and earnouts",
    question: "Why would I not get all the money at closing?",
    summary: "How deferred payments work, when they make sense and how to protect yourself.",
    minutes: 6,
    sections: [
      {
        heading: "Seller financing",
        paragraphs: [
          "A seller note means you lend part of the purchase price to the buyer and they pay you back over time with interest, often over 3 to 7 years. It is common in deals with individual buyers using SBA loans, where lenders often want the seller to keep some money in the deal. A seller note shows you believe the business will keep performing.",
          "The risk is that if the business struggles, you may not get paid. Protect yourself with a personal guarantee, a security interest in the business assets and clear default terms. In SBA deals, your note may be required to be on standby (no payments) for a period.",
        ],
      },
      {
        heading: "Earnouts",
        paragraphs: [
          "An earnout is part of the price paid later only if the business hits agreed targets, such as revenue or gross profit, usually over 1 to 3 years. Earnouts bridge a gap when you think the business is worth more than the buyer does, often because of recent growth or uncertainty.",
          "Earnouts work best when the target is simple, measurable and something you can still influence. They work worst when the buyer controls the things that drive the number.",
        ],
      },
      {
        heading: "Rollover equity",
        paragraphs: [
          "Private equity buyers often ask you to keep 10% to 30% of the value as equity in the new, larger company. If the platform grows and sells again, that slice can be worth more than it would have been in cash. It is also illiquid and at risk.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "HVAC roll-ups commonly propose rollover equity. Ask how earlier sellers' rollover has performed.",
      plumbing: "Plumbing deals with individual SBA buyers often include a seller note. Make sure it is secured.",
      roofing: "Roofing buyers uneasy about storm revenue often propose earnouts tied to retail revenue. Make sure the target is realistic.",
    },
    relatedTools: [{ href: "/tools/after-tax-proceeds", label: "After-tax proceeds estimator" }],
  },
  {
    slug: "due-diligence",
    category: "exit",
    title: "Due diligence: what buyers will check",
    question: "What will a buyer want to see before closing?",
    summary: "The documents and questions to expect, so nothing surprises you.",
    minutes: 6,
    sections: [
      {
        heading: "What to have ready",
        paragraphs: ["Gather these before you go to market. A well-organized data room speeds up the deal and protects your price."],
        bullets: [
          "Three years of tax returns, P&Ls and balance sheets, plus year-to-date figures",
          "Revenue by service line, customer and month",
          "Customer list with history, plus any written contracts and maintenance agreements",
          "Employee list with roles, pay, tenure and licenses",
          "Licenses, permits and qualifier arrangements",
          "Insurance policies and claims history",
          "Vehicle and equipment list with condition",
          "Leases, loans, warranties issued and any legal disputes",
        ],
      },
      {
        heading: "Quality of Earnings",
        paragraphs: [
          "Larger buyers hire an accounting firm to produce a Quality of Earnings report that tests whether your profit and add-backs are real and repeatable. Some sellers commission their own sell-side QoE before going to market to avoid surprises.",
        ],
      },
      {
        heading: "Working capital",
        paragraphs: [
          "Most deals include a working capital peg: an agreed level of receivables minus payables that must be left in the business at closing. If you leave less, the price goes down. Understand how it is calculated before you sign the LOI.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "Expect detailed questions on maintenance members, renewal rates and technician certifications.",
      plumbing: "Expect detailed questions on licensed staff and any large commercial or builder accounts.",
      roofing: "Expect detailed questions on warranty claims, subcontractor paperwork and storm revenue by year.",
    },
    relatedTools: [{ href: "/tools/exit-readiness", label: "Exit readiness score" }],
  },
  {
    slug: "taxes-when-selling",
    category: "exit",
    title: "Taxes when you sell your business",
    question: "How much will I pay in tax when I sell?",
    summary: "The main taxes on a sale and the decisions that change them. General education, not tax advice.",
    minutes: 7,
    sections: [
      {
        heading: "The main pieces",
        paragraphs: ["The tax on a sale depends on how the deal is structured and how the price is allocated."],
        bullets: [
          "Federal long-term capital gains tax on goodwill and other capital assets, at 0%, 15% or 20% depending on income.",
          "Ordinary income tax on depreciation recapture for equipment and vehicles in an asset sale, and on any consulting or non-compete payments.",
          "The 3.8% Net Investment Income Tax may apply to some of the gain, depending on how actively you were involved.",
          "State income tax, which ranges from zero in states like Texas and Florida to more than 13% in California.",
        ],
      },
      {
        heading: "Decisions that change the bill",
        paragraphs: [
          "Asset vs stock sale, your entity type, how the price is allocated between goodwill, equipment and a non-compete, and whether you take payments over time all affect your tax. An installment sale can spread the gain across several tax years. These choices need to be made before you sign the LOI, not after.",
        ],
      },
      {
        heading: "Get help early",
        paragraphs: [
          "A CPA with business sale experience can often save far more than they cost. Ask them to model your after-tax proceeds under two or three deal structures before you negotiate.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "HVAC companies with heavily depreciated fleets should expect part of an asset sale to be taxed as ordinary income.",
      plumbing: "Plumbing companies that own their shop or yard should consider whether to sell the real estate or lease it to the buyer.",
      roofing: "Roofing companies that own their yard or warehouse should consider whether to sell it or lease it to the buyer.",
    },
    relatedTools: [{ href: "/tools/after-tax-proceeds", label: "After-tax proceeds estimator" }],
  },
  {
    slug: "transition-period",
    category: "exit",
    title: "The transition period after you sell",
    question: "How long will I have to stay after the sale?",
    summary: "What buyers usually expect from you after closing and how to negotiate it.",
    minutes: 5,
    sections: [
      {
        heading: "What is typical",
        paragraphs: [
          "Most buyers ask the seller to stay for a transition period, usually 3 to 12 months, to introduce staff, customers and suppliers. Private equity buyers sometimes want the owner for longer, especially if there is no manager in place. You will usually also sign a non-compete covering your area for several years.",
        ],
      },
      {
        heading: "Negotiate it upfront",
        paragraphs: [
          "Agree in the purchase agreement how long you stay, how many hours, what you are paid and what decisions you still make. Vague transition terms are a common source of frustration on both sides.",
        ],
      },
      {
        heading: "The less they need you, the more they pay",
        paragraphs: [
          "Buyers ask for long transitions when the business depends on you. The work you do now to hand off sales, estimating and relationships shortens the transition and raises the price.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "If you are the license holder, expect to stay on as qualifier until a replacement is approved.",
      plumbing: "If you are the only master plumber, a buyer may require you to stay until someone else is licensed.",
      roofing: "If you are the qualifying agent, plan for the time it takes the buyer to qualify someone new.",
    },
    relatedTools: [{ href: "/tools/owner-dependence", label: "Owner dependence test" }],
  },
  {
    slug: "retirement-income-from-sale",
    category: "retirement",
    title: "Turning sale proceeds into retirement income",
    question: "Will the sale be enough to retire on?",
    summary: "How to think about what the sale really leaves you, and how much income it can support.",
    minutes: 7,
    sections: [
      {
        heading: "Start with what you actually keep",
        paragraphs: [
          "The headline price is not your retirement number. Subtract debt paid off at closing, deal fees (broker, attorney, CPA), taxes, and any part of the price paid later through a seller note or earnout. What is left at closing is what you can plan around; deferred payments are a bonus until they arrive.",
        ],
      },
      {
        heading: "How much income can it support?",
        paragraphs: [
          "A common rule of thumb is that a balanced portfolio can support withdrawals of roughly 3.5% to 4% of its starting value per year, adjusted for inflation, over a 30-year retirement. That means every $1 million of invested proceeds might support around $35,000 to $40,000 a year before tax. Social Security, other savings and any rental income from property you own add to that.",
        ],
      },
      {
        heading: "Plan for health insurance before 65",
        paragraphs: [
          "If you retire before Medicare starts at 65, budget for private health insurance. For owners used to a company health plan, this is often the biggest new expense.",
        ],
      },
      {
        heading: "Do the planning before the sale",
        paragraphs: [
          "Meet with a fee-only financial planner before you sign an LOI. Knowing the number you need helps you decide whether to accept a deal, push for more cash at closing, or keep working on the business for another year or two.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "If a roll-up offers rollover equity, treat it as a possible future upside, not part of your guaranteed retirement income.",
      plumbing: "If you own the building, leasing it to the buyer can provide steady retirement income.",
      roofing: "If part of the price is an earnout tied to future revenue, plan your retirement on the cash at closing first.",
    },
    relatedTools: [
      { href: "/tools/retirement-gap", label: "Retirement gap calculator" },
      { href: "/tools/after-tax-proceeds", label: "After-tax proceeds estimator" },
    ],
  },
  {
    slug: "staying-on-vs-walking-away",
    category: "retirement",
    title: "Staying on after the sale vs walking away",
    question: "Should I stay involved after I sell?",
    summary: "The money and the life questions behind staying on, and how to decide.",
    minutes: 5,
    sections: [
      {
        heading: "Reasons to stay on",
        paragraphs: [
          "Staying for a set period can raise the price, help an earnout pay out and protect the team you built. Some owners enjoy a lighter role without the stress of ownership. With rollover equity, staying involved can help that equity grow.",
        ],
      },
      {
        heading: "Reasons to walk away",
        paragraphs: [
          "Working for someone else in the business you founded is hard for many owners. New owners change things. If retirement is the goal, a short, clearly defined transition is often the better choice.",
        ],
      },
      {
        heading: "Decide before you negotiate",
        paragraphs: [
          "Know what you want before you meet buyers, because it shapes which buyers suit you. A private equity platform may want you for years; an individual buyer may want you gone in three months.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "Some HVAC platforms offer former owners regional roles. Ask what that looks like day to day.",
      plumbing: "If you are the master plumber, staying on as qualifier may be part of the deal regardless.",
      roofing: "Roofing owners who are the face of the brand may be asked to stay on for marketing continuity.",
    },
    relatedTools: [{ href: "/tools/owner-dependence", label: "Owner dependence test" }],
  },
  {
    slug: "selling-to-family",
    category: "retirement",
    title: "Selling or handing the business to family",
    question: "How do I pass the business to my kids?",
    summary: "Your options for a family succession and the questions to settle early.",
    minutes: 6,
    sections: [
      {
        heading: "Your options",
        paragraphs: ["A family transfer can be a sale, a gift, or a mix of both."],
        bullets: [
          "A sale over time, paid from the business's profits through an installment note",
          "Gifting shares over several years, which may reduce estate taxes",
          "A combination, with part sold and part gifted",
          "Bringing in an outside manager while family owns the business",
        ],
      },
      {
        heading: "Settle the hard questions early",
        paragraphs: [
          "Is the successor ready and willing? Is it fair to children who are not in the business? Do you need the sale money to retire? What happens if it does not work out? Write the answers down with an attorney and a CPA; unspoken assumptions are the most common cause of family business disputes.",
        ],
      },
      {
        heading: "Licensing and lenders",
        paragraphs: [
          "Your successor will need to hold or qualify for the license. If a bank loan will fund the purchase, the lender will look at the same things any buyer does: clean books, steady profit and a business that runs without you.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "Start your successor on the license path early. It can take years of documented experience.",
      plumbing: "Master plumber licensing usually requires years as a journeyman. Plan the timeline accordingly.",
      roofing: "Where your state licenses roofers, your successor will need to qualify before you step away.",
    },
    relatedTools: [{ href: "/tools/retirement-gap", label: "Retirement gap calculator" }],
  },
  {
    slug: "selling-to-employees",
    category: "retirement",
    title: "Selling to your employees or managers",
    question: "Could my team buy the business?",
    summary: "Management buyouts and ESOPs, and when each makes sense.",
    minutes: 6,
    sections: [
      {
        heading: "Management buyout",
        paragraphs: [
          "One or more key employees buy the business, usually with an SBA loan and a seller note. It keeps the team and culture intact and the buyer already knows the business. The trade-off is usually a lower price and more of it paid over time.",
        ],
      },
      {
        heading: "ESOP",
        paragraphs: [
          "An Employee Stock Ownership Plan is a retirement plan that buys your shares on behalf of employees. ESOPs can offer significant tax advantages but cost more to set up and run, so they tend to suit larger, steadily profitable companies. Talk to an ESOP specialist before ruling one in or out.",
        ],
      },
      {
        heading: "Is your team ready?",
        paragraphs: [
          "The same things that make a business sellable make an employee buyout work: a manager who can lead, clean books and steady profit. If those are not in place, start building them now.",
        ],
      },
    ],
    tradeCallouts: {
      hvac: "A service manager with a license and a following among techs is often the natural buyer.",
      plumbing: "A long-tenured master plumber is often the natural buyer if financing can be arranged.",
      roofing: "A production manager or top salesperson is often the natural buyer in roofing.",
    },
    relatedTools: [{ href: "/tools/owner-dependence", label: "Owner dependence test" }],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
