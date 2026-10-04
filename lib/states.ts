import type { TradeSlug } from "./types";

/*
 * Launch states. Licensing summaries are general orientation only and were
 * written for Phase 1; rules change, and many cities add their own. Every state
 * page tells owners to confirm with the board before relying on it.
 * Tax rates are approximate top marginal state income tax rates and should be
 * reviewed before launch and every January.
 */

export interface StateInfo {
  slug: string;
  name: string;
  abbr: string;
  /** Approximate top state income tax rate applied to a sale gain (fraction). */
  incomeTaxRate: number;
  taxNote: string;
  /** Estimated multiple adjustment by trade (fraction). */
  geoAdj: Record<TradeSlug, number>;
  demand: string;
  licensing: Record<TradeSlug, string>;
  tradeNotes: Record<TradeSlug, string>;
}

export const STATES: StateInfo[] = [
  {
    slug: "texas",
    name: "Texas",
    abbr: "TX",
    incomeTaxRate: 0,
    taxNote: "No state personal income tax. The state franchise (margin) tax applies to most businesses while they operate.",
    geoAdj: { hvac: 0.04, plumbing: 0.04, roofing: 0.02 },
    demand:
      "Fast population growth in Dallas-Fort Worth, Houston, Austin and San Antonio has made Texas one of the busiest states for home services acquisitions.",
    licensing: {
      hvac: "Air conditioning and refrigeration contractors are licensed by the Texas Department of Licensing and Regulation (TDLR). The license is held by an individual, and a company operates under a licensed contractor. If you are that person, plan the handover.",
      plumbing: "Plumbers are licensed by the Texas State Board of Plumbing Examiners. A plumbing company needs a Responsible Master Plumber, so a buyer must have one in place when you step away.",
      roofing: "Texas has no state roofing contractor license. Some cities require registration or permits, and voluntary certifications exist. Fewer licensing hurdles make transfers simpler but also mean more competition.",
    },
    tradeNotes: {
      hvac: "Long cooling seasons drive heavy service and replacement demand, and many HVAC platforms are active in the major metros.",
      plumbing: "Growth in new housing feeds both new construction and future service demand. Service-led companies in the big metros draw the most interest.",
      roofing: "Hail and wind events are frequent, so buyers look hard at how much revenue is storm-driven.",
    },
  },
  {
    slug: "florida",
    name: "Florida",
    abbr: "FL",
    incomeTaxRate: 0,
    taxNote: "No state personal income tax. Florida has a corporate income tax for C corporations.",
    geoAdj: { hvac: 0.04, plumbing: 0.03, roofing: -0.02 },
    demand: "Strong population growth and a large retiree population support steady demand, and buyer interest is high across most metros.",
    licensing: {
      hvac: "Air conditioning contractors are licensed through the Florida Construction Industry Licensing Board (DBPR), either certified statewide or registered locally. A business operates through a licensed qualifier, so a change of qualifier must be planned before closing.",
      plumbing: "Plumbing contractors are licensed through the Construction Industry Licensing Board with a qualifier for the business. Buyers need a qualified plumbing contractor in place.",
      roofing: "Roofing contractors must be licensed through the Construction Industry Licensing Board. The business needs a qualifying agent, which is often the owner.",
    },
    tradeNotes: {
      hvac: "Year-round cooling demand makes maintenance agreements especially valuable.",
      plumbing: "Older coastal housing stock and growth inland both support service demand.",
      roofing: "Hurricane exposure and changes in the property insurance market make buyers cautious about claim-driven revenue. Retail and commercial maintenance books are valued more.",
    },
  },
  {
    slug: "california",
    name: "California",
    abbr: "CA",
    incomeTaxRate: 0.133,
    taxNote: "California taxes capital gains as ordinary income, with a top rate of about 13.3%. Tax planning before a sale matters a great deal here.",
    geoAdj: { hvac: 0.02, plumbing: 0.01, roofing: 0 },
    demand: "A very large market with high average tickets, but also higher labor costs and regulation. Buyers are active in Southern California and the Central Valley in particular.",
    licensing: {
      hvac: "The Contractors State License Board (CSLB) licenses HVAC contractors under the C-20 classification. The license belongs to the business with a qualifying individual (RMO or RME), so a replacement qualifier is needed if you leave.",
      plumbing: "The CSLB licenses plumbing contractors under the C-36 classification, with a qualifying individual for the business.",
      roofing: "The CSLB licenses roofing contractors under the C-39 classification, with a qualifying individual for the business.",
    },
    tradeNotes: {
      hvac: "Energy efficiency rules and electrification programs shape replacement demand and heat pump installs.",
      plumbing: "Older housing stock in coastal cities supports repipe and sewer work.",
      roofing: "Wildfire-related insurance changes and building codes affect materials and demand in some regions.",
    },
  },
  {
    slug: "arizona",
    name: "Arizona",
    abbr: "AZ",
    incomeTaxRate: 0.025,
    taxNote: "Flat state income tax of about 2.5%.",
    geoAdj: { hvac: 0.05, plumbing: 0.03, roofing: 0.02 },
    demand: "Phoenix and Tucson have grown quickly, and extreme summer heat makes HVAC one of the most in-demand services in the state.",
    licensing: {
      hvac: "The Arizona Registrar of Contractors (ROC) licenses contractors. Licenses are issued to the business with a qualifying party, so a buyer needs a qualifying party in place.",
      plumbing: "Plumbing contractors are licensed by the Registrar of Contractors with a qualifying party for the business.",
      roofing: "Roofing contractors are licensed by the Registrar of Contractors with a qualifying party for the business.",
    },
    tradeNotes: {
      hvac: "Cooling is a necessity, not a comfort. Service and replacement demand is intense in summer, and buyers value maintenance members highly.",
      plumbing: "New construction remains strong, which can raise builder concentration risk.",
      roofing: "Heat and monsoon storms shorten roof life, supporting steady repair and replacement work.",
    },
  },
  {
    slug: "georgia",
    name: "Georgia",
    abbr: "GA",
    incomeTaxRate: 0.052,
    taxNote: "Flat state income tax of roughly 5.2%, scheduled to step down over the next few years.",
    geoAdj: { hvac: 0.03, plumbing: 0.03, roofing: 0.01 },
    demand: "Metro Atlanta's growth makes Georgia an active market for home services buyers.",
    licensing: {
      hvac: "Conditioned air contractors are licensed by the State Construction Industry Licensing Board. The license is held by an individual, and the company relies on that license holder.",
      plumbing: "Master plumbers are licensed by the State Construction Industry Licensing Board. A company needs a licensed master plumber.",
      roofing: "Georgia has no roofing-specific state license, but larger residential or general contracting jobs can require a state contractor license. Many cities also require registration.",
    },
    tradeNotes: {
      hvac: "Hot, humid summers and mild winters support year-round service work.",
      plumbing: "A growing metro with older in-town housing supports both service and new construction work.",
      roofing: "Storm activity is moderate; a retail-led business is attractive here.",
    },
  },
  {
    slug: "north-carolina",
    name: "North Carolina",
    abbr: "NC",
    incomeTaxRate: 0.0425,
    taxNote: "Flat state income tax of about 4.25%, with further cuts scheduled.",
    geoAdj: { hvac: 0.03, plumbing: 0.03, roofing: 0.01 },
    demand: "Charlotte, Raleigh-Durham and the Triad are growing quickly, drawing steady buyer interest.",
    licensing: {
      hvac: "Heating and air conditioning contractors are licensed by the State Board of Examiners of Plumbing, Heating and Fire Sprinkler Contractors. The license is tied to a qualified individual.",
      plumbing: "Plumbing contractors are licensed by the same State Board of Examiners. A company needs a licensed qualifier.",
      roofing: "North Carolina has no roofing-specific license, but jobs above a dollar threshold require a general contractor license from the Licensing Board for General Contractors.",
    },
    tradeNotes: {
      hvac: "Heat pumps are common, which supports year-round service and replacement demand.",
      plumbing: "Population growth supports both new construction and service.",
      roofing: "Coastal storm exposure varies a lot by region; inland retail roofers are steadier.",
    },
  },
  {
    slug: "ohio",
    name: "Ohio",
    abbr: "OH",
    incomeTaxRate: 0.03,
    taxNote: "State income tax is low (roughly 3% or less at the top and moving toward a flat rate). Many cities add a local income tax, and the Commercial Activity Tax applies to larger businesses.",
    geoAdj: { hvac: 0, plumbing: 0, roofing: 0 },
    demand: "A large, stable market with older housing stock. Growth is slower than the Sun Belt, but buyers like the steady replacement and repair demand.",
    licensing: {
      hvac: "Commercial HVAC contractors are licensed by the Ohio Construction Industry Licensing Board. Residential work is often regulated locally by cities and counties.",
      plumbing: "Commercial plumbing contractors are licensed by the Ohio Construction Industry Licensing Board, with residential rules set locally in many areas.",
      roofing: "Ohio has no state roofing license. Many cities require registration and permits.",
    },
    tradeNotes: {
      hvac: "Cold winters make heating repair an emergency service, which supports pricing and maintenance plans.",
      plumbing: "Older homes and frozen-pipe seasons support steady service demand.",
      roofing: "Freeze-thaw cycles and older housing support re-roof and repair work.",
    },
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    abbr: "PA",
    incomeTaxRate: 0.0307,
    taxNote: "Flat state income tax of 3.07%. Many municipalities add local earned income taxes.",
    geoAdj: { hvac: -0.01, plumbing: -0.01, roofing: -0.01 },
    demand: "Philadelphia and Pittsburgh are large, mature markets with older housing stock and steady service demand.",
    licensing: {
      hvac: "Pennsylvania has no statewide HVAC license; licensing is set locally, for example in Philadelphia and Pittsburgh. Contractors doing residential work must register under the Home Improvement Consumer Protection Act.",
      plumbing: "There is no statewide plumbing license. Cities and municipalities license plumbers locally, and rules vary a lot.",
      roofing: "There is no state roofing license. Residential contractors must register with the Attorney General under the Home Improvement Consumer Protection Act, and some cities add their own rules.",
    },
    tradeNotes: {
      hvac: "Older homes with boilers and oil heat create a mix of service work buyers need to understand.",
      plumbing: "Local licensing means a buyer must check each city you work in.",
      roofing: "Older housing stock and harsh winters support repair work.",
    },
  },
  {
    slug: "illinois",
    name: "Illinois",
    abbr: "IL",
    incomeTaxRate: 0.0495,
    taxNote: "Flat state income tax of 4.95%.",
    geoAdj: { hvac: -0.02, plumbing: -0.01, roofing: -0.02 },
    demand: "Chicagoland is a large, dense market. Slower population growth means buyers focus on market share and recurring revenue.",
    licensing: {
      hvac: "Illinois has no statewide HVAC contractor license; Chicago and other cities license HVAC work locally.",
      plumbing: "Plumbers are licensed by the Illinois Department of Public Health, and plumbing contractors must register with the state. A licensed plumber must be in place for the business to operate.",
      roofing: "Roofing contractors must be licensed by the Illinois Department of Financial and Professional Regulation, through a qualifying party. A buyer needs a qualifying party when you step away.",
    },
    tradeNotes: {
      hvac: "Hard winters make heating service essential and support maintenance plans.",
      plumbing: "Strict state licensing makes licensed staff a big part of value.",
      roofing: "Hail is common in parts of the state, so buyers check the storm share of revenue.",
    },
  },
  {
    slug: "colorado",
    name: "Colorado",
    abbr: "CO",
    incomeTaxRate: 0.044,
    taxNote: "Flat state income tax of about 4.4%.",
    geoAdj: { hvac: 0.02, plumbing: 0.02, roofing: -0.01 },
    demand: "The Front Range from Fort Collins to Colorado Springs has grown steadily and attracts active buyers.",
    licensing: {
      hvac: "Colorado has no statewide HVAC license; cities such as Denver license mechanical contractors locally.",
      plumbing: "Plumbers are licensed by the Colorado State Plumbing Board, and plumbing contractors must register with the state.",
      roofing: "There is no state roofing license. Many cities, including Denver, require contractor registration or licensing.",
    },
    tradeNotes: {
      hvac: "Hot summers and cold winters support both cooling and heating service.",
      plumbing: "Growth along the Front Range supports both new construction and service.",
      roofing: "Hail is a major factor, so the storm share of revenue gets close attention.",
    },
  },
];

export function getState(slug: string): StateInfo | undefined {
  return STATES.find((s) => s.slug === slug);
}

export const METRO_OPTIONS = [
  { value: "major", label: "Major metro (1M+ people)", adj: 0.03 },
  { value: "mid", label: "Mid-size city or suburbs", adj: 0 },
  { value: "rural", label: "Small town or rural", adj: -0.06 },
] as const;
