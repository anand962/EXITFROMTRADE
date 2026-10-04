import { commonBuyers, commonDrivers, commonFollowUps, commonQuestions } from "./common";
import type { Driver, Trade, TradeSlug } from "./types";

/*
 * All multiples and adjustments below are ILLUSTRATIVE ESTIMATES drawn from
 * publicly discussed ranges for home services deals. They are placeholders
 * until Prompt 3 (methodology spec) is run against real comps data. Every page
 * that shows them says so.
 */

const hvacDrivers: Driver[] = [
  {
    slug: "maintenance-agreements",
    name: "Maintenance agreements",
    summary: "Members on a paid annual or monthly maintenance plan, and how many renew.",
    whyBuyersCare:
      "Maintenance agreements are the closest thing an HVAC company has to subscription revenue. They smooth out seasonality, fill the schedule in shoulder months and feed replacement sales. Buyers model them as recurring revenue and pay more for every member who renews.",
    goodLooksLike: [
      "Members equal to 10% or more of your active customer base",
      "Renewal rate above 80%",
      "Auto-renewing monthly billing rather than one-off annual payments",
      "Two visits a year actually completed and logged",
    ],
    howToImprove: [
      "Offer the plan on every service call and every new install",
      "Switch to monthly auto-billing to lift renewals",
      "Track members, visits and renewals in your field service software",
    ],
    impact: "Estimate: from about -6% (no plan) to +10% (1,000+ members with strong renewals).",
    buyerNotes: "The most-asked question from HVAC roll-ups. Many platforms report member count to their own investors.",
  },
  {
    slug: "service-replacement-mix",
    name: "Service, replacement and new construction mix",
    summary: "How revenue splits between service and repair, system replacement, and new construction installs.",
    whyBuyersCare:
      "Residential service and replacement work is repeatable and higher margin. New construction depends on builders and housing starts, carries thinner margins and concentrates risk. Most buyers pay the most for a service-led company.",
    goodLooksLike: [
      "Service plus replacement at 75% or more of revenue",
      "New construction under 20%, spread across several builders",
      "Replacement leads coming from your own service base",
    ],
    howToImprove: [
      "Grow service and replacement through maintenance members and marketing",
      "Let lower-margin builder work shrink as a share of revenue",
    ],
    impact: "Estimate: from about -10% (mostly new construction) to +6% (service-led).",
    buyerNotes: "PE platforms strongly prefer residential service and replacement. Some strategics want new construction capacity.",
  },
  {
    slug: "residential-commercial",
    name: "Residential vs commercial",
    summary: "Your split between homeowners and commercial customers.",
    whyBuyersCare:
      "Residential service has the deepest buyer pool right now. Commercial service with recurring maintenance contracts is also valued, but commercial project work is lumpier and bid-driven.",
    goodLooksLike: [
      "A clear focus buyers can understand",
      "Commercial revenue that comes from recurring service contracts, not one-off bids",
    ],
    howToImprove: ["Convert commercial customers to planned maintenance contracts"],
    impact: "Estimate: from about -4% (mostly commercial bid work) to +3% (residential service focus).",
    buyerNotes: "Most HVAC roll-ups target residential; a smaller set of platforms buy commercial service.",
  },
  {
    slug: "technicians",
    name: "Technician headcount and tenure",
    summary: "How many licensed or certified techs you have and how long they stay.",
    whyBuyersCare:
      "Technicians are the scarcest resource in HVAC. A buyer who gets a stable bench of experienced, certified techs can grow immediately. Turnover or a thin team limits what the business can do after a sale.",
    goodLooksLike: [
      "Five or more techs, with EPA 608 certification across the team",
      "Average tenure above three years",
      "An apprentice or training program feeding new techs",
    ],
    howToImprove: ["Start a simple apprentice program", "Review pay against local market and add retention bonuses"],
    impact: "Estimate: from about -5% (one or two techs) to +5% (deep bench).",
    buyerNotes: "Strategic acquirers sometimes buy mainly for the techs.",
  },
  {
    slug: "booking-rate",
    name: "Call-to-booking rate and average ticket",
    summary: "How well your office converts inbound calls into booked jobs, and the value of each job.",
    whyBuyersCare:
      "These are signs of a well-run operation. A high booking rate shows a trained office and a strong brand; a healthy average ticket shows techs who present options rather than just fixing and leaving.",
    goodLooksLike: ["Booking rate above 70% of qualified calls", "Average service ticket tracked monthly"],
    howToImprove: ["Record and score calls", "Use a good-better-best option sheet on service calls"],
    impact: "Estimate: about -3% to +3%, mainly as a sign of operational quality.",
    buyerNotes: "PE buyers will ask for these numbers in diligence.",
  },
];

const plumbingDrivers: Driver[] = [
  {
    slug: "service-vs-new-construction",
    name: "Service vs new construction",
    summary: "How revenue splits between service and repair work and new construction rough-in.",
    whyBuyersCare:
      "Service plumbing is needs-based, repeatable and higher margin. New construction depends on builders and housing cycles and often concentrates revenue in a few general contractors. Service-led plumbing companies get the strongest interest.",
    goodLooksLike: ["Service and repair at 70% or more of revenue", "Builder work spread across several GCs"],
    howToImprove: ["Invest in service marketing and a service manager", "Reduce dependence on any one builder"],
    impact: "Estimate: from about -10% (mostly new construction) to +6% (service-led).",
    buyerNotes: "Residential service is what most plumbing roll-ups are buying.",
  },
  {
    slug: "drain-and-water-heater",
    name: "Drain, sewer and water heater share",
    summary: "How much revenue comes from drain cleaning, sewer repair and replacement, and water heaters.",
    whyBuyersCare:
      "These are high-ticket, repeatable service lines. Sewer camera inspections lead to excavation and trenchless jobs; water heaters are a predictable replacement cycle. A strong mix here signals good margins and upsell discipline.",
    goodLooksLike: ["Drain, sewer and water heaters at 30% or more of service revenue", "Trenchless or hydro-jetting capability"],
    howToImprove: ["Add camera inspection and hydro-jetting", "Promote water heater replacement and maintenance flushes"],
    impact: "Estimate: from about -2% to +5%.",
    buyerNotes: "Buyers often ask for revenue by service line in diligence.",
  },
  {
    slug: "commercial-contracts",
    name: "Commercial service contracts",
    summary: "Recurring service agreements with property managers, restaurants, schools or facilities.",
    whyBuyersCare: "Contracted commercial work is recurring revenue. One-off commercial bid work is not.",
    goodLooksLike: ["Several written commercial agreements, none over 10% of revenue"],
    howToImprove: ["Turn your best commercial customers into contracted preventive maintenance"],
    impact: "Estimate: up to about +4%.",
    buyerNotes: "Valued by both PE platforms and strategics.",
  },
  {
    slug: "licensed-plumbers",
    name: "Licensed plumbers beyond the owner",
    summary: "Master and journeyman plumbers on staff besides you.",
    whyBuyersCare:
      "Plumbing licensing is strict in most states and a company usually needs a master plumber to operate. If you are the only master, the buyer has a licensing problem and a capacity problem.",
    goodLooksLike: ["At least one master plumber besides the owner", "Several journeymen and a pipeline of apprentices"],
    howToImprove: ["Support a journeyman toward the master exam", "Hire a master plumber as service manager"],
    impact: "Estimate: from about -8% (owner is the only master) to +4%.",
    buyerNotes: "Out-of-state buyers rely on your licensed staff to keep operating.",
  },
  {
    slug: "membership-plans",
    name: "Membership plans",
    summary: "Customers on a paid plumbing membership or maintenance plan.",
    whyBuyersCare: "Membership plans create recurring revenue and repeat calls, and are still less common in plumbing than HVAC, so they stand out.",
    goodLooksLike: ["A paid membership with annual inspection and priority service", "Members growing every quarter"],
    howToImprove: ["Launch a simple membership and offer it on every call"],
    impact: "Estimate: from 0% (none) to about +7%.",
    buyerNotes: "Roll-ups often bring their own membership program, but existing members are still valued.",
  },
];

const roofingDrivers: Driver[] = [
  {
    slug: "retail-vs-storm",
    name: "Retail vs insurance and storm work",
    summary: "How much revenue comes from retail customers versus insurance claims after storms.",
    whyBuyersCare:
      "Storm and insurance work can produce huge years followed by quiet ones. Buyers discount revenue they cannot expect to repeat. Retail work from referrals, repeat customers and steady marketing is valued much more highly.",
    goodLooksLike: [
      "Retail and referral work at 60% or more of revenue",
      "Storm work handled through your own canvassing, not purchased leads",
      "Three-year revenue that is stable, not one spike",
    ],
    howToImprove: [
      "Build retail channels: referrals, realtors, maintenance and gutter add-ons",
      "Separate storm revenue in your books so buyers can see the steady base",
    ],
    impact: "Estimate: from about -15% (mostly storm-chasing) to +6% (retail-led).",
    buyerNotes: "Roll-ups are wary of storm-dependent businesses; some will value only the retail base.",
  },
  {
    slug: "residential-commercial",
    name: "Residential vs commercial roofing",
    summary: "Your split between homes and commercial or multifamily buildings.",
    whyBuyersCare:
      "Commercial roofing with maintenance and repair contracts is recurring and attractive. Commercial new-build work is bid-driven and lumpier. Residential retail re-roofing has a broad buyer pool.",
    goodLooksLike: ["Commercial revenue that includes inspections and repair contracts"],
    howToImprove: ["Sell roof maintenance programs to commercial customers"],
    impact: "Estimate: about -3% to +5% depending on recurring commercial work.",
    buyerNotes: "Several platforms specialize in commercial roofing service and pay well for maintenance books.",
  },
  {
    slug: "reroof-vs-repair",
    name: "Re-roof vs repair and maintenance",
    summary: "The balance between full replacements and repair, maintenance and gutter work.",
    whyBuyersCare: "Repair and maintenance keep crews busy between replacements and build relationships that lead to the next re-roof.",
    goodLooksLike: ["A repair and maintenance line that runs year-round"],
    howToImprove: ["Offer annual roof inspections and a repair service line"],
    impact: "Estimate: about -2% to +4%.",
    buyerNotes: "A sign of a more resilient business.",
  },
  {
    slug: "crews",
    name: "In-house crews vs subcontractors",
    summary: "Whether installs are done by your employees or by subcontracted crews.",
    whyBuyersCare:
      "Many roofers use subcontracted crews. That is normal, but buyers check crew loyalty, insurance, and worker classification. In-house or long-standing exclusive crews make quality and capacity more reliable.",
    goodLooksLike: ["In-house crews, or subs who have worked only for you for years", "Certificates of insurance on file for every sub"],
    howToImprove: ["Get written agreements and insurance certificates from every sub", "Review classification with an employment attorney"],
    impact: "Estimate: from about -6% (rotating subs) to +4% (in-house crews).",
    buyerNotes: "Worker classification is a common diligence issue in roofing.",
  },
  {
    slug: "warranty-liability",
    name: "Warranty liabilities",
    summary: "Workmanship warranties you have issued and any open claims.",
    whyBuyersCare:
      "A buyer inherits the warranties you sold. Long workmanship warranties with no reserve and a history of callbacks can become a price reduction or an escrow holdback.",
    goodLooksLike: ["Warranty terms in writing, claims tracked", "Low callback rate", "Manufacturer-backed system warranties where possible"],
    howToImprove: ["Log every warranty claim and callback", "Use manufacturer certification programs so warranties are backed"],
    impact: "Estimate: from about -6% (open claims, untracked) to +2%.",
    buyerNotes: "Expect buyers to ask for a warranty claim history.",
  },
  {
    slug: "lead-sources",
    name: "Lead source concentration",
    summary: "Where your leads come from: referrals, your own marketing, purchased leads, insurance programs.",
    whyBuyersCare: "If one lead vendor or one insurance program feeds most of your work, the buyer is exposed if that source changes terms.",
    goodLooksLike: ["No single lead source above 30%", "Strong referral and repeat share"],
    howToImprove: ["Build your own marketing and referral programs"],
    impact: "Estimate: about -5% to +3%.",
    buyerNotes: "All buyers ask for leads and close rate by source.",
  },
];

const hvac: Trade = {
  slug: "hvac",
  name: "HVAC",
  noun: "HVAC company",
  ownerNoun: "HVAC owners",
  tagline: "What is your HVAC business worth?",
  intro:
    "HVAC is one of the most active corners of home services M&A. Private equity platforms, strategic acquirers and individual buyers are all looking, and they pay most for businesses with maintenance agreements, a service-led mix and a team that runs without the owner.",
  multiples: {
    sde: { low: 2.4, mid: 3.0, high: 3.6 },
    ebitdaMid: { low: 4.0, mid: 5.0, high: 6.0 },
    ebitdaLarge: { low: 5.0, mid: 6.25, high: 7.5 },
  },
  managerSalary: 120000,
  normalSdeMargin: [0.08, 0.25],
  drivers: [...hvacDrivers, ...commonDrivers],
  questions: [
    {
      id: "hvac_members",
      tier: "B",
      driver: "maintenance-agreements",
      text: "About how many customers are on a paid maintenance agreement?",
      why: "Maintenance members are the recurring revenue HVAC buyers pay most for.",
      fix: "Grow paid maintenance agreement members",
      options: [
        { value: "none", label: "None, we do not sell them", adj: -0.06, readiness: { recurring: 0 } },
        { value: "lt300", label: "Fewer than 300", adj: 0, readiness: { recurring: 0.35 } },
        { value: "300to1000", label: "300 to 1,000", adj: 0.05, readiness: { recurring: 0.7 } },
        { value: "gt1000", label: "More than 1,000", adj: 0.1, readiness: { recurring: 1 } },
      ],
    },
    {
      id: "hvac_mix",
      tier: "B",
      driver: "service-replacement-mix",
      text: "Roughly how does your revenue split?",
      why: "Service and replacement work is valued more than new construction.",
      fix: "Shift your mix toward service and replacement",
      options: [
        { value: "nc_heavy", label: "Mostly new construction installs", adj: -0.1, redFlag: "A new-construction-heavy HVAC business has a smaller buyer pool and depends on builders." },
        { value: "balanced", label: "About half new construction, half service and replacement", adj: -0.03 },
        { value: "service_led", label: "Mostly service and replacement, some new construction", adj: 0.03 },
        { value: "service_only", label: "Almost all service and replacement", adj: 0.06 },
      ],
    },
    {
      id: "hvac_segment",
      tier: "B",
      driver: "residential-commercial",
      text: "Who are most of your customers?",
      why: "The largest buyer pool today is for residential service.",
      options: [
        { value: "residential", label: "Mostly homeowners", adj: 0.03 },
        { value: "mixed", label: "A mix of homes and businesses", adj: 0 },
        { value: "commercial_service", label: "Mostly commercial, on service contracts", adj: 0.01, readiness: { recurring: 0.7 } },
        { value: "commercial_bid", label: "Mostly commercial bid or project work", adj: -0.04 },
      ],
    },
    {
      id: "hvac_techs",
      tier: "B",
      driver: "technicians",
      text: "How many service and install technicians do you employ (not counting you)?",
      why: "Technicians are the scarcest resource in HVAC.",
      fix: "Add techs and build an apprentice pipeline",
      options: [
        { value: "1to2", label: "1 to 2", adj: -0.05, readiness: { team: 0.2 } },
        { value: "3to5", label: "3 to 5", adj: 0, readiness: { team: 0.5 } },
        { value: "6to15", label: "6 to 15", adj: 0.03, readiness: { team: 0.8 } },
        { value: "gt15", label: "More than 15", adj: 0.05, readiness: { team: 1 } },
      ],
    },
    {
      id: "hvac_booking",
      tier: "B",
      driver: "booking-rate",
      text: "Do you track your call-to-booking rate and average service ticket?",
      why: "Tracked numbers show a buyer the operation is well run.",
      fix: "Start tracking booking rate and average ticket monthly",
      options: [
        { value: "no", label: "No", adj: -0.02, readiness: { processes: 0.3 } },
        { value: "roughly", label: "Roughly, not every month", adj: 0, readiness: { processes: 0.6 } },
        { value: "yes", label: "Yes, every month", adj: 0.03, readiness: { processes: 1 } },
      ],
    },
    ...commonQuestions("hvac"),
  ],
  followUps: [
    {
      id: "fu_hvac_renewal",
      tier: "C",
      driver: "maintenance-agreements",
      trigger: "300 or more maintenance members",
      when: (a) => a.hvac_members === "300to1000" || a.hvac_members === "gt1000",
      text: "What share of maintenance members renew each year?",
      why: "Renewal rate is how buyers judge whether member revenue is truly recurring.",
      fix: "Lift renewals with monthly auto-billing",
      options: [
        { value: "lt60", label: "Under 60%", adj: -0.04 },
        { value: "60to80", label: "60% to 80%", adj: 0 },
        { value: "gt80", label: "Over 80%", adj: 0.03 },
        { value: "unknown", label: "I do not know", adj: -0.02 },
      ],
    },
    {
      id: "fu_hvac_builder",
      tier: "C",
      driver: "customer-concentration",
      trigger: "New construction is half or more of revenue",
      when: (a) => a.hvac_mix === "nc_heavy" || a.hvac_mix === "balanced",
      text: "How many builders make up most of your new construction work?",
      why: "One or two builders is a concentration risk even if no single customer looks large.",
      options: [
        { value: "one_two", label: "One or two", adj: -0.05 },
        { value: "three_five", label: "Three to five", adj: -0.01 },
        { value: "many", label: "More than five", adj: 0.01 },
      ],
    },
    ...commonFollowUps("hvac"),
  ],
  buyers: commonBuyers(
    "hvac",
    "HVAC platforms prize maintenance agreement members, residential replacement volume and a service manager who stays.",
    "Larger regional HVAC companies buy to add technicians and maintenance members in adjacent territories."
  ),
  marketNotes: [
    "Residential HVAC has been one of the most active home services segments for private equity roll-ups.",
    "Refrigerant transitions and efficiency rules drive replacement demand, which buyers see as a tailwind.",
    "Technician shortages make an experienced team a large part of what a buyer is paying for.",
  ],
  addBackExamples: [
    "Owner and spouse vehicles run through the business",
    "Family members on payroll above market rate or not working full time",
    "One-off costs such as a lawsuit settlement, office move or unusual equipment repair",
    "Personal phone, travel, or insurance paid by the company",
    "Above-market rent paid to yourself if you own the building",
  ],
};

const plumbing: Trade = {
  slug: "plumbing",
  name: "Plumbing",
  noun: "plumbing company",
  ownerNoun: "plumbing owners",
  tagline: "What is your plumbing business worth?",
  intro:
    "Plumbing companies attract buyers because service plumbing is needs-based and happens in every economy. The highest values go to service-led companies with licensed plumbers beyond the owner, a strong drain and water heater book, and recurring commercial or membership revenue.",
  multiples: {
    sde: { low: 2.3, mid: 2.9, high: 3.4 },
    ebitdaMid: { low: 3.8, mid: 4.6, high: 5.5 },
    ebitdaLarge: { low: 4.5, mid: 5.75, high: 7.0 },
  },
  managerSalary: 115000,
  normalSdeMargin: [0.08, 0.25],
  drivers: [...plumbingDrivers, ...commonDrivers],
  questions: [
    {
      id: "plb_mix",
      tier: "B",
      driver: "service-vs-new-construction",
      text: "Roughly how does your revenue split between service work and new construction?",
      why: "Service plumbing is valued more highly than new construction rough-in.",
      fix: "Grow service and repair as a share of revenue",
      options: [
        { value: "nc_heavy", label: "Mostly new construction", adj: -0.1, redFlag: "A new-construction-heavy plumbing business depends on builders and housing starts, which narrows the buyer pool." },
        { value: "balanced", label: "About half and half", adj: -0.03 },
        { value: "service_led", label: "Mostly service and repair", adj: 0.04 },
        { value: "service_only", label: "Almost all service and repair", adj: 0.06 },
      ],
    },
    {
      id: "plb_drain",
      tier: "B",
      driver: "drain-and-water-heater",
      text: "How much of your work is drain cleaning, sewer, and water heaters?",
      why: "These are high-ticket, repeatable service lines buyers like.",
      fix: "Add camera inspection, hydro-jetting and water heater programs",
      options: [
        { value: "little", label: "Very little", adj: -0.02 },
        { value: "some", label: "Some, under a third", adj: 0.01 },
        { value: "lots", label: "A third or more, including sewer replacement", adj: 0.05 },
      ],
    },
    {
      id: "plb_commercial",
      tier: "B",
      driver: "commercial-contracts",
      text: "Do you have written service contracts with commercial customers?",
      why: "Contracted commercial work counts as recurring revenue.",
      options: [
        { value: "none", label: "No", adj: 0, readiness: { recurring: 0.2 } },
        { value: "few", label: "A few", adj: 0.02, readiness: { recurring: 0.5 } },
        { value: "many", label: "Yes, a meaningful share of revenue", adj: 0.04, readiness: { recurring: 0.8 } },
      ],
    },
    {
      id: "plb_masters",
      tier: "B",
      driver: "licensed-plumbers",
      text: "How many licensed plumbers (journeyman or master) do you employ besides yourself?",
      why: "Licensed staff keep the business operating and growing after you leave.",
      fix: "Hire or develop another master plumber",
      options: [
        { value: "none", label: "None", adj: -0.08, readiness: { team: 0.1, ownerDependence: 0.1 }, redFlag: "No licensed plumbers besides you. A buyer would have both a licensing and a capacity problem." },
        { value: "1to2", label: "1 to 2", adj: -0.02, readiness: { team: 0.4 } },
        { value: "3to6", label: "3 to 6", adj: 0.02, readiness: { team: 0.75 } },
        { value: "gt6", label: "More than 6, including another master", adj: 0.04, readiness: { team: 1 } },
      ],
    },
    {
      id: "plb_membership",
      tier: "B",
      driver: "membership-plans",
      text: "Do you sell a paid membership or maintenance plan to homeowners?",
      why: "Membership plans are recurring revenue and still stand out in plumbing.",
      fix: "Launch a plumbing membership plan",
      options: [
        { value: "none", label: "No", adj: 0, readiness: { recurring: 0.1 } },
        { value: "small", label: "Yes, fewer than 200 members", adj: 0.02, readiness: { recurring: 0.5 } },
        { value: "large", label: "Yes, 200 or more members", adj: 0.07, readiness: { recurring: 1 } },
      ],
    },
    ...commonQuestions("plumbing"),
  ],
  followUps: [
    {
      id: "fu_plb_builder",
      tier: "C",
      driver: "customer-concentration",
      trigger: "New construction is half or more of revenue",
      when: (a) => a.plb_mix === "nc_heavy" || a.plb_mix === "balanced",
      text: "How many general contractors or builders make up most of your new construction work?",
      why: "Reliance on one or two builders is a hidden concentration risk.",
      options: [
        { value: "one_two", label: "One or two", adj: -0.05 },
        { value: "three_five", label: "Three to five", adj: -0.01 },
        { value: "many", label: "More than five", adj: 0.01 },
      ],
    },
    {
      id: "fu_plb_warranty",
      tier: "C",
      driver: "customer-concentration",
      trigger: "Large customer share alongside a service-led mix (often a home warranty company)",
      when: (a) => (a.concentration === "20to30" || a.concentration === "gt30") && (a.plb_mix === "service_led" || a.plb_mix === "service_only"),
      text: "Is your largest customer a home warranty company?",
      why: "Home warranty work is low margin and can be cut off with little notice.",
      options: [
        { value: "yes", label: "Yes", adj: -0.04 },
        { value: "no", label: "No", adj: 0 },
      ],
    },
    ...commonFollowUps("plumbing"),
  ],
  buyers: commonBuyers(
    "plumbing",
    "Plumbing platforms look for residential service, drain and sewer capability and licensed plumbers who will stay.",
    "Larger plumbing and multi-trade home services companies add plumbing to cross-sell HVAC and electrical customers."
  ),
  marketNotes: [
    "Plumbing is increasingly bought as part of multi-trade home services platforms alongside HVAC and electrical.",
    "Strict licensing in many states makes licensed staff a key part of value.",
    "Aging housing stock keeps repair, repipe and sewer replacement demand steady.",
  ],
  addBackExamples: [
    "Owner trucks and fuel cards used personally",
    "Family members on payroll who do not work full time",
    "One-off costs such as a large sewer job loss, lawsuit or equipment write-off",
    "Owner health insurance, life insurance and retirement contributions",
    "Above-market rent paid to yourself for the shop or yard",
  ],
};

const roofing: Trade = {
  slug: "roofing",
  name: "Roofing",
  noun: "roofing company",
  ownerNoun: "roofing owners",
  tagline: "What is your roofing business worth?",
  intro:
    "Roofing companies sell at a wider range of values than most trades because revenue quality varies so much. A retail-led roofer with in-house crews and steady year-over-year revenue can attract strong interest. A storm-driven business with one big year will be valued on its steady base, not its peak.",
  multiples: {
    sde: { low: 1.9, mid: 2.5, high: 3.1 },
    ebitdaMid: { low: 3.0, mid: 4.0, high: 5.0 },
    ebitdaLarge: { low: 3.5, mid: 4.75, high: 6.0 },
  },
  managerSalary: 110000,
  normalSdeMargin: [0.08, 0.22],
  drivers: [...roofingDrivers, ...commonDrivers],
  questions: [
    {
      id: "rf_storm",
      tier: "B",
      driver: "retail-vs-storm",
      text: "How much of your revenue comes from insurance claims after storms?",
      why: "Buyers discount storm revenue because they cannot count on it repeating.",
      fix: "Grow retail and referral work so storm years matter less",
      options: [
        { value: "lt20", label: "Less than 20%", adj: 0.06, readiness: { recurring: 0.6 } },
        { value: "20to40", label: "20% to 40%", adj: 0, readiness: { recurring: 0.4 } },
        { value: "40to70", label: "40% to 70%", adj: -0.07, readiness: { recurring: 0.2 } },
        { value: "gt70", label: "More than 70%", adj: -0.15, readiness: { recurring: 0 }, redFlag: "A mostly storm-driven roofing business is usually valued on its steady retail base only." },
      ],
    },
    {
      id: "rf_segment",
      tier: "B",
      driver: "residential-commercial",
      text: "Who are most of your customers?",
      why: "Recurring commercial maintenance is valued highly; commercial bid work less so.",
      options: [
        { value: "residential", label: "Mostly homeowners", adj: 0 },
        { value: "mixed", label: "A mix of homes and commercial", adj: 0.01 },
        { value: "commercial_service", label: "Mostly commercial, including maintenance contracts", adj: 0.05, readiness: { recurring: 0.8 } },
        { value: "commercial_bid", label: "Mostly commercial new-build or bid work", adj: -0.03 },
      ],
    },
    {
      id: "rf_repair",
      tier: "B",
      driver: "reroof-vs-repair",
      text: "Do you run a repair, maintenance or gutter service line alongside re-roofs?",
      why: "Repair and maintenance keep crews busy year-round and feed future re-roofs.",
      fix: "Add a repair and inspection service line",
      options: [
        { value: "no", label: "No, almost all full replacements", adj: -0.02 },
        { value: "some", label: "Some repair work", adj: 0.01 },
        { value: "yes", label: "Yes, a steady year-round line", adj: 0.04, readiness: { recurring: 0.7 } },
      ],
    },
    {
      id: "rf_crews",
      tier: "B",
      driver: "crews",
      text: "Who installs your roofs?",
      why: "Crew stability and worker classification are checked closely in roofing deals.",
      fix: "Formalize sub agreements and insurance, or bring key crews in-house",
      options: [
        { value: "in_house", label: "Our own employees", adj: 0.04, readiness: { team: 0.9 } },
        { value: "exclusive_subs", label: "Subcontracted crews who work only for us", adj: 0, readiness: { team: 0.6 } },
        { value: "rotating_subs", label: "Whichever subs are available", adj: -0.06, readiness: { team: 0.2 } },
      ],
    },
    {
      id: "rf_warranty",
      tier: "B",
      driver: "warranty-liability",
      text: "How do you handle workmanship warranties?",
      why: "A buyer inherits your warranties, so they want to know the exposure.",
      fix: "Track every warranty claim and callback in writing",
      options: [
        { value: "untracked", label: "We honor them but do not track claims", adj: -0.04 },
        { value: "tracked", label: "Written terms and a claim log", adj: 0.01 },
        { value: "backed", label: "Written terms, claim log and manufacturer-backed warranties", adj: 0.02 },
      ],
    },
    {
      id: "rf_leads",
      tier: "B",
      driver: "lead-sources",
      text: "Where do most of your leads come from?",
      why: "Dependence on one paid lead source is a risk a buyer will price in.",
      fix: "Build referral and your own marketing so no lead source dominates",
      options: [
        { value: "referrals", label: "Referrals, repeat customers and our own marketing", adj: 0.03 },
        { value: "mixed", label: "A mix, no single source dominates", adj: 0 },
        { value: "one_source", label: "Mostly one lead vendor, door knocking or insurance program", adj: -0.05 },
      ],
    },
    ...commonQuestions("roofing"),
  ],
  followUps: [
    {
      id: "fu_rf_storm_year",
      tier: "C",
      driver: "retail-vs-storm",
      trigger: "Storm work is 40% or more of revenue",
      when: (a) => a.rf_storm === "40to70" || a.rf_storm === "gt70",
      text: "Was last year boosted by a single major storm event?",
      why: "Buyers usually average out or exclude a one-storm spike.",
      options: [
        { value: "yes", label: "Yes, one big storm drove much of it", adj: -0.05, redFlag: "Last year was boosted by one storm. Buyers will likely value the business on a normalized year, not the peak." },
        { value: "steady", label: "No, storm work is steady most years", adj: 0 },
      ],
    },
    {
      id: "fu_rf_classification",
      tier: "C",
      driver: "crews",
      trigger: "Installs done by subcontracted crews",
      when: (a) => a.rf_crews === "exclusive_subs" || a.rf_crews === "rotating_subs",
      text: "Do you hold current insurance certificates and written agreements for every subcontracted crew?",
      why: "Missing paperwork can become a liability the buyer prices in or asks you to cover.",
      fix: "Collect insurance certificates and written agreements from every sub",
      options: [
        { value: "all", label: "Yes, for every crew", adj: 0.02 },
        { value: "some", label: "For some crews", adj: -0.02 },
        { value: "none", label: "Not really", adj: -0.05, redFlag: "Undocumented subcontractors can raise worker classification and insurance questions in diligence." },
      ],
    },
    ...commonFollowUps("roofing"),
  ],
  buyers: commonBuyers(
    "roofing",
    "Roofing platforms prefer retail re-roof and commercial maintenance books, in-house or stable crews and clean warranty records.",
    "Larger roofers and exterior contractors buy to enter new metros or add commercial maintenance customers."
  ),
  marketNotes: [
    "Roofing roll-ups are newer than HVAC and plumbing, and buyers are selective about storm exposure.",
    "Insurance market changes in storm-prone states affect claim volumes and buyer appetite.",
    "Commercial roofing service and maintenance books attract dedicated platforms.",
  ],
  addBackExamples: [
    "Owner and family trucks or vehicles",
    "Family on payroll who do not work full time",
    "One-off costs such as a warranty claim from years ago, a lawsuit, or a storm-season marketing blitz",
    "Owner insurance and retirement contributions",
    "Above-market rent paid to yourself for the yard or warehouse",
  ],
};

export const TRADES: Record<TradeSlug, Trade> = { hvac, plumbing, roofing };
export const TRADE_LIST: Trade[] = [hvac, plumbing, roofing];

export function getTrade(slug: string): Trade | undefined {
  return (TRADES as Record<string, Trade | undefined>)[slug];
}

export function getDriver(trade: Trade, slug: string): Driver | undefined {
  return trade.drivers.find((d) => d.slug === slug);
}
