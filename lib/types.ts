export type TradeSlug = "hvac" | "plumbing" | "roofing";

/** Readiness score components and their weights (sum = 100). */
export const READINESS_WEIGHTS = {
  ownerDependence: 25,
  financials: 20,
  team: 20,
  recurring: 15,
  concentration: 10,
  processes: 10,
} as const;
export type ReadinessComponent = keyof typeof READINESS_WEIGHTS;

export interface Option {
  value: string;
  label: string;
  /** Adjustment to the multiple, as a fraction (0.05 = +5%). Estimates, see /methodology. */
  adj?: number;
  /** Contribution to readiness components, 0 (worst) to 1 (best). */
  readiness?: Partial<Record<ReadinessComponent, number>>;
  /** Shown as a warning in the report when this option is picked. */
  redFlag?: string;
}

export type Answers = Record<string, string | number | undefined>;

export interface Question {
  id: string;
  tier: "B" | "C";
  text: string;
  /** One line, shown to the owner: why we ask. */
  why: string;
  options: Option[];
  /** Driver slug this question feeds. */
  driver: string;
  /** Short action shown in the "fixes" list when the answer is not the best one. */
  fix?: string;
  /** Tier C only: human-readable trigger and the rule itself. */
  trigger?: string;
  when?: (a: Answers, ctx: TriggerContext) => boolean;
}

export interface TriggerContext {
  sdeMargin: number | null;
  revenueTrend: number | null;
}

export interface Driver {
  slug: string;
  name: string;
  summary: string;
  whyBuyersCare: string;
  goodLooksLike: string[];
  howToImprove: string[];
  /** Plain-English, labelled estimate of the effect on the multiple. */
  impact: string;
  buyerNotes: string;
}

export interface MultipleRange {
  low: number;
  mid: number;
  high: number;
}

export interface BuyerType {
  name: string;
  typicalSize: string;
  wants: string;
  pays: string;
  watchOut: string;
}

export interface Trade {
  slug: TradeSlug;
  name: string;
  /** e.g. "HVAC company", "plumbing company" */
  noun: string;
  ownerNoun: string;
  tagline: string;
  intro: string;
  /** SDE basis (smaller businesses) and EBITDA basis by revenue band. Estimates. */
  multiples: {
    sde: MultipleRange;
    ebitdaMid: MultipleRange; // $5M to $10M revenue
    ebitdaLarge: MultipleRange; // $10M+ revenue
  };
  /** Market-rate salary for a general manager who replaces the owner. */
  managerSalary: number;
  /** Typical SDE margin range used for consistency checks. */
  normalSdeMargin: [number, number];
  drivers: Driver[];
  questions: Question[];
  followUps: Question[];
  buyers: BuyerType[];
  marketNotes: string[];
  addBackExamples: string[];
}
