/* IAS 2 — Topics 7 to 9, English mirror of data-ias2-t3.js */
window.IAS2_EN = window.IAS2_EN || { topics: [], exam: null };

window.IAS2_EN.topics[6] = {
  id: "t7", n: 7,
  title: "Net realisable value, write-down and reversal",
  hook: "When to write inventory down, when it comes back, and with what ceiling",
  episode: { n: 7, name: "Net realisable value, write-down and reversal", video: "1l-dgC1lyZbvPhqkYF-XTpoetwTe_KOzZ" },
  paras: ["IAS 2.28", "IAS 2.29", "IAS 2.33"],
  explain: [
    "Cost may fail to be recoverable for four reasons: the inventory has been damaged, it has become wholly or partly obsolete, its price has fallen, or the costs of completion or of sale have increased. The logic is one: an asset is not carried at more than the amount it will realise.",
    "The write-down is done item by item. In some cases similar or related items may be grouped: the same product line, the same end use or purpose, produced and marketed in the same geographical area, and not able to be measured separately. But writing down by a broad classification such as finished goods, or by an entire operating segment, is not allowed.",
    "Every period gets a fresh assessment. If the reason for the write-down has gone, or there is clear evidence that NRV has risen because economic conditions changed, the write-down is reversed. But the reversal is limited to the original write-down and capped at cost: the new carrying amount is the lower of cost and the revised NRV.",
    "So a write-down is not a final decision, and it is not the correction of a mistake. It is a measurement at a date, and it is revisited when conditions change."
  ],
  explainHeads: ["Four reasons cost is not recoverable", "Item by item", "The reversal and its ceiling", "A write-down is not final"],
  calc: {
    title: "Write-down and reversal on the same item",
    rows: [["Cost per unit", "120"], ["First NRV = 150 − 25 − 15", "110"], ["Write-down = 120 − 110", "10 per unit (10,000 over 1,000 units)"], ["New NRV = 150 − 20 − 12", "118"], ["Reversal = 118 − 110", "8 per unit (8,000)"]],
    total: ["If NRV became 130: the reversal is capped at 10,000 and the balance goes back to 120,000", "The cost ceiling"]
  },
  entries: [
    { title: "Write-down entry", rows: [{ side: "Dr", acct: "Inventory write-down loss", amt: "10,000" }, { side: "Cr", acct: "Inventory", amt: "10,000" }] },
    { title: "Reversal entry", rows: [{ side: "Dr", acct: "Inventory", amt: "8,000" }, { side: "Cr", acct: "Write-down reversed", amt: "8,000" }], note: "The balance after the reversal is 118,000, still below the cost of 120,000." }
  ],
  reality: {
    problems: [
      { t: "Writing down at the category level", b: "One decision across all finished goods, or across a whole segment. The Standard prohibits it, and the result is sound items written down while damaged items stay at cost." },
      { t: "A reversal with no ceiling", b: "The whole write-down gets reversed when the price improves, and the balance climbs above the original cost. The reversal is limited to the original write-down and capped at cost." },
      { t: "The reversal recorded as revenue", b: "It goes to a revenue line or to other gains. The Standard says a reduction of the expense, and the difference is not cosmetic: gross profit changes." },
      { t: "No review after the write-down", b: "People write down once and stop. The Standard wants a fresh assessment every period, which means the reversal is required if the reason has gone, not optional." }
    ],
    judgements: [
      { t: "Estimating NRV needs evidence", b: "Price quotations, actual selling prices after the reporting date, sales orders, estimates of the cost of completion. The figure has to be defensible in front of the auditor, not a feeling." },
      { t: "Grouping items: allowed or not?", b: "Grouping is allowed where it is the same product line, the same purpose and area, and the items cannot be measured separately. If each item has its own price and cost, the write-down is item by item." },
      { t: "Damaged and obsolete: write-down or scrap?", b: "If the goods are damaged beyond use and will not be sold, that is not a write-down to NRV, it is a scrapping and a full loss. If they will still be sold, only cheaper, that is a write-down. The distinction affects disclosure and the timing of the expense." }
    ],
    mismatches: [
      { t: "Odoo shows the valuation but does not compare", b: "The Valuation report gives carrying value item by item, but there is no NRV in it and no reversal ceiling. The comparison and the adjustment happen on paper or in another program, then a manual entry or Adjust Valuation." }
    ],
    odoo: "Inventory → Reporting → Valuation for the item by item comparison. The write-down and the reversal come from Adjust Valuation or a manual entry, and Odoo does not calculate the reversal ceiling."
  },
  quiz: {
    theory: [
      { q: "A write-down to net realisable value is done:", opts: ["At company level", "Item by item, and similar items may be grouped", "At the 'finished goods' category level", "At segment level"], a: 1, why: "Item by item, and grouping is allowed for items of a similar nature or that are related. Grouping by a broad classification such as finished goods, or by an entire segment, is not allowed.", ref: "IAS 2.29" },
      { q: "A reversal of a write-down in later periods:", opts: ["Is prohibited", "Is open with no ceiling", "Is limited to the original write-down and capped at cost", "Is recorded as revenue"], a: 2, why: "The reversal is limited to the amount of the original write-down, and the new carrying amount is the lower of cost and the revised NRV.", ref: "IAS 2.33" },
      { q: "Which of these is not a reason to write inventory down?", opts: ["The inventory was damaged", "The selling price fell", "The cost of completion increased", "The company changed its cost formula from FIFO to average"], a: 3, why: "Changing the cost formula is a change of accounting policy, not a reason why cost is not recoverable. The reasons are damage, obsolescence, a fall in price, and higher costs of completion or sale.", ref: "IAS 2.28" }
    ],
    practical: {
      q: "1,000 units with a total cost of 120,000. The estimated selling price is 150 per unit, the cost of completion 25, and the cost of sale 15. In the following period the cost of completion is 20 and the cost of sale 12, and the price is still 150. Work out the write-down, the reversal and the entry, and say what changes if the new NRV were 130.",
      steps: ["First NRV = 150 − 25 − 15 = 110 per unit, so 110,000", "Cost of 120,000 is higher, so the write-down is 10,000", "New NRV = 150 − 20 − 12 = 118, so 118,000", "Reversal = 118,000 − 110,000 = 8,000, which is below the original write-down of 10,000 and leaves 118,000 below cost of 120,000, so the full amount is allowed", "If NRV were 130: the reversal is capped at the original write-down of 10,000, and the balance goes back to 120,000 (the cost ceiling), not 130,000"],
      entries: [
        { title: "Write-down entry", rows: [{ side: "Dr", acct: "Inventory write-down loss", amt: "10,000" }, { side: "Cr", acct: "Inventory", amt: "10,000" }] },
        { title: "Reversal entry", rows: [{ side: "Dr", acct: "Inventory", amt: "8,000" }, { side: "Cr", acct: "Write-down reversed", amt: "8,000" }] }
      ],
      note: "Two ceilings work at the same time: the original write-down and cost. The lower one is what stops the reversal."
    }
  }
};

window.IAS2_EN.topics[7] = {
  id: "t8", n: 8,
  title: "Recognition as an expense",
  hook: "When cost leaves the balance sheet, and which line of profit or loss it lands on",
  episode: { n: 8, name: "Recognition as an expense", video: "18_cIotKagIpUPGLtR9rQkFKBxJb3LkJz" },
  paras: ["IAS 2.34", "IAS 2.35"],
  explain: [
    "When inventory is sold, its carrying amount is recognised as an expense in the same period as the revenue related to the sale. That is the matching principle, and profit is not recognised before the cost.",
    "A write-down to net realisable value, and inventory losses, are recognised as an expense in the period the write-down or loss occurs, not in the period the goods are sold.",
    "A reversal of a write-down caused by an increase in NRV is recognised as a reduction of the amount of inventory recognised as an expense, in the period the reversal occurs. Not as revenue.",
    "There is a special case: some inventory is allocated to other assets, such as inventory used as a component in property or equipment the company is building for itself. That inventory is recognised as an expense over the useful life of the asset, not all at once at the time of transfer."
  ],
  explainHeads: ["On sale: the matching principle", "Write-downs and losses as an expense", "A reversal reduces the expense", "Inventory allocated to other assets"],
  entries: [
    { title: "Sale entry", rows: [{ side: "Dr", acct: "Cost of sales", amt: "110,000" }, { side: "Cr", acct: "Inventory", amt: "110,000" }], note: "After the write-down, the carrying amount of 110,000 is what leaves. Revenue of 150,000 is recorded in the same period, and gross profit is 40,000." },
    { title: "Write-down entry (if it happens in the same period)", rows: [{ side: "Dr", acct: "Inventory write-down loss", amt: "10,000" }, { side: "Cr", acct: "Inventory", amt: "10,000" }], note: "Recorded on its own line, not inside cost of sales, so the reader can see it." }
  ],
  reality: {
    problems: [
      { t: "The reversal sitting in revenue", b: "A reversal of a write-down gets put with revenue and gross profit looks better. The Standard says a reduction of the expense, and the difference changes the comparatives between years." },
      { t: "The write-down left inside inventory", b: "The adjustment is calculated on paper and never recorded, so inventory on the balance sheet is higher than it should be and the loss never shows." },
      { t: "Inventory converted into an asset expensed at once", b: "Inventory used in building an internal asset goes out as a full expense in the year of transfer. It should be expensed over the life of the asset, otherwise the first year is loss making and the four years after it are artificially profitable." },
      { t: "Cost leaving before or after revenue", b: "Delivered in January, invoiced in February: the cost and the expense land in two different periods, and profit is spread wrongly across the two years." }
    ],
    judgements: [
      { t: "Matching revenue on long contracts", b: "In contracting and stage by stage production, the cost has to leave in the same proportion as the revenue recognised. That link is a real accounting judgement and needs a written policy." },
      { t: "Converted inventory: asset or expense?", b: "If the inventory becomes part of an asset that serves more than one period, it turns into a fixed asset and is expensed over its life. If it is part of a product that will be sold, it stays inventory until the sale. The final purpose of the asset decides it." },
      { t: "Cost of sales: what goes in it?", b: "Not only what was sold. ¶38 adds unallocated production overheads and abnormal waste. The decision needs the accounts sorted before the month is closed." }
    ],
    mismatches: [
      { t: "The wrong Odoo setting creates a timing difference", b: "Product Categories → Costing Method together with the Anglo-Saxon choice (cost at invoice) or Continental (cost at delivery). A choice that does not match how the company actually works puts the cost in one period and the revenue in another." }
    ],
    odoo: "Inventory → Configuration → Product Categories: Anglo-Saxon at invoice, Continental at delivery. Cost of sales from Accounting → Reporting → Profit & Loss together with the inventory valuation report."
  },
  quiz: {
    theory: [
      { q: "The amount of a reversal of a write-down is recognised in profit or loss as:", opts: ["Revenue", "A reduction of the expense", "Other comprehensive income", "A reserve"], a: 1, why: "The reversal is recognised as a reduction of the amount of inventory recognised as an expense in the same period, not as revenue.", ref: "IAS 2.34" },
      { q: "Inventory transferred to become a component of a fixed asset the company is building is expensed:", opts: ["Once, at the time of transfer", "Over the useful life of the asset", "Not at all", "Over a fixed 5 years"], a: 1, why: "Inventory allocated to another asset is recognised as an expense over the useful life of that asset.", ref: "IAS 2.35" },
      { q: "The carrying amount of inventory that has been sold is recognised as an expense:", opts: ["In the period the goods were produced", "In the same period as the revenue related to the sale is recognised", "In the period the cash is collected", "At the end of the financial year"], a: 1, why: "When inventory is sold, its carrying amount is recognised as an expense in the same period as the revenue related to the sale.", ref: "IAS 2.34" }
    ],
    practical: {
      q: "The company sold 1,000 units at 150 each. The carrying amount of the inventory after the write-down is 110,000. Work out revenue, cost of sales and gross profit, write the two entries, and say where the write-down and the reversal hit profit or loss.",
      steps: ["Revenue = 1,000 × 150 = 150,000", "Cost of sales = the carrying amount after the write-down = 110,000", "Gross profit = 150,000 − 110,000 = 40,000", "The 10,000 write-down is an expense in the period it happens, on its own line, not inside cost of sales", "The 8,000 reversal is a reduction of the expense, not revenue"],
      entries: [
        { title: "Revenue entry", rows: [{ side: "Dr", acct: "Receivables", amt: "150,000" }, { side: "Cr", acct: "Revenue", amt: "150,000" }] },
        { title: "Cost of sales entry", rows: [{ side: "Dr", acct: "Cost of sales", amt: "110,000" }, { side: "Cr", acct: "Inventory", amt: "110,000" }] }
      ],
      note: "If the write-down had been put inside cost of sales, the figure would have been 120,000 and gross profit 30,000. The 10,000 difference is in one place only in the statement."
    }
  }
};

window.IAS2_EN.topics[8] = {
  id: "t9", n: 9,
  title: "Disclosure",
  hook: "The figure on the balance sheet is not enough. The reader wants to see the movement",
  episode: { n: 9, name: "Disclosure", video: "1M1qxvHQkFlsz_P5pVbELjFjxGhVslSU3" },
  paras: ["IAS 2.36", "IAS 2.37", "IAS 2.38"],
  explain: [
    "The Standard requires eight disclosures: the accounting policy adopted in measuring inventory, including the cost formula used; the total carrying amount and the carrying amount by classifications appropriate to the company; the carrying amount of inventory carried at fair value less costs to sell; the amount of inventory recognised as an expense during the period; the amount of any write-down recognised as an expense; the amount of any reversal of a write-down recognised as a reduction of the expense; the circumstances or events that led to the reversal; and the carrying amount of inventory pledged as security for liabilities.",
    "The classifications help the reader: the common ones are merchandise, production supplies, materials, work in progress and finished goods. The company picks the ones that fit its business.",
    "The amount of inventory recognised as an expense during the period, usually called cost of sales, is made up of the costs that were part of the measurement of inventory and were sold, plus unallocated production overheads, plus abnormal waste. The company's circumstances may call for adding other amounts such as distribution costs.",
    "In short: a figure on its own is not a disclosure. A disclosure is the figure together with its movement and the reasons for it."
  ],
  explainHeads: ["Eight disclosures", "Classifications that help the reader", "Cost of sales and what is in it", "A figure on its own is not a disclosure"],
  reality: {
    problems: [
      { t: "The total balance and nothing else", b: "Plenty of statements disclose a single inventory figure with no classifications and no write-down or reversal. The reader cannot see the movement in the asset or the quality of the balance." },
      { t: "The reversal amount and its circumstances get forgotten", b: "¶36 (f) and (g) are the two most often missed in practice: the amount of the reversal and the circumstances that led to it. Without them the figure cannot be checked." },
      { t: "The pledged balance is not in the system", b: "Odoo has no field for inventory pledged as security. The figure has to be collected from the financing contracts, and if nobody collects it the disclosure is incomplete." },
      { t: "The cost formula is never named", b: "The policy is written in general terms without naming FIFO or average. That disclosure is required, not optional." }
    ],
    judgements: [
      { t: "Classifications that fit the company", b: "The Standard does not impose those five word for word. It requires classifications appropriate to the company. A manufacturer of a single product may classify as materials, work in progress and finished goods, while a trading company uses merchandise and packing materials." },
      { t: "What belongs in cost of sales?", b: "The Standard says the costs that were in inventory and were sold, plus unallocated costs, plus abnormal waste, and distribution may be added where the circumstances call for it. The decision needs the accounts clearly sorted." },
      { t: "Disclosing fair value less costs to sell", b: "Item (c) applies only to inventory carried at fair value less costs to sell, such as commodity traders. If you do not hold that kind, you disclose that it is nil or not applicable, as appropriate." }
    ],
    mismatches: [
      { t: "The reports exist, the link does not", b: "Odoo gives a Valuation report, a Stock report and a profit and loss report, but it does not give the disclosure assembled. Joining those reports is manual work at year end, and when it is skipped the disclosure comes out incomplete." }
    ],
    odoo: "Inventory → Reporting (Valuation / Stock) for the classifications and the movement. Accounting → Reporting → Profit & Loss for cost of sales. The pledged balance does not exist in the system."
  },
  quiz: {
    theory: [
      { q: "Which of these is not one of the required disclosures?", opts: ["The accounting policy for measuring inventory and the cost formula", "The carrying amount by classification", "The market value of inventory", "The carrying amount pledged as security for liabilities"], a: 2, why: "The required disclosures include the policy, the classifications, the carrying amount at fair value less costs to sell, the expense, the write-down and any reversal with the reasons for it, and amounts pledged. Market value is not among them.", ref: "IAS 2.36" },
      { q: "Which two are most often missed in practice?", opts: ["The policy and the classifications", "The amount of the reversal and the circumstances that led to it", "The total balance and the expense", "The cost formula and the pledged balance"], a: 1, why: "¶36 (f), the amount of the reversal, and (g), the circumstances that led to it, are among the most frequently missed disclosures.", ref: "IAS 2.36" },
      { q: "The common classifications of inventory in ¶37 are:", opts: ["Raw and finished only", "Merchandise, production supplies, materials, work in progress and finished goods", "Local and imported", "Fast moving and slow moving"], a: 1, why: "The common classifications are merchandise, production supplies, materials, work in progress and finished goods.", ref: "IAS 2.37" }
    ],
    practical: {
      q: "A manufacturer holds raw materials of 200,000, work in progress of 150,000, finished goods of 320,000, and inventory of 100,000 pledged as security for a loan. Write-downs during the year were 15,000, and a reversal of 6,000 arose because the price of one item improved. List five required disclosures, and identify two that companies usually forget.",
      steps: ["The accounting policy and the cost formula (FIFO or average)", "The carrying amount by classification: raw materials 200,000 / work in progress 150,000 / finished goods 320,000", "The amount of inventory recognised as an expense during the period (cost of sales)", "The write-down of 15,000 recognised as an expense", "The reversal of 6,000 and the circumstances that led to it, and the pledged balance of 100,000", "Usually forgotten: the amount of the reversal (f) and the circumstances behind it (g), and the pledged balance (h)"],
      note: "The pledged balance is not a field in Odoo, so it has to be collected from the financing contracts before the statements are closed."
    }
  }
};
