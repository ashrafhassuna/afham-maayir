/* IAS 2 — Full exam, English mirror of data-ias2-exam.js */
window.IAS2_EN = window.IAS2_EN || { topics: [], exam: null };
window.IAS2_EN.exam = {
  title: "IAS 2 exam",
  info: "20 theory questions + 8 practical questions · Suggested time 75 minutes",
  brief: "Part one is 20 multiple choice questions, and part two is 8 practical questions. Each question has exactly one correct answer. The figures in the practical part are the same figures used in the episodes (1,000 units, cost 120, selling price 150, NRV 110). Write your answers against the question numbers, and in the practical questions show the calculation step by step and the full entry (debit and credit).",
  theory: [
    { n: 1, q: "Which of these is not inventory under the Standard?", opts: ["Goods bought for resale", "Raw materials waiting for production", "Company equipment rented out to others", "Finished goods not yet sold"], a: 2, ref: "IAS 2.6", why: "Inventory is assets held for sale in the ordinary course of business, in the process of production for sale, or materials to be consumed in production. Equipment rented out to others is a fixed asset that is depreciated, not inventory." },
    { n: 2, q: "At the reporting date, inventory is measured at:", opts: ["Cost", "Net realisable value", "The lower of cost and net realisable value", "Fair value"], a: 2, ref: "IAS 2.9", why: "The lower of cost and NRV, and that applies at every reporting date, not once." },
    { n: 3, q: "Which of these costs is included in the cost of purchase of inventory?", opts: ["Recoverable VAT", "Non-refundable customs duties", "Selling expenses", "General administrative expenses"], a: 1, ref: "IAS 2.11", why: "Cost of purchase includes customs and non-refundable taxes. Recoverable tax is not included, and selling and administrative expenses are recorded as expenses." },
    { n: 4, q: "How are trade discounts and rebates treated?", opts: ["Recorded as income", "Deducted from the cost of purchase", "Spread over the financing period", "Added to cost"], a: 1, ref: "IAS 2.11", why: "Trade discounts, rebates and similar items are deducted when determining the cost of purchase, not treated as income." },
    { n: 5, q: "Fixed production overheads are allocated on the basis of:", opts: ["Actual production", "Normal capacity", "The highest production in the company's history", "Maximum capacity"], a: 1, ref: "IAS 2.13", why: "Allocation is on normal capacity: the level expected on average under normal circumstances, allowing for planned maintenance." },
    { n: 6, q: "If production is below normal capacity, the unallocated fixed cost:", opts: ["Is charged to the units produced", "Is carried forward to the next period", "Is recorded as an expense in the same period", "Is charged to opening inventory"], a: 2, ref: "IAS 2.13", why: "The amount per unit does not rise because production was low, and the unallocated difference is an expense of the period in which it arose." },
    { n: 7, q: "In periods of abnormally high production, the fixed cost per unit:", opts: ["Rises", "Falls", "Stays the same", "Is not calculated"], a: 1, ref: "IAS 2.13", why: "It falls, so that inventory is not measured above cost." },
    { n: 8, q: "Which of these is recorded as an expense in the period it arises?", opts: ["Customs on goods purchased", "Transport of the goods to the warehouse", "Storage costs not necessary for production", "Direct materials"], a: 2, ref: "IAS 2.16", why: "Storage is recorded as an expense unless it is a necessary stage in production before a further production stage." },
    { n: 9, q: "If a purchase is on deferred terms and carries a financing element, the difference between the cash price and the amount paid later:", opts: ["Is added to the cost of inventory", "Is recorded as interest over the financing period", "Is deferred as income", "Is not recorded"], a: 1, ref: "IAS 2.18", why: "The financing element is recorded as interest over the financing period, not as part of the cost of inventory." },
    { n: 10, q: "Using standard cost is allowed on condition that:", opts: ["It stays fixed every year", "The results approximate cost", "It is used together with LIFO", "The auditor agrees"], a: 1, ref: "IAS 2.21", why: "Standard cost and the retail method are allowed as a convenience provided the result approximates cost, and standard cost is reviewed regularly." },
    { n: 11, q: "Under the retail method, how is the cost of inventory worked out?", opts: ["Selling price less the appropriate gross margin percentage", "Selling price", "Average cost", "The price of the latest purchase"], a: 0, ref: "IAS 2.22", why: "The selling value is reduced by the gross margin percentage, and that percentage takes account of goods whose price has been marked down." },
    { n: 12, q: "Specific identification of the cost of items is required when the items:", opts: ["Are similar and repetitive", "Are not interchangeable, or are segregated for a specific project", "Have fallen in price", "Are imported"], a: 1, ref: "IAS 2.23", why: "Items that are not interchangeable, and goods or services produced and segregated for specific projects, have their cost determined by identifying the individual items." },
    { n: 13, q: "The cost formulas permitted for inventory (other than the items in ¶23):", opts: ["FIFO or weighted average", "FIFO or LIFO", "LIFO or average", "Any formula"], a: 0, ref: "IAS 2.25", why: "FIFO or weighted average are permitted. LIFO is not." },
    { n: 14, q: "A company must use the same cost formula for:", opts: ["All inventory", "Inventory of a similar nature and use", "Each department separately", "Imported inventory only"], a: 1, ref: "IAS 2.25", why: "The same formula applies to all inventory of a similar nature and use, and a different formula can be justified for inventory of a different nature." },
    { n: 15, q: "Net realisable value (NRV) =", opts: ["The estimated selling price", "The estimated selling price less costs of completion and costs of sale", "Fair value less costs of sale", "Cost less depreciation"], a: 1, ref: "IAS 2.6", why: "NRV is the estimated selling price in the ordinary course of business less the costs of completion and the costs necessary to make the sale. Fair value is something else (IFRS 13)." },
    { n: 16, q: "A write-down to net realisable value is done:", opts: ["At company level", "Item by item, and similar items may be grouped", "At the 'finished goods' category level", "At segment level"], a: 1, ref: "IAS 2.29", why: "Item by item, and grouping is allowed for items of a similar nature or that are related. Grouping by a broad classification such as finished goods, or by an entire segment, is not allowed." },
    { n: 17, q: "A reversal of a write-down in later periods:", opts: ["Is prohibited", "Is open with no ceiling", "Is limited to the original write-down and capped at cost", "Is recorded as revenue"], a: 2, ref: "IAS 2.33", why: "The reversal is limited to the amount of the original write-down, and the new carrying amount is the lower of cost and the revised NRV." },
    { n: 18, q: "The amount of a reversal of a write-down is recognised in profit or loss as:", opts: ["Revenue", "A reduction of the expense", "Other comprehensive income", "A reserve"], a: 1, ref: "IAS 2.34", why: "The reversal is recognised as a reduction of the amount of inventory recognised as an expense in the same period, not as revenue." },
    { n: 19, q: "Inventory transferred to become a component of a fixed asset the company is building is expensed:", opts: ["Once, at the time of transfer", "Over the useful life of the asset", "Not at all", "Over a fixed 5 years"], a: 1, ref: "IAS 2.35", why: "Inventory allocated to another asset is recognised as an expense over the useful life of that asset." },
    { n: 20, q: "Which of these is not one of the required disclosures?", opts: ["The accounting policy for measurement and the cost formula used", "The carrying amount by classification", "The market value of inventory", "The carrying amount pledged as security for liabilities"], a: 2, ref: "IAS 2.36", why: "The required disclosures include the policy, the classifications, the carrying amount at fair value less costs to sell, the expense, the write-down and any reversal with the reasons for it, and amounts pledged. Market value is not among them." }
  ],
  practical: [
    {
      n: 21, title: "Building the cost of purchase", ref: "IAS 2.11",
      q: "The company bought 1,000 units. The invoice was 100,000, with a 5% trade discount, non-refundable customs of 10,000, transport to the warehouse of 5,000, storage costs of 3,000 and administrative expenses of 4,000. Required: work out the total cost of purchase and the cost per unit, and say how each of the other items is treated.",
      steps: ["Invoice after the discount: 100,000 − 5,000 = 95,000", "Customs + transport = 10,000 + 5,000 = 15,000, charged to cost", "Cost of purchase = 95,000 + 15,000 = 110,000, so 110 per unit", "Storage of 3,000 is an expense (not a production stage), and administrative expenses of 4,000 are an expense"],
      entries: [
        { title: "The entry", rows: [{ side: "Dr", acct: "Inventory", amt: "110,000" }, { side: "Cr", acct: "Payables", amt: "95,000" }, { side: "Cr", acct: "Cash", amt: "15,000" }] }
      ]
    },
    {
      n: 22, title: "Cost of conversion and normal capacity", ref: "IAS 2.12 / 2.13",
      q: "Actual fixed production overheads are 200,000. Normal capacity is 2,500 units. Actual production is 2,000 units. Variable overheads are 32 per unit. Required: work out the fixed absorption rate, the fixed and variable amounts absorbed, the total absorbed into inventory, the amount that goes to expense, and write the entry.",
      steps: ["Fixed rate = 200,000 ÷ 2,500 = 80 per unit", "Fixed absorbed = 2,000 × 80 = 160,000", "Variable absorbed = 2,000 × 32 = 64,000", "Total absorbed into inventory = 224,000", "Unabsorbed fixed = 200,000 − 160,000 = 40,000, a period expense (idle capacity)"],
      entries: [
        { title: "The entry", rows: [{ side: "Dr", acct: "Inventory", amt: "224,000" }, { side: "Dr", acct: "Unallocated overhead (idle capacity)", amt: "40,000" }, { side: "Cr", acct: "Manufacturing overheads incurred", amt: "264,000" }] }
      ]
    },
    {
      n: 23, title: "Cost formulas: FIFO and weighted average", ref: "IAS 2.25 / 2.27",
      q: "The same product: opening inventory of 300 units at 120 each, a purchase of 400 units at 140 each, and a sale of 500 units. Required: work out the cost of sales and the closing inventory under FIFO and under the weighted average method, and compare them.",
      steps: ["Total available = 300 × 120 = 36,000 plus 400 × 140 = 56,000 = 92,000 over 700 units", "FIFO: cost of sales = 300 × 120 + 200 × 140 = 36,000 + 28,000 = 64,000", "FIFO: closing inventory = 200 × 140 = 28,000", "Average = 92,000 ÷ 700 = 131.43 per unit", "Average: cost of sales = 500 × 131.43 = 65,714 (rounded)", "Average: closing inventory = 200 × 131.43 = 26,286 (rounded)", "The difference in cost of sales between the two methods is 1,714, and the total under both is 92,000"],
      entries: [
        { title: "Cost of sales entry (FIFO)", rows: [{ side: "Dr", acct: "Cost of sales", amt: "64,000" }, { side: "Cr", acct: "Inventory", amt: "64,000" }] }
      ]
    },
    {
      n: 24, title: "Net realisable value and the write-down", ref: "IAS 2.6 / 2.28 / 2.34",
      q: "1,000 units with a total cost of 120,000 (120 per unit). The estimated selling price is 150 per unit, the cost of completion 25 per unit, and the cost of sale 15 per unit. Required: work out NRV per unit and in total, the write-down required, and write the entry.",
      steps: ["NRV per unit = 150 − 25 − 15 = 110", "Total NRV = 110,000", "Cost of 120,000 is above NRV, so inventory is written down to 110,000", "Write-down amount = 120,000 − 110,000 = 10,000"],
      entries: [
        { title: "The entry", rows: [{ side: "Dr", acct: "Inventory write-down loss", amt: "10,000" }, { side: "Cr", acct: "Inventory", amt: "10,000" }] }
      ]
    },
    {
      n: 25, title: "Reversal of the write-down and the ceiling", ref: "IAS 2.33",
      q: "The following period: the cost of completion is now 20 and the cost of sale 12, and the selling price is still 150. The carrying amount before measurement is 110,000. Required: work out the new NRV, the amount of the reversal and the entry. Then, if the new NRV were 130, what changes?",
      steps: ["New NRV = 150 − 20 − 12 = 118 per unit, so 118,000", "Reversal = 118,000 − 110,000 = 8,000", "8,000 is below the original write-down of 10,000, and the new carrying amount of 118,000 is below cost of 120,000, so the full amount is allowed", "If NRV were 130: the reversal is capped at the original write-down of 10,000, and the carrying amount goes back to 120,000 (the cost ceiling), not 130,000"],
      entries: [
        { title: "Reversal entry", rows: [{ side: "Dr", acct: "Inventory", amt: "8,000" }, { side: "Cr", acct: "Write-down reversed", amt: "8,000" }] }
      ]
    },
    {
      n: 26, title: "Recognition as an expense", ref: "IAS 2.34 / 2.38",
      q: "The company sold the 1,000 units at 150 each. The carrying amount of the inventory after the write-down is 110,000. Required: work out revenue, cost of sales and gross profit, write the two entries, and say where the write-down and the reversal hit profit or loss.",
      steps: ["Revenue = 1,000 × 150 = 150,000", "Cost of sales = the carrying amount of 110,000 (after the write-down)", "Gross profit = 40,000", "The write-down is an expense in the period it happens, and the reversal is a reduction of the expense, not revenue"],
      entries: [
        { title: "Revenue entry", rows: [{ side: "Dr", acct: "Receivables", amt: "150,000" }, { side: "Cr", acct: "Revenue", amt: "150,000" }] },
        { title: "Cost of sales entry", rows: [{ side: "Dr", acct: "Cost of sales", amt: "110,000" }, { side: "Cr", acct: "Inventory", amt: "110,000" }] }
      ]
    },
    {
      n: 27, title: "Short cases: decide the treatment", ref: "IAS 2.16 / 2.18 / 2.23 / 2.35",
      q: "(a) Inventory set aside for a specific customer project that cannot be exchanged for other inventory. (b) Goods of 500,000 payable in two years, where the cash price is 430,000. (c) Inventory costing 30,000 used as a component in a machine the company is building, with a 10 year life. (d) The company charged storage of 8,000 and abnormal waste of 5,000 to the cost of inventory. Required: state the right treatment for each case, the reason, and the paragraph.",
      steps: ["(a) Specific identification of the cost of each item, ¶23", "(b) Inventory is recorded at 430,000, and the 70,000 difference is interest over the financing period, ¶18", "(c) It becomes part of a fixed asset and is expensed over 10 years alongside the machine's depreciation, not all at once, ¶35", "(d) Both come out of inventory and are recorded as an expense of 13,000 in the period they arose, ¶16"],
      entries: [
        { title: "Entry for case (d)", rows: [{ side: "Dr", acct: "Storage expense", amt: "8,000" }, { side: "Dr", acct: "Abnormal waste", amt: "5,000" }, { side: "Cr", acct: "Inventory", amt: "13,000" }] }
      ]
    },
    {
      n: 28, title: "Disclosure", ref: "IAS 2.36",
      q: "The company's financial statements for the year ended. Required: list five of the required disclosures, and identify two that companies usually forget.",
      steps: ["(a) The accounting policy and the cost formula", "(b) The carrying amount by classification", "(c) The carrying amount at fair value less costs to sell", "(d) The amount recognised as an expense", "(e) The amount of any write-down", "(f) The amount of any reversal", "(g) The circumstances that led to the reversal", "(h) The carrying amount pledged as security", "Usually forgotten: the amount of the reversal (f), the circumstances that led to it (g), and the amount pledged (h)"],
      note: "The Standard requires eight disclosures in full, and five is the minimum asked for here."
    }
  ]
};
