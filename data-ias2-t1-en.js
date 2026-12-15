/* IAS 2 — Topics 1 to 3, English mirror of data-ias2-t1.js */
window.IAS2_EN = window.IAS2_EN || { topics: [], exam: null };

window.IAS2_EN.topics[0] = {
  id: "t1", n: 1,
  title: "Scope and definitions",
  hook: "What counts as inventory, and what is something else entirely",
  episode: { n: 1, name: "Scope and definitions", video: "1xNdD6MjUkWAyN-mjyG7ihy1LvgZl2EwE" },
  paras: ["IAS 2.6", "IAS 2.9"],
  explain: [
    "Picture yourself in the warehouse at year end, counting. Someone asks: is everything in this room inventory? No. Some of it is a fixed asset, some of it is not yours at all, and some of it really is inventory. The Standard does not ask where the thing is. It asks what it is and what it is for, and on that basis puts it in one of three buckets.",
    "Inventory is one of three things only: goods held for sale in your ordinary business; production still in process that is meant to be sold; or materials and supplies to be consumed in production or in providing a service. Take a bakery: flour and sugar (materials), dough proving (work in progress), bread on the shelf (finished goods). All three are inventory, each at a different stage.",
    "Machine spare parts, consumables used up in administration or selling (display samples among them), and goods you hold on consignment that are not yours. All of them are sitting in the warehouse, and none of them is inventory. Materials and supplies that will be consumed in production or in providing a service are inventory, even though they are not sold as they are. Spare parts are a fixed asset if they serve more than one period, and consignment goods are inventory for their owner, not for you. The first check in any audit is sorting the warehouse into those three buckets.",
    "You have a phone you want to sell for 1,000. But you must repair it for 100 and pay a 50 selling commission. What stays with you is 850. That is exactly net realisable value (NRV): the estimated selling price, less the cost of completion, less the cost necessary to make the sale.",
    "A selling price is a hope; NRV is money that arrives. The gap between them is the work still to be done and the costs still to be paid to make the sale. That is why the Standard measures at NRV and not at the price on the shelf label.",
    "Fair value (governed by IFRS 13) is the price you would receive to sell the asset in an orderly transaction between market participants at the measurement date. It is the market price between a willing seller and a willing buyer, not your own price after your own costs. NRV is about you and your costs; fair value is about the market. They are not substitutes, and you cannot calculate one and call it the other.",
    "Inventory is measured at the lower of cost and net realisable value. That line is the whole rule: if cost is lower, leave it; if NRV is lower, write it down. No choice, and no argument about the going concern basis.",
    "At every reporting date, not once at the end of the year. That means quarterly and half-yearly too. The reason is simple: prices move, and a cost that was sound in March can be too high in September.",
    "Someone says: cost 120, selling price 150, so there is a 30 profit and no need for any write-down. Wait. You still have to spend 25 to finish the product and 15 to sell it. So what reaches your pocket is 110, below the cost of 120.",
    "NRV = expected selling price 150 - cost of completion 25 - cost of sale 15 = 110 per unit.",
    "Cost is 120 and NRV is 110. Cost is higher, so inventory is written down to 110, and the 10 per unit is a loss in the same period. Holding 1,000 units? The write-down is 10,000, and inventory stands at 110,000 instead of 120,000.",
    "Inventory is not everything in the warehouse, it is three kinds only. Measurement is at the lower of cost and NRV, at every reporting date. NRV is the selling price less the cost of completion and the cost of sale. Fair value is something else entirely. And when NRV falls below cost, the difference is a loss now, not when you sell."
  ],
  explainHeads: [
    "Standing on the warehouse floor",
    "The three buckets that count as inventory",
    "Things that look like inventory but are not",
    "NRV: the number that actually reaches your pocket",
    "Why NRV and not the selling price?",
    "Fair value: a completely different number",
    "The rule you measure with",
    "When does the rule apply?",
    "The example: a product that costs 120 and sells for 150",
    "Step 1: work out NRV",
    "Step 2: compare with cost and write down",
    "What to take away"
  ],
  calc: {
    title: "The example on one screen",
    rows: [["1) Cost per unit", "120"], ["2) Expected selling price", "150"], ["3) Less cost of completion", "− 25"], ["4) Less cost of sale", "− 15"], ["5) NRV per unit = 150 - 25 - 15", "110"], ["6) Is cost above NRV?", "Yes, there is a write-down"], ["7) Write-down per unit = 120 - 110", "10"], ["8) Total write-down on 1,000 units", "10,000"]],
    total: ["Inventory stands at 1,000 x 110", "110,000"]
  },
  entries: [{
    title: "Write-down entry (1,000 units)",
    rows: [
      { side: "Dr", acct: "Inventory write-down loss", amt: "10,000" },
      { side: "Cr", acct: "Inventory", amt: "10,000" }
    ],
    note: "First line: the loss, recorded as an expense in the period the gap appears, not when the sale happens. Second line: the carrying amount of inventory itself comes down from 120,000 to 110,000. If the gap reverses later because the price recovers, it goes back as a reduction of the same expense, not as revenue."
  }],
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
    "The supplier's invoice arrives for 100,000, and the accountant books it as the cost of the goods and closes the file. A month later the warehouse manager says: this stock cost us more than that. Who is right? Both. The invoice is the starting point, not the cost.",
    "Customs, non-refundable taxes, transport and handling, and anything directly attributable to getting the goods in. All of it is charged to the cost of purchase. Think of buying a car from abroad: its price plus shipping plus customs is what it cost you, not the number on the paper.",
    "Ask yourself: if the goods had never arrived, would I still have paid this? If the answer is no, it belongs to the cost of the goods. Freight, insurance on the shipment, handling and unloading, customs clearance fees, buying agent commission. And if the answer is yes (administrative salaries, warehouse rent, advertising, general travel for the purchasing team), it is an expense, not cost.",
    "A 5% trade discount means you paid less, so the goods cost you less. You cannot record it as income or as discount received. That mistake leaves inventory higher than it is and gross profit better than reality, and the difference shows up all at once when you sell.",
    "VAT you will recover from the tax authority is not part of cost and not an expense: it sits in the tax account until you reclaim it. Only what you will not recover goes into cost. The rule: cost is the money that will not come back to you.",
    "Invoice 100,000, trade discount 5,000, customs 10,000, transport to the warehouse 5,000 paid in cash. Let us work it out slowly, step by step.",
    "100,000 - 5,000 = 95,000. That is what you actually owe the supplier after the discount.",
    "Customs 10,000 + transport 5,000 = 15,000. That is paid to someone else (customs and the carrier), it is not on the supplier's invoice, and it is still part of the cost of the goods because it is what got them in.",
    "95,000 + 15,000 = 110,000. With 1,000 units, the unit cost is 110 and not 100. The 10 per unit across 1,000 units is 10,000 that would have vanished if you had stopped at the invoice.",
    "Storage of 3,000 once the goods are ready, and administrative expenses of 4,000: both are expenses of the period, not inventory. Charge them and inventory is inflated, profit looks better than it is, and the loss turns up all at once later.",
    "Cost = the invoice less discounts, plus customs and non-refundable taxes, plus transport, handling and anything directly attributable. Recoverable tax stays out. And what you would have paid even if the goods never arrived stays out of cost too."
  ],
  explainHeads: [
    "The invoice arrived, and the story is not over",
    "Costs you pay that belong to the goods",
    "The question that settles directly attributable",
    "A discount reduces cost, it is not income",
    "Tax you will recover is not cost",
    "The episode example, slowly",
    "Step 1: start from the invoice and take off the discount",
    "Step 2: add what you paid to get the goods in",
    "Step 3: add them up",
    "Step 4: see what does not belong in cost",
    "What to take away"
  ],
  calc: {
    title: "The example on one screen",
    rows: [["1) Invoice price", "100,000"], ["2) Less trade discount 5%", "− 5,000"], ["3) Net owed to the supplier", "95,000"], ["4) Plus non-refundable customs", "+ 10,000"], ["5) Plus transport to the warehouse", "+ 5,000"], ["6) Cost of purchase", "110,000"], ["7) Number of units", "1,000"], ["8) Cost per unit = 110,000 / 1,000", "110"], ["9) Storage 3,000 and administrative expenses 4,000", "Expense, not inventory"]],
    total: ["Total cost of purchase", "110,000"]
  },
  entries: [{
    title: "Purchase entry (same example)",
    rows: [
      { side: "Dr", acct: "Inventory", amt: "110,000" },
      { side: "Cr", acct: "Payables", amt: "95,000" },
      { side: "Cr", acct: "Cash", amt: "15,000" }
    ],
    note: "First line: inventory at the full cost of 110,000 (95,000 + 15,000). Second line: the supplier is settled net of the discount at 95,000. Third line: the 15,000 paid in cash for customs and transport came out of inventory and not out of expense. Record it as an expense and inventory is understated while profit in the year of purchase looks higher than it is."
  }],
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
