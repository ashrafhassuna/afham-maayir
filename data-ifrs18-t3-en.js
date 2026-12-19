/* IFRS18 — English mirror of data-ifrs18-t3.js */
window.IFRS18_EN = window.IFRS18_EN || { topics: [], exam: null };

window.IFRS18_EN.topics[6] = {
 "id": "t7",
 "n": 7,
 "title": "Statement of financial position",
 "hook": "Current and non-current: the rule that decides every line",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "Assets and liabilities are classified current and non-current, unless a liquidity presentation is more useful.",
   "Current: realised or settled within the operating cycle or 12 months.",
   "Deferred tax assets and liabilities are not classified as current."
  ]
 },
 "paras": [
  "IFRS 18.96",
  "IFRS 18.99",
  "IFRS 18.102"
 ],
 "explain": [
  "The rule: present current and non-current assets separately, and current and non-current liabilities separately. The only exception is when presenting assets and liabilities in order of liquidity gives a more useful picture, as for banks; then you present by liquidity and disclose the amounts expected to be recovered or settled more than 12 months after the reporting period.",
  "An asset is current when the entity expects to realise or consume it in its normal operating cycle, holds it mainly for trading, expects to realise it within 12 months, or it is cash or a cash equivalent without restriction. A liability is current on the same logic: settled within the operating cycle, due within 12 months, or no right to defer settlement beyond 12 months.",
  "One detail that is often missed: deferred tax assets and liabilities are not classified as current, even when they are expected to reverse soon.",
  "And when a single line combines amounts due within and beyond 12 months, disclose the amount beyond 12 months for each such line."
 ],
 "explainHeads": [
  "The rule and its exception",
  "What makes an item current",
  "Deferred tax",
  "Disclosing the long part"
 ],
 "reality": {
  "problems": [
   {
    "t": "Anything collected within a year is current",
    "b": "An operating cycle can be longer than a year, as in contracting. The standard says the operating cycle or 12 months, whichever is longer."
   },
   {
    "t": "Deferred tax treated as current",
    "b": "It is neither current nor non-current; it is presented in its own line under the standard."
   }
  ],
  "judgements": [
   {
    "t": "A loan renewed annually",
    "b": "If you hold an unconditional right to defer settlement beyond 12 months at the reporting date, it is non-current. Intention alone is not enough."
   }
  ],
  "mismatches": [
   {
    "t": "Liquidity presentation for an ordinary trading company",
    "b": "The exception serves banks and entities where liquidity is more useful. A trading company presents current and non-current."
   }
  ]
 },
 "quiz": {
  "theory": [
   {
    "q": "A deferred tax asset is:",
    "opts": [
     "Current",
     "Non-current",
     "Not classified as current or non-current",
     "Management choice"
    ],
    "a": 2,
    "ref": "IFRS 18.98",
    "why": "The standard prohibits classifying it as current; it is presented separately."
   },
   {
    "q": "An operating cycle of 18 months. Inventory expected to sell in 15 months is:",
    "opts": [
     "Non-current because it exceeds 12 months",
     "Current because the operating cycle is 18 months",
     "Always non-current",
     "By liquidity"
    ],
    "a": 1,
    "ref": "IFRS 18.99",
    "why": "Current is set by the operating cycle or 12 months, whichever is longer."
   },
   {
    "q": "A loan due in 3 years with an unconditional right to defer, but an intention to repay within a year:",
    "opts": [
     "Current because of the intention",
     "Non-current because the right is unconditional",
     "Always current",
     "Split"
    ],
    "a": 1,
    "ref": "IFRS 18.102",
    "why": "The unconditional right to defer governs, not the intention."
   },
   {
    "q": "A bank presents assets by liquidity. It must:",
    "opts": [
     "Disclose the amount beyond 12 months for each line",
     "Nothing",
     "Also present current and non-current",
     "Get consent"
    ],
    "a": 0,
    "ref": "IFRS 18.97",
    "why": "A liquidity presentation is permitted with disclosure of amounts beyond 12 months."
   },
   {
    "q": "One line combines amounts due within and beyond 12 months:",
    "opts": [
     "No disclosure",
     "Disclose the amount beyond 12 months",
     "Must be split on the face",
     "Remove it"
    ],
    "a": 1,
    "ref": "IFRS 18.97",
    "why": "Disclosure of the long-dated portion is required for each such line."
   }
  ]
 },
 "calc": {
  "title": "The statement of financial position in one view",
  "rows": [
   [
    "1) Current assets",
    "300,000"
   ],
   [
    "2) Non-current assets",
    "700,000"
   ],
   [
    "3) Total assets = 300,000 + 700,000",
    "1,000,000"
   ],
   [
    "4) Current liabilities",
    "200,000"
   ],
   [
    "5) Non-current liabilities",
    "300,000"
   ],
   [
    "6) Total liabilities = 200,000 + 300,000",
    "500,000"
   ],
   [
    "7) Equity = 1,000,000 − 500,000",
    "500,000"
   ]
  ],
  "total": [
   "Total assets",
   "1,000,000"
  ]
 }
};

window.IFRS18_EN.topics[7] = {
 "id": "t8",
 "n": 8,
 "title": "Statement of changes in equity",
 "hook": "Every movement in equity, and whose it is",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "Total comprehensive income for each component, split between owners and non-controlling interests.",
   "The effect of retrospective application under IAS 8.",
   "A reconciliation from opening to closing: profit, comprehensive income, and transactions with owners."
  ]
 },
 "paras": [
  "IFRS 18.107"
 ],
 "explain": [
  "The statement starts from the opening balance of each component of equity (share capital, share premium, reserves, retained earnings) and reconciles to the closing balance through every movement.",
  "Movements are of three kinds: profit or loss, other comprehensive income, and transactions with owners in their capacity as owners, such as distributions, share issues and buybacks. Transactions with owners are presented separately from profit, because they are not the result of trading.",
  "Where a policy is applied retrospectively or an error corrected under IAS 8, the effect is presented for each component. And a change in ownership interest in a subsidiary without losing control is presented as a transaction with owners, not as a gain."
 ],
 "explainHeads": [
  "Opening to closing",
  "Three kinds of movement",
  "Retrospective application and ownership changes"
 ],
 "reality": {
  "problems": [
   {
    "t": "Distributions recorded as an expense",
    "b": "Distributions to owners are not an expense in profit or loss. They are presented in the statement of changes in equity as transactions with owners."
   },
   {
    "t": "A change in a subsidiary stake recorded as a gain",
    "b": "Without loss of control it is presented in equity, not in profit."
   }
  ],
  "judgements": [
   {
    "t": "Selling part of a subsidiary while keeping control",
    "b": "The difference is not a gain; it is a movement between owners and non-controlling interests, presented in equity."
   }
  ],
  "mismatches": [
   {
    "t": "\"Equity\" means \"share capital\"",
    "b": "Equity is every component: capital, share premium, reserves, retained earnings and accumulated comprehensive income."
   }
  ]
 },
 "quiz": {
  "theory": [
   {
    "q": "Dividends to owners are:",
    "opts": [
     "An expense in profit or loss",
     "A transaction with owners in the statement of changes in equity",
     "Other comprehensive income",
     "A note only"
    ],
    "a": 1,
    "ref": "IFRS 18.107",
    "why": "Dividends are not an expense; they are presented as transactions with owners."
   },
   {
    "q": "Selling part of a subsidiary while keeping control:",
    "opts": [
     "A gain in profit or loss",
     "A transaction with owners in equity",
     "Other comprehensive income",
     "An expense"
    ],
    "a": 1,
    "ref": "IFRS 18.107",
    "why": "Without losing control the difference is presented in equity, not profit."
   },
   {
    "q": "A retrospective correction of a material error is presented:",
    "opts": [
     "In profit",
     "For each component of equity in the statement",
     "Notes only",
     "In assets"
    ],
    "a": 1,
    "ref": "IFRS 18.107",
    "why": "The effect of retrospective application is presented for each component of equity."
   },
   {
    "q": "The statement starts from:",
    "opts": [
     "Profit",
     "The opening balance of each component of equity",
     "Total assets",
     "Distributions"
    ],
    "a": 1,
    "ref": "IFRS 18.107",
    "why": "It reconciles the opening balance of each component to the closing balance."
   },
   {
    "q": "Treasury shares bought back are:",
    "opts": [
     "An expense",
     "A transaction with owners in equity",
     "Other comprehensive income",
     "An asset"
    ],
    "a": 1,
    "ref": "IFRS 18.107",
    "why": "A buyback is a transaction with owners in their capacity as owners."
   }
  ]
 },
 "calc": {
  "title": "Changes in equity",
  "rows": [
   [
    "1) Opening balance",
    "400,000"
   ],
   [
    "2) Profit",
    "160,000"
   ],
   [
    "3) Other comprehensive income",
    "10,000"
   ],
   [
    "4) Distributions to owners",
    "− 50,000"
   ],
   [
    "5) Shares issued",
    "80,000"
   ],
   [
    "6) Closing balance = 400,000 + 160,000 + 10,000 − 50,000 + 80,000",
    "600,000"
   ]
  ],
  "total": [
   "Closing balance",
   "600,000"
  ]
 }
};

window.IFRS18_EN.topics[8] = {
 "id": "t9",
 "n": 9,
 "title": "Notes",
 "hook": "The notes are not an appendix: they are part of the statements",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "The basis of preparation and material accounting policies.",
   "Everything the standards require that is not presented, and anything needed to understand the statements.",
   "Management-defined performance measures, disclosed with a reconciliation."
  ]
 },
 "paras": [
  "IFRS 18.113",
  "IFRS 18.114",
  "IFRS 18.117"
 ],
 "explain": [
  "The notes contain three things: the basis of preparation and material accounting policies, all information the standards require that is not presented in the statements, and any other information necessary to understand them.",
  "Order matters: notes are presented systematically, and each item in the statements carries a cross-reference to the note that relates to it. Where an amount in the notes is included in more than one line item, the note says which.",
  "The standard's biggest addition: management-defined performance measures. Any subtotal management uses in communications outside the financial statements, such as \"adjusted operating profit\", must be disclosed with its definition, a reconciliation to the nearest specified subtotal, why it is useful, and the tax and non-controlling interest effect where relevant.",
  "The governing rule: disclosure is not a place to hide a material fact among many words. Immaterial information is removed; material information is presented clearly."
 ],
 "explainHeads": [
  "Three parts of the notes",
  "Order and cross-referencing",
  "Management-defined measures (MPMs)",
  "Disclosure is not padding"
 ],
 "reality": {
  "problems": [
   {
    "t": "A management measure presented without a reconciliation",
    "b": "If you use an \"adjusted profit\" with investors, define it and reconcile it to the nearest specified subtotal. Without that the number misleads."
   },
   {
    "t": "Long, repetitive notes",
    "b": "Better disclosure is not longer disclosure. Repetition hides what matters, and the standard asks for systematic order and cross-references."
   }
  ],
  "judgements": [
   {
    "t": "Is this accounting policy material?",
    "b": "Not every policy is material. It is material if changing it would change the number or the judgement. The rest is condensed into brief disclosure."
   }
  ],
  "mismatches": [
   {
    "t": "An MPM is a prohibited non-GAAP measure",
    "b": "It is permitted, with a definition, a reconciliation and the reason. What is prohibited is presenting it unexplained."
   }
  ]
 },
 "quiz": {
  "theory": [
   {
    "q": "An \"adjusted operating profit\" used with investors must be:",
    "opts": [
     "Removed",
     "Disclosed with a definition and a reconciliation to the nearest specified subtotal, and the reason",
     "Presented at the top of the statement",
     "Computed under the standard"
    ],
    "a": 1,
    "ref": "IFRS 18.117",
    "why": "An MPM is disclosed with its definition, reconciliation and why it is useful, plus the tax and NCI effect."
   },
   {
    "q": "The notes must include:",
    "opts": [
     "Only the statement figures",
     "The basis of preparation, material policies, and what the standards require",
     "Management opinion",
     "Nothing is required"
    ],
    "a": 1,
    "ref": "IFRS 18.113",
    "why": "Three parts: basis and policies, everything required and not presented, and anything needed to understand the statements."
   },
   {
    "q": "Each item in the statements must:",
    "opts": [
     "Be repeated in the notes",
     "Carry a cross-reference to its note",
     "Be removed",
     "Be aggregated"
    ],
    "a": 1,
    "ref": "IFRS 18.114",
    "why": "The standard requires a systematic order and a cross-reference for each item."
   },
   {
    "q": "Immaterial information in the notes:",
    "opts": [
     "Kept for safety",
     "Removed so it does not obscure what matters",
     "Put at the end",
     "Repeated"
    ],
    "a": 1,
    "ref": "IFRS 18.114",
    "why": "Padding hides what matters; disclosure is not a place for volume."
   },
   {
    "q": "An amount in the notes included in more than one line item:",
    "opts": [
     "Repeated",
     "The note must say which line item it is included in",
     "Removed",
     "Allocated"
    ],
    "a": 1,
    "ref": "IFRS 18.114",
    "why": "The standard requires identifying the line item or items in which the amount is included."
   }
  ]
 }
};
