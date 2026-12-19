/* IFRS 18 — English mirror of data-ifrs18-t1.js */
window.IFRS18_EN = window.IFRS18_EN || { topics: [], exam: null };

window.IFRS18_EN.topics[0] = {
 "id": "t1",
 "n": 1,
 "title": "Objective",
 "hook": "A new standard for the shape of the statements: what actually changed",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "This standard governs presentation and disclosure, not measurement.",
   "It replaces IAS 1 and adds mandatory categories and subtotals in the statement of profit or loss.",
   "The practical addition: disclosure of the measures management itself uses."
  ]
 },
 "paras": [
  "IFRS 18.1"
 ],
 "explain": [
  "This standard does not measure anything new. It governs two things: how you present the statements, and what you disclose. Measurement itself (when revenue is recognised, how an asset is measured) stays in its own standards: IFRS 15 for revenue, IAS 16 for property, and so on.",
  "The problem it solves: under old IAS 1, the statement of profit or loss left wide freedom in ordering. One company reports \"operating profit\", another with the same business puts interest inside operating, and the numbers cannot be compared. Investors did the adjusting themselves.",
  "The fix: mandatory classification of every item of income and expense into one of five categories, three mandatory subtotals, and detailed disclosure of any measure management defines itself. Two companies in the same sector now produce comparable statements.",
  "Separate what is new from what is not. The four statements, going concern, accrual, materiality, comparatives: all of that was in IAS 1 and is unchanged. What is new: the five categories, the three subtotals, disclosure of management measures, and clearer rules on aggregation and disaggregation.",
  "The comparison that repeats through the explanation: IAS 1 = \"present the statements, the order is your call\". IFRS 18 = \"present the statements, put every item in its category, these subtotals are mandatory, and any number of your own is explained\". Same overall shape, a clearer rule."
 ],
 "explainHeads": [
  "A presentation standard, not a measurement one",
  "The problem it solves",
  "The fix in three things",
  "New and old: what actually changed",
  "Old and new in one line"
 ],
 "reality": {
  "problems": [
   {
    "t": "Treated as a measurement standard",
    "b": "It does not change the revenue figure or the value of an asset. If a number changed and you called it \"applying IFRS 18\", something else was wrong. What changes is where the number sits and how it is disclosed."
   },
   {
    "t": "Assuming everything is new",
    "b": "Most of IAS 1 carries forward unchanged. What changes is the categories, the subtotals and the disclosure of management measures. Rewriting every policy from scratch costs time and adds risk."
   }
  ],
  "judgements": [
   {
    "t": "A company with two different businesses",
    "b": "Classification follows the entity's main business activity, not the item's appearance. Interest on a loan can be financing for a manufacturer and operating for a bank. Determine the main business activity first."
   }
  ],
  "mismatches": [
   {
    "t": "Confusing old and new \"operating profit\"",
    "b": "Before, each company computed it its own way. Now it has a fixed definition: every item in the operating category. The number can differ from what the company used to report."
   }
  ],
  "odoo": "In Odoo, the shape of the P&L comes from Accounting → Configuration → Settings and the chart of accounts and reports. Review each account's classification before the first statement in the new shape."
 },
 "quiz": {
  "theory": [
   {
    "q": "What does this standard govern?",
    "opts": [
     "Measurement of revenue",
     "Presentation and disclosure in the financial statements",
     "Measurement of property, plant and equipment",
     "Recognition of liabilities"
    ],
    "a": 1,
    "ref": "IFRS 18.1",
    "why": "IFRS 18 is a presentation and disclosure standard. Measurement sits in standards such as IFRS 15 and IAS 16."
   },
   {
    "q": "Which standard does it replace?",
    "opts": [
     "IAS 7",
     "IAS 8",
     "IAS 1",
     "IAS 16"
    ],
    "a": 2,
    "ref": "IFRS 18.1",
    "why": "IFRS 18 supersedes IAS 1 Presentation of Financial Statements. IAS 7 covers cash flows and IAS 8 policies."
   }
  ]
 }
};

window.IFRS18_EN.topics[1] = {
 "id": "t2",
 "n": 2,
 "title": "Scope",
 "hook": "Who applies it, and what falls outside",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "It applies to all general purpose financial statements prepared under IFRS.",
   "It applies to separate and to consolidated statements.",
   "The cash flow statement keeps its detail in IAS 7, but the general requirements here apply to it too."
  ]
 },
 "paras": [
  "IFRS 18.2",
  "IFRS 18.3"
 ],
 "explain": [
  "The standard applies to all general purpose financial statements prepared in accordance with IFRS: the statements published for investors and other stakeholders, not internal reports and not statements prepared on another accounting basis.",
  "It applies to every entity, small or large, standalone or a group. In consolidated statements the rules apply to the group as a whole; in separate statements they apply to the parent alone.",
  "The cash flow statement keeps its detailed requirements in IAS 7, but the general requirements in this standard, such as fair presentation, going concern, materiality, aggregation and disaggregation, apply to it as well. It is not wholly outside the standard."
 ],
 "explainHeads": [
  "General purpose statements",
  "Separate or consolidated",
  "And cash flows?"
 ],
 "reality": {
  "problems": [
   {
    "t": "Applying it to internal reports",
    "b": "The standard is for published general purpose statements. Internal management reports keep the shape the company chooses."
   },
   {
    "t": "Believing cash flows are outside the standard",
    "b": "The detail is in IAS 7, but the general requirements (fair presentation, materiality, aggregation) apply from IFRS 18."
   }
  ],
  "judgements": [
   {
    "t": "Statements prepared on a tax basis",
    "b": "If they are not prepared under IFRS, the standard does not apply. Establish the basis before applying any presentation rule."
   }
  ],
  "mismatches": [
   {
    "t": "\"General purpose\" means \"published\"",
    "b": "General purpose describes the intended users (investors, lenders), not merely that the statements were printed somewhere."
   }
  ],
  "odoo": "Nothing in Odoo configures the scope itself; what matters is that the reports you give investors follow the new shape."
 },
 "quiz": {
  "theory": [
   {
    "q": "IFRS 18 applies to:",
    "opts": [
     "Internal management reports",
     "General purpose financial statements prepared under IFRS",
     "Tax statements",
     "Monthly management packs"
    ],
    "a": 1,
    "ref": "IFRS 18.2",
    "why": "The scope is general purpose financial statements prepared under IFRS."
   },
   {
    "q": "The statement of cash flows:",
    "opts": [
     "Is wholly outside IFRS 18",
     "Keeps its detail in IAS 7, with the general requirements of IFRS 18 applying too",
     "Is now covered only by IFRS 18",
     "Is no longer required"
    ],
    "a": 1,
    "ref": "IFRS 18.3",
    "why": "IAS 7 governs the detail; the general requirements of IFRS 18 apply as well."
   }
  ]
 }
};

window.IFRS18_EN.topics[2] = {
 "id": "t3",
 "n": 3,
 "title": "General requirements for financial statements",
 "hook": "The rules that govern any statement before any detail",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "Fair presentation, compliance with the standards, going concern.",
   "Accrual, materiality, aggregation.",
   "A complete set is five statements plus the notes."
  ]
 },
 "paras": [
  "IFRS 18.9",
  "IFRS 18.12",
  "IFRS 18.27"
 ],
 "explain": [
  "First rule: fair presentation. The statements must faithfully represent the effect of transactions and events, achieved by complying with the standards with sufficient disclosure. If compliance alone does not achieve a faithful representation, you disclose and explain that.",
  "Second rule: going concern. Statements are prepared on the basis that the entity will continue in operation for the foreseeable future. A material uncertainty is disclosed; if the entity is not a going concern, the basis changes entirely.",
  "Third rule: accrual basis. Income and expenses are recognised when they meet their definitions, not when cash moves, for all statements except the statement of cash flows.",
  "Fourth rule: materiality. A material item is presented separately; an immaterial one is aggregated. Materiality is not a number alone: a small item that would change a reader's decision is material.",
  "Fifth rule: a complete set. A complete set is a statement of financial position, a statement of profit or loss, a statement presenting comprehensive income, a statement of changes in equity, a statement of cash flows and the notes. Missing one and it is not a set.",
  "Sixth rule: frequency, comparatives and consistency. Present at least one comparative period, keep the same policies, and if you change one, restate the comparative and disclose."
 ],
 "explainHeads": [
  "Fair presentation and compliance",
  "Going concern",
  "Accrual basis",
  "Materiality",
  "A complete set",
  "Frequency and comparatives"
 ],
 "reality": {
  "problems": [
   {
    "t": "Fair presentation read as a licence",
    "b": "It is not permission to depart from the standards. It is an obligation to present faithfully under them, and any departure must be explained."
   },
   {
    "t": "Materiality as a number only",
    "b": "Materiality is not a fixed percentage of revenue. A small item can change an investor's decision, and then it is material."
   }
  ],
  "judgements": [
   {
    "t": "Losing a major customer before issuance",
    "b": "If the statements assume going concern and there is material uncertainty, disclose it. Disclosure is not a substitute for changing the basis when the doubt is real."
   }
  ],
  "mismatches": [
   {
    "t": "Confusing materiality with aggregation",
    "b": "Aggregation is no excuse to hide a material item. If it is material, it is presented separately even when small in amount."
   }
  ],
  "odoo": "In Odoo, lock dates and the recognition policy protect the accrual basis. Review Accounting → Settings before issuing any statement."
 },
 "quiz": {
  "theory": [
   {
    "q": "Fair presentation means:",
    "opts": [
     "Presenting better numbers than reality",
     "Faithfully representing transactions while complying with the standards",
     "Ignoring a standard that does not suit you",
     "Always presenting historical cost"
    ],
    "a": 1,
    "ref": "IFRS 18.9",
    "why": "Fair presentation is achieved through compliance plus sufficient disclosure; it is not a licence to depart."
   },
   {
    "q": "A complete set of financial statements includes:",
    "opts": [
     "Only the statement of financial position and profit or loss",
     "Five statements plus the notes",
     "Only profit or loss and cash flows",
     "Only the statement of financial position and the notes"
    ],
    "a": 1,
    "ref": "IFRS 18.12",
    "why": "Financial position, profit or loss, comprehensive income, changes in equity, cash flows, and the notes."
   }
  ]
 }
};
