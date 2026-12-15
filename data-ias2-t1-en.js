/* IAS 2 — Topics 1 to 3, English mirror of data-ias2-t1.js */
window.IAS2_EN = window.IAS2_EN || { topics: [], exam: null };

window.IAS2_EN.topics[0] = {
  id: "t1", n: 1,
  title: "Scope and definitions",
  hook: "What counts as inventory, and what is something else entirely",
  episode: { n: 1, name: "Scope and definitions", video: "1xNdD6MjUkWAyN-mjyG7ihy1LvgZl2EwE" },
  paras: ["IAS 2.6", "IAS 2.9"],
  explain: [
    "Under the Standard, inventory is not just anything you keep in a store. It is an asset of only three kinds: goods held for sale in the ordinary course of business; production still in process that is intended for sale; or materials and supplies to be consumed in production or in providing a service. If an asset falls outside those three, it is not inventory, even if it is sitting in the warehouse.",
    "Net realisable value (NRV) is worked out like this: the estimated selling price in the ordinary course of business, less the estimated costs of completion, less the estimated costs necessary to make the sale. In other words, the amount you will actually collect after you finish production and pay the selling costs.",
    "Fair value is something else entirely, and IFRS 13 governs it: the price you would receive to sell the asset in an orderly transaction between market participants at the measurement date. NRV is tied to the company itself and to its own costs, while fair value is tied to the market. They are not substitutes for each other.",
    "And the measurement rule leaves no choice. Inventory is measured at the lower of cost and net realisable value, at every reporting date, not once at the end of the year."
  ],
  explainHeads: ["What counts as inventory", "Net realisable value (NRV)", "Fair value", "The measurement rule"],
  calc: {
    title: "How to work out NRV per unit",
    rows: [["Estimated selling price", "150"], ["Less costs of completion", "− 25"], ["Less costs of sale", "− 15"]],
    total: ["NRV per unit", "110"]
  },
  reality: {
    problems: [
      { t: "Items in the warehouse that are not inventory", b: "Spare parts for equipment, consumables, samples, and goods you hold on consignment that are not yours. The Standard judges an asset by its nature and its purpose, not by where it is sitting. The first check in any audit is sorting what is in the warehouse: what is inventory, what is a fixed asset, and what is not yours at all." },
      { t: "The rule gets applied once a year", b: "Many companies compare against NRV at year end only, then forget it for the rest of the year. The Standard wants measurement at every reporting date, and that includes quarterly and half-yearly reports too." },
      { t: "Confusing NRV with fair value", b: "NRV gets calculated as the selling price, or fair value gets calculated and then called NRV. The result is a wrong figure on the balance sheet and overstated profit, because the costs of completion and sale were never deducted." }
    ],
    judgements: [
      { t: "Spare parts: inventory or fixed asset?", b: "If they will be consumed in production or in providing a service, they are inventory. If they last more than one period, serve more than one cycle and are not part of production, they are a fixed asset. The dividing line is purpose and use, not price." },
      { t: "Goods on consignment", b: "Goods you hold for someone else are not your inventory, and they show as inventory for the original owner. The contract decides it: who carries the risk of damage, and who sets the price." },
      { t: "Land or property held for sale", b: "If that is the company's ordinary activity, it is inventory. The same asset held for use in operations is a fixed asset. Held for renting out and investment, it is investment property." }
    ],
    mismatches: [
      { t: "Odoo does not calculate NRV", b: "The system shows carrying value at cost only. There is no field for net realisable value and no automatic comparison. So applying ¶9 has to come out of a report outside the system, followed by a manual adjustment to inventory." }
    ],
    odoo: "Inventory → Reporting → Valuation shows carrying value using the costing method you chose. NRV is not calculated automatically."
  },
  quiz: {
    theory: [
      { q: "Which of these is not inventory under the Standard?", opts: ["Goods bought for resale", "Raw materials waiting for production", "Company equipment rented out to others", "Finished goods not yet sold"], a: 2, why: "Equipment rented out to others is a fixed asset that is depreciated, not inventory. Inventory is assets held for sale, in the process of production for sale, or materials to be consumed in production or in a service.", ref: "IAS 2.6" },
      { q: "Net realisable value (NRV) equals?", opts: ["The estimated selling price", "The estimated selling price less costs of completion and costs of sale", "Fair value less costs of sale", "Cost less depreciation"], a: 1, why: "NRV is the estimated selling price in the ordinary course of business, less the costs of completion, less the costs necessary to make the sale.", ref: "IAS 2.6" },
      { q: "What is the difference between NRV and fair value?", opts: ["No difference, it is the same figure", "Fair value is market based and governed by IFRS 13, while NRV is tied to the company's own costs", "NRV is always higher", "Fair value is only used in an active market"], a: 1, why: "Fair value is an exit price between market participants at the measurement date (IFRS 13). NRV is the company's estimated selling price less the costs of completion and sale.", ref: "IAS 2.6" },
      { q: "The lower of cost and net realisable value rule applies:", opts: ["Once at the end of the financial year", "At every reporting date", "Only when the price falls", "Only to imported goods"], a: 1, why: "The Standard says inventory is measured at the lower of cost and NRV, and the rule applies at every reporting date, not once.", ref: "IAS 2.9" }
    ],
    practical: {
      q: "You hold 500 units costing 90 each. The estimated selling price is 120, the cost of completion is 20, and the cost of sale is 12. Required: NRV per unit and in total, the amount inventory is measured at, and the entry.",
      steps: ["NRV per unit = 120 − 20 − 12 = 88", "Cost of 90 is above NRV of 88, so inventory is written down to 88 per unit", "Inventory value after the write-down = 500 × 88 = 44,000", "Write-down amount = 500 × (90 − 88) = 1,000"],
      entries: [
        { title: "Write-down entry", rows: [{ side: "Dr", acct: "Inventory write-down loss", amt: "1,000" }, { side: "Cr", acct: "Inventory", amt: "1,000" }] }
      ],
      note: "The write-down is an expense in the period it happens, and any later reversal is recorded as a reduction of that expense, not as revenue."
    }
  }
};

window.IAS2_EN.topics[1] = {
  id: "t2", n: 2,
  title: "Cost of purchase",
  hook: "The invoice is not the cost of purchase. The invoice is only the starting point",
  episode: { n: 2, name: "Cost of purchase", video: "1Sm0WRH_mir3UgHlj8r7ae2_Vp0ZPJIuX" },
  paras: ["IAS 2.11"],
  explain: [
    "Cost of purchase = the invoice price, plus customs duties, plus non-refundable taxes, plus transport, handling and any cost directly attributable to acquiring the goods. It is not the invoice price on its own.",
    "Trade discounts, rebates and similar items are deducted from cost, not recorded as income. The discount you get from the supplier reduces what you paid for the goods, so it reduces cost.",
    "And tax you will recover from the tax authority is not part of cost and not an expense: it sits in the tax account. Only what you will not recover goes into cost.",
    "Example from the episode: an invoice of 100,000, a trade discount of 5,000, customs of 10,000, and transport of 5,000 paid in cash. Cost of purchase = 95,000 + 15,000 = 110,000."
  ],
  explainHeads: ["What makes up the cost of purchase", "Trade discounts and rebates", "Tax you will recover", "The episode example"],
  calc: {
    title: "Building the cost in the example",
    rows: [["Invoice price", "100,000"], ["Less trade discount 5%", "− 5,000"], ["Plus non-refundable customs", "+ 10,000"], ["Plus transport to the warehouse", "+ 5,000"]],
    total: ["Cost of purchase", "110,000"]
  },
  entries: [
    { title: "The entry in the example", rows: [{ side: "Dr", acct: "Inventory", amt: "110,000" }, { side: "Cr", acct: "Payables", amt: "95,000" }, { side: "Cr", acct: "Cash", amt: "15,000" }], note: "Inventory was recorded at the full cost, the supplier was settled net of the discount, and the cash paid for customs and transport went into inventory instead of expense." }
  ],
  reality: {
    problems: [
      { t: "Trade discount recorded as income", b: "A common mistake: the discount goes to an income account or to 'discount received', so inventory is overstated and gross profit looks better than it is. The Standard is clear: a discount reduces cost." },
      { t: "Customs and transport left in expenses", b: "Because they are paid in cash to a third party and are not on the supplier's invoice, they get booked as freight or customs expense. The result: inventory cost is understated, profit in the year of purchase is higher, and profit in the year of sale is lower." },
      { t: "Recoverable tax inside cost", b: "Pushing recoverable VAT into inventory cost inflates the asset and loses you the right to recover it at the same time." }
    ],
    judgements: [
      { t: "What is 'directly attributable' to acquiring the goods?", b: "Freight, insurance on the shipment, handling and unloading, customs clearance fees, buying agent commission. What is not attributable: general administrative expenses, warehouse rent, general travel for the purchasing team, advertising. The dividing line: would that cost have been incurred if the goods had never arrived? If yes, it is not part of the cost of the goods." },
      { t: "Non-refundable tax", b: "If input tax is not deductible (exempt goods, a particular activity, charges that cannot be reclaimed), it goes into cost. The decision is settled by the company's actual tax position, not by the type of tax." },
      { t: "Imported goods in a foreign currency", b: "The exchange difference is settled by the accounting policy applied and by how the financial instrument is treated. The rule here is that the initial cost is measured at the exchange rate on the transaction date, and any difference afterwards is not an inventory item." }
    ],
    mismatches: [
      { t: "The invoice does not carry everything", b: "If customs and transport are on the supplier's own invoice, Odoo brings them into cost automatically. If they are paid to a shipping company or to customs directly, you need Landed Costs, otherwise they stay as an expense against inventory rather than inside it." }
    ],
    odoo: "Purchase → Bills for the invoice. Then Inventory → Operations → Landed Costs to spread customs and transport over the receipt."
  },
  quiz: {
    theory: [
      { q: "Which of these costs is included in the cost of purchase of inventory?", opts: ["Recoverable VAT", "Non-refundable customs duties", "Selling expenses", "General administrative expenses"], a: 1, why: "Cost of purchase includes customs and non-refundable taxes. Recoverable tax is not included, and selling and administrative expenses are recorded as expenses.", ref: "IAS 2.11" },
      { q: "How are trade discounts and rebates treated?", opts: ["Recorded as income", "Deducted from the cost of purchase", "Spread over the financing period", "Added to cost"], a: 1, why: "Trade discounts, rebates and similar items are deducted when determining the cost of purchase, not treated as income.", ref: "IAS 2.11" },
      { q: "A company received goods and paid a shipping company 8,000 to move them to the warehouse. The right treatment is:", opts: ["Freight expense in profit or loss", "Added to the cost of purchase of the inventory", "Charged to the supplier account", "Spread over the financing period"], a: 1, why: "Transport and handling are costs directly attributable to acquiring the goods, so they go into the cost of purchase.", ref: "IAS 2.11" }
    ],
    practical: {
      q: "The company bought 800 units. The invoice was 240,000, with a 10% trade discount, non-refundable customs of 30,000, transport to the warehouse of 8,000 paid in cash, storage costs of 6,000 and administrative expenses of 9,000. Work out the total cost of purchase and the cost per unit, and say how each of the other items is treated.",
      steps: ["Invoice after the discount = 240,000 − 24,000 = 216,000", "Customs + transport = 30,000 + 8,000 = 38,000, charged to cost", "Cost of purchase = 216,000 + 38,000 = 254,000", "Cost per unit = 254,000 ÷ 800 = 317.5", "Storage of 6,000 is an expense (it is not a production stage), and administrative expenses of 9,000 are an expense"],
      entries: [
        { title: "Purchase entry", rows: [{ side: "Dr", acct: "Inventory", amt: "254,000" }, { side: "Cr", acct: "Payables", amt: "216,000" }, { side: "Cr", acct: "Cash (customs and transport)", amt: "38,000" }] }
      ],
      note: "The 15,000 of storage and administration is recorded as an expense in the period it happens, not against inventory."
    }
  }
};

window.IAS2_EN.topics[2] = {
  id: "t3", n: 3,
  title: "Cost of conversion",
  hook: "Direct labour is easy. The problem is production overheads",
  episode: { n: 3, name: "Cost of conversion", video: "15-sMqF2-QStZv5IMG5GuS0MvzRqjzwGL" },
  paras: ["IAS 2.12", "IAS 2.13"],
  explain: [
    "You buy materials, machines and people work on them, and a product comes out. Every pound you spend in that story falls into one of two kinds: a cost you can pin on a particular unit, and a cost you cannot. The whole topic is the difference between the two, and then how to share the second kind out over the units.",
    "If you can say 'this unit consumed that', the cost is direct. A table takes 5 kilos of wood at 100, and a worker spends two hours on it at 30 an hour, so 60, giving 160 of direct cost. Direct cost moves exactly with output: 10 tables is 1,600 and 20 tables is 3,200. No rate, no allocation, no judgement.",
    "Factory rent, machine depreciation, the production supervisor's salary, maintenance, factory lighting and power. You pay them every month as one lump, and you cannot say how much of the rent belongs to table number 312. And if the factory sits idle for a week, you still pay them. The Standard calls them production overheads, and they are where the trouble starts.",
    "The table sitting in the warehouse has to carry its share of the factory rent, otherwise inventory ends up cheaper than it really cost. But you cannot charge a whole month's costs onto this month's units by feel, and you cannot push it all to expense and say it is not your problem. You need a rule that gives an amount per unit, and that rule is the absorption rate.",
    "A bus with 50 seats. Maximum capacity is 50: every seat filled, no breaks, no maintenance, a number on paper. Normal capacity is what you actually fill on average over periods, after allowing for planned maintenance, holidays and normal stoppages, say 40. Actual production is what you really carried this month, say 32. Idle capacity, or unused capacity, is the gap between normal and actual, 8 seats you paid for and did not use. When the Standard says normal capacity, it means the 40, the number the fixed cost is spread over.",
    "Fixed absorption rate = fixed production overheads / normal capacity. Not / actual production, and that is the most important line in the whole topic. In the example: 200,000 of fixed cost for the year / 2,500 units of normal capacity = 80 on every unit.",
    "Fixed production overheads for the year are 200,000: factory rent, machine depreciation, the supervisor's salary, maintenance. They are paid whether you produce or not, which is why they are called fixed.",
    "Normal capacity is 2,500 units a year, after deducting planned maintenance and normal stoppages. This is the number you divide by, not actual production.",
    "Fixed absorption rate = 200,000 / 2,500 = 80 per unit. Forget actual production for a moment; so far we are only working out the rate.",
    "You actually produced 2,000 units, so the part of the fixed cost absorbed into inventory = 2,000 x 80 = 160,000.",
    "Variable overheads are 32 per unit, and they are charged on actual production because they only arise when you produce: 2,000 x 32 = 64,000. Total going into inventory = 160,000 + 64,000 = 224,000, which is 112 per unit.",
    "Of the 200,000 only 160,000 was absorbed, so 40,000 is left. That 40,000 belongs to the 500 units (2,500 - 2,000) you did not produce. It does not go into inventory; it goes to expense of the period, and that is what makes the loss visible instead of hiding inside the stock.",
    "If you divided 200,000 by actual production of 2,000, the rate would come out at 100. Then the less you produce the more expensive each unit becomes, inventory is measured above its cost, and the loss disappears into the stock. The Standard wants the opposite: the rate stays stable, and the part you did not use shows up as a loss in the same year.",
    "Direct cost follows the unit. Indirect cost is a fixed monthly lump that gets spread with a rate. The rate is calculated on normal capacity. What you produced carries its share, and what you did not produce goes to expense. Variable overheads are charged on actual production because they only appear with output. That is the same rule as in paragraph 13."
  ],
  explainHeads: [
    "Start here: what actually happens in a factory",
    "Kind one: a direct cost that sticks to the unit",
    "Kind two: an indirect cost that is there whether you produce or not",
    "The problem: inventory has to carry its share, so how?",
    "Four words about capacity, using a bus",
    "The fixed absorption rate: one division",
    "Step 1: the fixed cost you have",
    "Step 2: normal capacity",
    "Step 3: the rate",
    "Step 4: what was actually absorbed",
    "Step 5: the variable part",
    "Step 6: what is left over (idle capacity)",
    "Why divide by normal capacity and not actual?",
    "What to take away"
  ],
  calc: {
    title: "The example on one screen",
    rows: [["1) Fixed production overheads for the year", "200,000"], ["2) Normal capacity", "2,500 units"], ["3) Fixed rate = 200,000 / 2,500", "80 per unit"], ["4) Actual production", "2,000 units"], ["5) Fixed absorbed = 2,000 x 80", "160,000"], ["6) Variable absorbed = 2,000 x 32", "64,000"], ["7) Total into inventory", "224,000"], ["8) Cost per unit = 224,000 / 2,000", "112"], ["9) Fixed not absorbed (idle capacity) = 200,000 - 160,000", "40,000"]],
    total: ["Into inventory / to expense", "224,000 / 40,000"]
  },
  entries: [{
    title: "Absorbing the production overheads (same example)",
    rows: [
      { side: "Dr", acct: "Inventory", amt: "224,000" },
      { side: "Dr", acct: "Unallocated overhead (idle capacity)", amt: "40,000" },
      { side: "Cr", acct: "Manufacturing overheads incurred", amt: "264,000" }
    ],
    note: "First line: inventory's share of the fixed and variable cost (160,000 + 64,000). Second line: the 40,000 of idle capacity, a period expense. Third line: what was actually spent = 200,000 fixed + 64,000 variable = 264,000. Debits equal credits, and inventory did not take all of the 200,000."
  }],
  reality: {
    problems: [
      { t: "Absorbing on actual production", b: "The most common mistake: absorbing all the fixed costs into the units you actually produced. When production falls, the unit cost takes off, inventory is inflated, and the loss disappears from profit or loss and hides in the balance sheet." },
      { t: "Normal capacity means the highest output in the company's history", b: "Some people take their best month as normal capacity. The result is permanent under-absorption and a huge idle capacity figure every month. Normal capacity is an average under normal circumstances, not a record." },
      { t: "Right-of-use depreciation never absorbed", b: "The Standard names right-of-use assets explicitly among fixed production overheads. Plenty of companies forget that depreciation because it does not sit directly on the factory account." }
    ],
    judgements: [
      { t: "Estimating normal capacity", b: "The Standard gives no number. It is a management estimate: an average over periods or seasons, after deducting planned maintenance. It has to be written down and justified, because the auditor will ask about it and it drives the whole absorption." },
      { t: "Abnormally high production", b: "If production is above normal, the absorption per unit falls below the rate. This choice needs working: absorb at the full rate, which pushes inventory above cost, or reduce the rate the way the Standard wants?" },
      { t: "What counts as factory and what counts as administrative", b: "Factory management and production line supervision are cost of conversion. General management, sales and finance are expense. Mixing them changes the inventory figure and gross profit at the same time." }
    ],
    mismatches: [
      { t: "Odoo absorbs on the actual", b: "The system builds the manufacturing order cost from materials and actual work centres. There is no setting for normal capacity, so if production is below capacity you will absorb all the fixed cost into the units produced, and that is wrong under ¶13." }
    ],
    odoo: "Manufacturing → Orders: the manufacturing order cost = materials + work centre cost. Under-absorption has to be dealt with by a manual entry or an allocation across cost centres."
  },
  quiz: {
    theory: [
      { q: "Fixed production overheads are allocated on the basis of:", opts: ["Actual production", "Normal capacity", "The highest production in the company's history", "Maximum capacity"], a: 1, why: "Allocation is on normal capacity: the level expected on average under normal circumstances, allowing for planned maintenance.", ref: "IAS 2.13" },
      { q: "If production is below normal capacity, the unallocated fixed cost:", opts: ["Is charged to the units produced", "Is carried forward to the next period", "Is recorded as an expense in the same period", "Is charged to opening inventory"], a: 2, why: "The amount per unit does not rise because production was low, and the unallocated difference is an expense of the period in which it arose.", ref: "IAS 2.13" },
      { q: "In periods of abnormally high production, the fixed cost per unit:", opts: ["Rises", "Falls", "Stays the same", "Is not calculated"], a: 1, why: "It falls, so that inventory is not measured above cost.", ref: "IAS 2.13" }
    ],
    practical: {
      q: "Actual fixed production overheads are 300,000, normal capacity is 5,000 units, actual production is 4,000 units, and variable overheads are 40 per unit. Work out the fixed absorption rate, the fixed and variable amounts absorbed, the total absorbed into inventory, the amount that goes to expense, and write the entry.",
      steps: ["Fixed absorption rate = 300,000 ÷ 5,000 = 60 per unit", "Fixed absorbed = 4,000 × 60 = 240,000", "Variable absorbed = 4,000 × 40 = 160,000", "Total absorbed into inventory = 240,000 + 160,000 = 400,000", "Unabsorbed fixed = 300,000 − 240,000 = 60,000, which is a period expense"],
      entries: [
        { title: "Absorption entry", rows: [{ side: "Dr", acct: "Inventory", amt: "400,000" }, { side: "Dr", acct: "Unallocated overhead (idle capacity)", amt: "60,000" }, { side: "Cr", acct: "Manufacturing overheads incurred", amt: "460,000" }] }
      ],
      note: "The 60,000 is not absorbed into the unit and is not carried forward. It is an expense of the period in which it was incurred."
    }
  }
};
