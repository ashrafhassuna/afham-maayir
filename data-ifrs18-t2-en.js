/* IFRS18 — English mirror of data-ifrs18-t2.js */
window.IFRS18_EN = window.IFRS18_EN || { topics: [], exam: null };

window.IFRS18_EN.topics[3] = {
 "id": "t4",
 "n": 4,
 "title": "Aggregation and disaggregation",
 "hook": "How to group items without hiding something material",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "Aggregate items that share a nature or function.",
   "Separate what differs, and never bury a material item among small ones.",
   "Do not offset assets against liabilities or income against expenses unless a standard permits."
  ]
 },
 "paras": [
  "IFRS 18.41",
  "IFRS 18.44",
  "IFRS 18.45"
 ],
 "explain": [
  "The rule: items that share a nature or function are aggregated into one line; items that differ are separated. The aim is that a reader sees the picture without drowning in detail or having something hidden.",
  "The real risk is aggregation that obscures. A large material item buried among small aggregated ones will not be seen. The standard prohibits that explicitly.",
  "Offsetting: you may not offset an asset against a liability, or income against an expense, unless another standard requires or permits it. Assets and liabilities are presented separately, and so are income and expenses.",
  "One thing is not offsetting at all: measuring an asset net of a valuation allowance, such as an inventory write-down allowance or an expected credit loss allowance. That is measuring the asset at its net amount, not offsetting, and the distinction matters in practice."
 ],
 "explainHeads": [
  "The principle",
  "Aggregation that obscures",
  "Offsetting, with its exception",
  "Net measurement is not offsetting"
 ],
 "reality": {
  "problems": [
   {
    "t": "Every expense in one \"other expenses\" line",
    "b": "A large \"other expenses\" line is the first hiding place for a material item. If the amount is material, present it separately or break it out in the notes."
   },
   {
    "t": "Offsetting receivables against payables",
    "b": "Not permitted unless there is a legal right of set-off and an intention to settle net. Otherwise present them separately."
   }
  ],
  "judgements": [
   {
    "t": "Inventory shown net of a write-down allowance",
    "b": "That is not offsetting. Net measurement of an asset is permitted and normal; offsetting an asset against a liability is what is prohibited."
   }
  ],
  "mismatches": [
   {
    "t": "\"Aggregated\" means \"abbreviated\"",
    "b": "Aggregation is not abbreviation. An item of a different nature is not merged with others even when small, because the information is lost."
   }
  ]
 },
 "quiz": {
  "theory": [
   {
    "q": "A company lumps every non-production cost into a large \"other expenses\" line. That is:",
    "opts": [
     "Always permitted",
     "Prohibited when it obscures a material item",
     "Required",
     "Permitted below 10%"
    ],
    "a": 1,
    "ref": "IFRS 18.41",
    "why": "Aggregation that obscures a material item is prohibited; a material amount is broken out."
   },
   {
    "q": "Offsetting an asset against a liability:",
    "opts": [
     "Permitted",
     "Prohibited unless a standard requires or permits it",
     "Permitted with the same counterparty",
     "Permitted in consolidated statements"
    ],
    "a": 1,
    "ref": "IFRS 18.44",
    "why": "Offsetting is prohibited unless a standard requires or permits it."
   },
   {
    "q": "Inventory shown net of its write-down allowance:",
    "opts": [
     "Prohibited offsetting",
     "Net measurement of the asset, and permitted",
     "Must be gross",
     "Not allowed under IFRS"
    ],
    "a": 1,
    "ref": "IFRS 18.45",
    "why": "The standard says net measurement of an asset is not offsetting."
   },
   {
    "q": "Two items of different nature, small in total. Aggregation:",
    "opts": [
     "Permitted because small",
     "Prohibited because the nature differs",
     "Required",
     "Management choice"
    ],
    "a": 1,
    "ref": "IFRS 18.41",
    "why": "Aggregation is for items sharing a nature or function; different items are separated."
   },
   {
    "q": "A legal right of set-off and an intention to settle net:",
    "opts": [
     "Still prohibited",
     "Offsetting may be permitted where a standard allows it",
     "Must be gross",
     "Disclose only"
    ],
    "a": 1,
    "ref": "IFRS 18.44",
    "why": "The exception applies with a legal right and intention to settle net, where a standard permits it."
   }
  ]
 }
};

window.IFRS18_EN.topics[4] = {
 "id": "t5",
 "n": 5,
 "title": "Statement of profit or loss",
 "hook": "Five categories, three subtotals, every item in its place",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "Every item of income and expense goes into one of five categories: operating, investing, financing, income taxes, discontinued operations.",
   "Three mandatory subtotals: operating profit, profit before financing and income taxes, profit.",
   "Any measure management defines is disclosed in detail."
  ]
 },
 "paras": [
  "IFRS 18.46",
  "IFRS 18.47",
  "IFRS 18.69"
 ],
 "explain": [
  "First rule: every item of income and expense for the period is presented in the statement of profit or loss, unless another standard requires or permits otherwise (as with items of other comprehensive income). There is no route for \"exceptional items\" outside the statement.",
  "The second rule is the heart of the standard: every item goes into one of five categories: operating, investing, financing, income taxes, and discontinued operations.",
  "Operating: every item that is not investing, financing or tax. It is the default category, and it holds revenue, cost of sales and administrative and selling expenses.",
  "Investing: income and expenses from investment assets, such as interest on deposits, dividends, and gains on selling investments. There is an important exception: if investing is a main business activity (a bank or a leasing company, say), the item goes to operating, not investing.",
  "Financing: interest expense on borrowings and liabilities, and any income or expense from financing arrangements. The same exception works in reverse: a financing company puts interest in operating.",
  "Income taxes: the income tax expense in its own category. Discontinued operations: the result of a discontinued operation, in its own category too.",
  "The three mandatory subtotals: operating profit (every item in the operating category), profit before financing and income taxes (operating profit plus investing), and profit. None of the three is optional.",
  "Finally: the allocation of profit to non-controlling interests and to owners, and any performance measure management uses in communications outside the statements (an MPM) must be disclosed in the notes with a reconciliation to the nearest specified subtotal."
 ],
 "explainHeads": [
  "Every item in the statement",
  "Five categories",
  "Operating: the default",
  "Investing and the main-business exception",
  "Financing",
  "Income taxes and discontinued operations",
  "The mandatory subtotals",
  "Allocation and management measures"
 ],
 "reality": {
  "problems": [
   {
    "t": "Interest placed in operating because it is \"part of the business\"",
    "b": "The rule puts interest on borrowings in financing. Put it in operating and your operating profit is no longer comparable with another company's."
   },
   {
    "t": "\"Exceptional\" items outside the statement",
    "b": "The standard leaves no door to exclude items without a requirement in another standard. An unusual item stays in its category, and may be disclosed in the notes."
   }
  ],
  "judgements": [
   {
    "t": "A leasing company: is its interest operating or financing?",
    "b": "If leasing is its main business, the interest goes to operating. Determine the main business activity before classifying."
   }
  ],
  "mismatches": [
   {
    "t": "The old operating profit equals the new one",
    "b": "Not necessarily. The definition is now fixed, so the number can differ from what the company reported before."
   }
  ]
 },
 "quiz": {
  "theory": [
   {
    "q": "Interest expense on a manufacturer's borrowings goes to:",
    "opts": [
     "Operating",
     "Investing",
     "Financing",
     "Income taxes"
    ],
    "a": 2,
    "ref": "IFRS 18.59",
    "why": "Interest on liabilities is financing, unless financing is a main business activity."
   },
   {
    "q": "A bank measures its interest. It goes to:",
    "opts": [
     "Financing",
     "Operating, because it is a main business activity",
     "Investing",
     "Outside the statement"
    ],
    "a": 1,
    "ref": "IFRS 18.49",
    "why": "Entities with financing as a main business activity classify that interest in operating."
   },
   {
    "q": "How many mandatory subtotals?",
    "opts": [
     "2",
     "3",
     "4",
     "None"
    ],
    "a": 1,
    "ref": "IFRS 18.69",
    "why": "Operating profit, profit before financing and income taxes, and profit."
   },
   {
    "q": "An unusual item, such as fire compensation:",
    "opts": [
     "Removed from the statement",
     "Presented in its category, and may be disclosed",
     "Presented in equity",
     "Allocated"
    ],
    "a": 1,
    "ref": "IFRS 18.46",
    "why": "There are no exceptional items outside the statement; the item stays in its category."
   },
   {
    "q": "Operating profit equals:",
    "opts": [
     "All revenue less all expenses",
     "Every item in the operating category",
     "Profit before tax",
     "Revenue less cost of sales"
    ],
    "a": 1,
    "ref": "IFRS 18.70",
    "why": "Operating profit comprises all income and expenses classified in the operating category."
   }
  ]
 },
 "calc": {
  "title": "The statement of profit or loss in the new shape",
  "rows": [
   [
    "1) Operating revenue",
    "1,000,000"
   ],
   [
    "2) Cost of sales",
    "− 600,000"
   ],
   [
    "3) Selling and administrative expenses",
    "− 150,000"
   ],
   [
    "4) Operating profit = 1,000,000 − 600,000 − 150,000",
    "250,000"
   ],
   [
    "5) Investment income (investing category)",
    "20,000"
   ],
   [
    "6) Finance costs (financing category)",
    "− 70,000"
   ],
   [
    "7) Profit before tax = 250,000 + 20,000 − 70,000",
    "200,000"
   ],
   [
    "8) Income tax expense",
    "− 40,000"
   ],
   [
    "9) Profit = 200,000 − 40,000",
    "160,000"
   ]
  ],
  "total": [
   "Profit attributable to owners",
   "160,000"
  ]
 }
};

window.IFRS18_EN.topics[5] = {
 "id": "t6",
 "n": 6,
 "title": "Statement presenting comprehensive income",
 "hook": "Profit plus the items that never pass through profit or loss",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "The statement starts from profit and adds other comprehensive income.",
   "OCI splits in two: items that will be reclassified to profit later, and items that will not.",
   "Tax on each item is presented with it."
  ]
 },
 "paras": [
  "IFRS 18.86",
  "IFRS 18.88"
 ],
 "explain": [
  "The statement presents three totals: profit or loss (from the statement of profit or loss), other comprehensive income, and total comprehensive income, which is the sum of the two.",
  "Other comprehensive income splits into two mandatory categories: items that will be reclassified to profit or loss when specific conditions are met (translation differences, cash flow hedges), and items that will not be reclassified (remeasurements of a pension plan, revaluation gains on property). The split matters because it tells an investor what may enter profit in future.",
  "Total comprehensive income is allocated between non-controlling interests and owners, as with profit. Any reclassification adjustment is presented with the item it belongs to, so it is not counted twice."
 ],
 "explainHeads": [
  "Three totals",
  "Two categories of OCI",
  "Reclassification and allocation"
 ],
 "reality": {
  "problems": [
   {
    "t": "Mixing comprehensive income into profit",
    "b": "A revaluation of property or a pension remeasurement does not pass through profit or loss. Put it there and profit is inflated."
   },
   {
    "t": "Omitting the \"will be reclassified\" split",
    "b": "The split is mandatory and not cosmetic: it tells an investor what will move into profit later."
   }
  ],
  "judgements": [
   {
    "t": "Will this item be reclassified or not?",
    "b": "Not management's choice: the standard governing the item (IAS 21 or IFRS 9, say) decides."
   }
  ],
  "mismatches": [
   {
    "t": "\"Total comprehensive income\" means \"profit\"",
    "b": "Profit is part of it. Total comprehensive income = profit + other comprehensive income."
   }
  ]
 },
 "quiz": {
  "theory": [
   {
    "q": "A pension remeasurement is presented:",
    "opts": [
     "In profit or loss",
     "In OCI, in the category that will not be reclassified",
     "Directly in equity",
     "In the notes"
    ],
    "a": 1,
    "ref": "IFRS 18.88",
    "why": "Pension remeasurements are never reclassified to profit."
   },
   {
    "q": "Total comprehensive income equals:",
    "opts": [
     "Profit",
     "Profit plus other comprehensive income",
     "Revenue less expenses",
     "Net assets"
    ],
    "a": 1,
    "ref": "IFRS 18.86",
    "why": "It is the total of profit or loss and other comprehensive income."
   },
   {
    "q": "Translation differences that will be reclassified when conditions are met go to:",
    "opts": [
     "The \"will be reclassified\" category",
     "The \"will not be reclassified\" category",
     "Profit or loss",
     "Equity directly"
    ],
    "a": 0,
    "ref": "IFRS 18.88",
    "why": "The split is mandatory and based on whether the item will be reclassified."
   },
   {
    "q": "Allocating total comprehensive income to non-controlling interests:",
    "opts": [
     "Not required",
     "Required, as with profit",
     "Notes only",
     "Equity"
    ],
    "a": 1,
    "ref": "IFRS 18.87",
    "why": "The standard requires allocation of total comprehensive income to NCI and owners."
   },
   {
    "q": "A reclassification adjustment is presented:",
    "opts": [
     "With the item it relates to",
     "In a separate line at the end",
     "In the notes only",
     "Not presented"
    ],
    "a": 0,
    "ref": "IFRS 18.90",
    "why": "It is presented with the related component so it is not counted twice."
   }
  ]
 }
};
