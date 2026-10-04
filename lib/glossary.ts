export interface Term {
  term: string;
  slug: string;
  definition: string;
}

export const GLOSSARY: Term[] = [
  { term: "Add-backs", slug: "add-backs", definition: "Expenses in your books that a new owner would not have, such as personal vehicles, family members paid above market, or one-off costs. They are added back to profit to show what the business really earns." },
  { term: "Adjusted EBITDA", slug: "adjusted-ebitda", definition: "Earnings before interest, taxes, depreciation and amortization, with one-off items added back and a market-rate salary for a manager to replace the owner. Used for larger businesses." },
  { term: "Asset sale", slug: "asset-sale", definition: "A sale where the buyer buys the business's assets (equipment, customer list, brand, goodwill) rather than the company itself. The most common structure for small trades businesses." },
  { term: "Due diligence", slug: "due-diligence", definition: "The buyer's investigation of your business after signing an LOI, covering financials, licenses, contracts, employees and more." },
  { term: "Earnout", slug: "earnout", definition: "Part of the purchase price paid later only if the business hits agreed targets after the sale." },
  { term: "EBITDA", slug: "ebitda", definition: "Earnings before interest, taxes, depreciation and amortization. A measure of operating profit used by larger buyers." },
  { term: "ESOP", slug: "esop", definition: "Employee Stock Ownership Plan. A retirement plan that buys the owner's shares on behalf of employees." },
  { term: "Goodwill", slug: "goodwill", definition: "The value of the business above its physical assets: reputation, customer relationships, brand and phone number." },
  { term: "LOI (Letter of Intent)", slug: "loi", definition: "A short document setting out the main terms of a proposed deal, including price and structure. Usually non-binding except for exclusivity and confidentiality." },
  { term: "Multiple", slug: "multiple", definition: "The number a buyer multiplies your earnings (SDE or EBITDA) by to arrive at a price. A 3x SDE multiple on $500K of SDE is $1.5M." },
  { term: "Platform and add-on", slug: "platform-add-on", definition: "In private equity roll-ups, the platform is the first larger company bought in a region; add-ons are smaller companies bought and merged into it." },
  { term: "Qualifier", slug: "qualifier", definition: "The licensed individual whose license allows a contracting company to operate in many states. If the qualifier leaves, the company may need a replacement." },
  { term: "Quality of Earnings (QoE)", slug: "qoe", definition: "A report by an accounting firm testing whether a business's profit and add-backs are accurate and repeatable." },
  { term: "Rollover equity", slug: "rollover-equity", definition: "A share of the sale value the seller reinvests in the buyer's company instead of taking cash, common in private equity deals." },
  { term: "SBA 7(a) loan", slug: "sba-7a", definition: "A government-guaranteed bank loan often used by individual buyers to purchase small businesses, currently up to $5 million." },
  { term: "SDE (Seller's Discretionary Earnings)", slug: "sde", definition: "Pre-tax profit plus the owner's pay and benefits, interest, depreciation, and add-backs. The total benefit to one owner-operator. Used for smaller businesses." },
  { term: "Seller note", slug: "seller-note", definition: "Part of the purchase price the seller lends to the buyer, repaid over time with interest." },
  { term: "Stock sale", slug: "stock-sale", definition: "A sale of the ownership of the company itself, including its history and liabilities." },
  { term: "Working capital peg", slug: "working-capital-peg", definition: "The agreed level of working capital (mainly receivables minus payables) that must be left in the business at closing. Falling short reduces the price." },
];
