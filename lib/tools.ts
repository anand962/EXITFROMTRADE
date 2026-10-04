/*
 * Math for the standalone tools. Deliberately simple and transparent: these are
 * educational estimates, and each tool page says what is left out.
 */

export interface AfterTaxInputs {
  price: number;
  debtPaidAtClose: number;
  /** Broker, legal and accounting fees as a fraction of price. */
  feeRate: number;
  saleType: "asset" | "stock";
  /** Share of the price allocated to already-depreciated equipment and vehicles (asset sales). */
  equipmentShare: number;
  /** Your tax basis in what you are selling (often small for founders). */
  basis: number;
  federalCapGainsRate: number;
  ordinaryRate: number;
  niit: boolean;
  stateRate: number;
  /** Share of the price paid later (seller note or earnout). */
  deferredShare: number;
}

export interface AfterTaxResult {
  fees: number;
  ordinaryIncome: number;
  capitalGain: number;
  federalTax: number;
  stateTax: number;
  totalTax: number;
  netProceeds: number;
  cashAtClose: number;
  deferred: number;
  effectiveRate: number;
}

export function afterTaxProceeds(i: AfterTaxInputs): AfterTaxResult {
  const price = Math.max(0, i.price);
  const fees = price * clamp01(i.feeRate);
  const amountRealized = price - fees;
  // In an asset sale, depreciated equipment is recaptured as ordinary income (simplified: fully depreciated).
  const ordinaryIncome = i.saleType === "asset" ? Math.min(amountRealized, price * clamp01(i.equipmentShare)) : 0;
  const capitalGain = Math.max(0, amountRealized - ordinaryIncome - Math.max(0, i.basis));
  const federalTax =
    ordinaryIncome * i.ordinaryRate + capitalGain * i.federalCapGainsRate + (i.niit ? capitalGain * 0.038 : 0);
  const stateTax = (ordinaryIncome + capitalGain) * i.stateRate;
  const totalTax = federalTax + stateTax;
  const netProceeds = amountRealized - totalTax - Math.max(0, i.debtPaidAtClose);
  const deferred = price * clamp01(i.deferredShare);
  return {
    fees,
    ordinaryIncome,
    capitalGain,
    federalTax,
    stateTax,
    totalTax,
    netProceeds,
    deferred,
    cashAtClose: netProceeds - deferred,
    effectiveRate: price > 0 ? totalTax / price : 0,
  };
}

export interface RetirementInputs {
  age: number;
  retireAge: number;
  netProceeds: number;
  otherSavings: number;
  monthlySpend: number;
  monthlySocialSecurity: number;
  otherMonthlyIncome: number;
  withdrawalRate: number;
}

export interface RetirementResult {
  investable: number;
  annualFromPortfolio: number;
  annualOtherIncome: number;
  annualNeed: number;
  annualGap: number;
  capitalNeeded: number;
  capitalShortfall: number;
  yearsBeforeMedicare: number;
  onTrack: boolean;
}

export function retirementGap(i: RetirementInputs): RetirementResult {
  const investable = Math.max(0, i.netProceeds) + Math.max(0, i.otherSavings);
  const rate = Math.max(0.01, i.withdrawalRate);
  const annualFromPortfolio = investable * rate;
  const annualOtherIncome = (Math.max(0, i.monthlySocialSecurity) + Math.max(0, i.otherMonthlyIncome)) * 12;
  const annualNeed = Math.max(0, i.monthlySpend) * 12;
  const annualGap = annualNeed - annualFromPortfolio - annualOtherIncome;
  const capitalNeeded = Math.max(0, annualNeed - annualOtherIncome) / rate;
  return {
    investable,
    annualFromPortfolio,
    annualOtherIncome,
    annualNeed,
    annualGap,
    capitalNeeded,
    capitalShortfall: Math.max(0, capitalNeeded - investable),
    yearsBeforeMedicare: Math.max(0, 65 - i.retireAge),
    onTrack: annualGap <= 0,
  };
}

export interface DependenceQuestion {
  id: string;
  text: string;
  /** Points for "yes" (the business depends on you). */
  weight: number;
  fix: string;
}

export const OWNER_DEPENDENCE_QUESTIONS: DependenceQuestion[] = [
  { id: "sells", text: "Do you personally close most sales or estimates?", weight: 15, fix: "Train a salesperson or estimator and step back to reviewing their work." },
  { id: "license", text: "Is the company's contractor license held only by you?", weight: 15, fix: "Get a second person licensed or qualified." },
  { id: "pricing", text: "Are you the only one who knows how to price jobs?", weight: 10, fix: "Write down your pricing and build a price book." },
  { id: "customers", text: "Do your biggest customers call you directly rather than the office?", weight: 10, fix: "Introduce a named staff contact to each major customer." },
  { id: "suppliers", text: "Are supplier terms and relationships in your name only?", weight: 5, fix: "Put supplier accounts in the company name and introduce your manager." },
  { id: "schedule", text: "Do you set the daily schedule or dispatch crews yourself?", weight: 10, fix: "Hand dispatch to an office manager or service manager." },
  { id: "problems", text: "Do field problems usually end up on your phone?", weight: 10, fix: "Name a field lead with authority to solve problems." },
  { id: "books", text: "Are you the only one who understands the finances?", weight: 5, fix: "Have a bookkeeper or controller own monthly reporting." },
  { id: "vacation", text: "Have you gone more than a year without a full week off?", weight: 10, fix: "Take a planned week off and note every call that came to you." },
  { id: "brand", text: "Is the business known mainly by your name or face?", weight: 10, fix: "Build the company brand separately from your personal reputation." },
];

export function ownerDependenceScore(yes: Record<string, boolean>): { score: number; band: "low" | "moderate" | "high"; fixes: string[] } {
  let score = 0;
  const fixes: { w: number; fix: string }[] = [];
  for (const q of OWNER_DEPENDENCE_QUESTIONS) {
    if (yes[q.id]) {
      score += q.weight;
      fixes.push({ w: q.weight, fix: q.fix });
    }
  }
  const band = score >= 60 ? "high" : score >= 30 ? "moderate" : "low";
  return { score, band, fixes: fixes.sort((a, b) => b.w - a.w).map((f) => f.fix) };
}

export interface AddBackCategory {
  id: string;
  label: string;
  hint: string;
}

export const ADD_BACK_CATEGORIES: AddBackCategory[] = [
  { id: "owner_salary", label: "Your salary and payroll taxes", hint: "What the company pays you as wages, if not already counted in owner pay." },
  { id: "owner_benefits", label: "Your health, life insurance and retirement contributions", hint: "Benefits paid for you and your spouse." },
  { id: "vehicles", label: "Personal use of company vehicles", hint: "Vehicles, fuel and insurance for cars or trucks that are not used in the business." },
  { id: "family", label: "Family on payroll above what the job is worth", hint: "The amount above a market wage, or the full amount if they do not work in the business." },
  { id: "one_off", label: "One-off costs", hint: "Lawsuit settlements, a move, an unusual repair, a failed project or a one-time marketing push." },
  { id: "personal", label: "Personal expenses paid by the company", hint: "Phone, travel, meals, club memberships or home costs." },
  { id: "rent", label: "Rent above market paid to yourself", hint: "If you own the building and charge the company more than market rent." },
  { id: "interest_dep", label: "Interest, depreciation and amortization", hint: "From your P&L. A buyer finances and depreciates the business their own way." },
];

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}
