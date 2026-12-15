/* IAS 2 — Topics 4 to 6, English mirror of data-ias2-t2.js */
window.IAS2_EN = window.IAS2_EN || { topics: [], exam: null };

window.IAS2_EN.topics[3] = {
  id: "t4", n: 4,
  title: "Other costs and exclusions",
  hook: "Any other cost: does it go into cost, or to expense?",
  episode: { n: 4, name: "Other costs and exclusions", video: "1MtOeGYK9Nj1R-NBw7kayDSKCiy6D6EA6" },
  paras: ["IAS 2.15", "IAS 2.16", "IAS 2.18"],
  explain: [
    "There are costs that turn up every month and nobody knows where to put them: a design for one customer, storage, waste, interest on a late payment. Getting it wrong hurts in both directions: charge them to inventory when they do not belong and profit looks better than it is this year and blows up next year. Push them to expense when they belong in inventory and inventory looks cheaper and profit falls.",
    "The Standard gives one test: any other cost goes into the cost of inventory on condition that it was incurred in bringing the inventory to its present location and condition. It does not have to be materials or labour; it can be the cost of designing a product for a specific customer, or certain non-production costs. What matters is that it served that bringing.",
    "Four things go to expense whatever happens: abnormal waste (of materials, labour or production), storage unless it is a necessary stage in production before a further production stage, administrative expenses that do not contribute to bringing inventory to its present location and condition, and selling costs. All four are an expense in the period they arise, not a cost of the unit.",
    "Storage between two manufacturing stages (fermentation, drying, chilling, maturing) is part of production, so it goes into cost. Storage of a finished product waiting to be sold is not production, so it is an expense. Ask yourself: while the goods are in that store, are they still being made, or waiting for a customer?",
    "If you buy goods for 400,000 payable in two years where the cash price is 340,000, the 60,000 difference is not the cost of goods, it is the price of time. It is recorded as interest over the financing period, and inventory is recorded at 340,000 only.",
    "Because charging that 60,000 to inventory turns a financing expense into an asset, makes the company look cheaper to finance than it is, and pushes the loss out to later. And where the difference is not material, or the period is short, you do not have to separate it, which is a practical expedient in the Standard.",
    "A company bought goods for 400,000 payable in two years, where the cash price is 340,000. In the same period it incurred storage of 12,000 after the product was finished, and abnormal waste of 7,000. Let us separate them one by one.",
    "Inventory = 340,000, and the supplier is owed 400,000 from the purchase date because that is what you owe, while the 60,000 sits as prepaid purchase interest (a prepaid expense), so the net liability in the statement of financial position is 340,000.",
    "The 60,000 is spread as interest over the two years: 30,000 a year (straight line; for more precision, the effective interest rate on the remaining balance). Each month: Dr Finance cost 2,500 / Cr Prepaid purchase interest 2,500, which is 30,000 a year and 60,000 over two years, so the prepaid is fully released and the net liability reaches 400,000 by the end of year two, never touching inventory.",
    "12,000 + 7,000 = 19,000. The expense of one year is 30,000 finance cost plus 19,000 = 49,000, and the cumulative expense over the two years is 60,000 + 19,000 = 79,000. The table closes on 340,000 inventory and 79,000 over the two years, and the 79,000 is not one item: 60,000 finance cost over the two years, and 12,000 storage plus 7,000 waste that the Standard keeps out of inventory. The entry is where the split happens, which is why inventory stays at 340,000.",
    "Every transaction has three moments: the purchase or the incurrence, the accrual, and the settlement. What sits in the statement of financial position is what is still owed at that date, not the total that will eventually be paid. See it in the entries below. Some textbooks show the same 60,000 as a discount deducted from the payable instead of a prepaid expense; both reach the same net liability of 340,000 and the same 60,000 of finance cost over two years, and we show the prepaid because it makes the deferred expense visible.",
    "IAS 23: where the inventory itself is a qualifying asset (it takes a long time to get ready for sale or use), borrowing costs are capitalised into its cost. That is a separate rule from the deferred purchase in IAS 2.18, which stays interest over the financing period.",
    "Any other cost: if it served bringing the goods to their present location and condition it goes into cost, otherwise it is an expense. Storage between stages is cost, storage after completion is an expense. Abnormal waste, administrative costs and selling costs are always an expense. And interest on a deferred purchase is a finance expense, not the cost of goods."
  ],
  explainHeads: [
    "The question that comes up every month: inventory or expense?",
    "One test settles it: did the cost bring the goods to their present location and condition?",
    "Four things that go to expense whatever happens",
    "Storage: when is it a cost?",
    "Deferred purchase: the difference is not the price of the goods",
    "Why can it not be charged to inventory?",
    "The example, step by step",
    "Step 1: inventory at the cash price",
    "Step 2: interest over the financing period",
    "Step 3: the 79,000 is not one thing",
    "Three moments in any transaction",
    "IAS 23: when inventory is a qualifying asset",
    "What to take away"
  ],
  calc: {
    title: "The example on one screen",
    rows: [["1) Amount due in two years", "400,000"], ["2) Cash price", "340,000"], ["3) Difference = finance cost", "60,000"], ["4) Finance cost of one year = 60,000 / 2", "30,000"], ["5) Finance cost per month = 30,000 / 12", "2,500"], ["6) Inventory is recorded at", "340,000"], ["7) Payable to the supplier (gross)", "400,000"], ["8) Prepaid purchase interest at inception", "60,000"], ["9) Net liability at inception = 400,000 − 60,000", "340,000"], ["10) Prepaid purchase interest after one year", "30,000"], ["11) Net liability after one year = 400,000 − 30,000", "370,000"], ["12) Prepaid purchase interest after two years", "0"], ["13) Net liability after two years", "400,000"], ["14) Storage expensed as incurred", "12,000"], ["15) Waste expensed as incurred", "7,000"], ["16) Storage and waste = 12,000 + 7,000", "19,000"], ["17) Expense of the period = 30,000 + 12,000 + 7,000", "49,000"], ["18) Cumulative expense over two years = 60,000 + 19,000", "79,000"]],
    total: ["Inventory on the balance sheet / cumulative expense over two years", "340,000 / 79,000"]
  },
  entries: [{
    title: "Deferred purchase entry (gross)",
    rows: [
      { side: "Dr", acct: "Inventory", amt: "340,000" },
      { side: "Dr", acct: "Prepaid purchase interest", amt: "60,000" },
      { side: "Cr", acct: "Payables", amt: "400,000" }
    ],
    note: "The supplier is owed 400,000 because that is what you owe. The 60,000 is not inventory and not an expense today, it is prepaid purchase interest (a prepaid expense), so the net liability in the statement of financial position is 340,000 at purchase."
  }, {
    title: "Release of the prepaid interest (each month)",
    rows: [
      { side: "Dr", acct: "Finance cost", amt: "2,500" },
      { side: "Cr", acct: "Prepaid purchase interest", amt: "2,500" }
    ],
    note: "It repeats for 24 months, which is 30,000 a year. The release is monthly so the expense matches the revenue of each month; the period follows the company's policy, and monthly is what matches the interest to the month."
  }, {
    title: "Settlement entry",
    rows: [
      { side: "Dr", acct: "Payables", amt: "400,000" },
      { side: "Cr", acct: "Cash", amt: "400,000" }
    ],
    note: "At the end of the two years you pay what you owe in full: the liability closes and cash falls by 400,000."
  }, {
    title: "Storage and abnormal waste in the same period",
    rows: [
      { side: "Dr", acct: "Storage expense", amt: "12,000" },
      { side: "Dr", acct: "Abnormal waste", amt: "7,000" },
      { side: "Cr", acct: "Cash (or payables)", amt: "19,000" }
    ],
    note: "Storage and waste are expensed in their period and never enter inventory, so inventory stays at 340,000. If they are charged by the goods supplier, the credit goes to payables instead of cash."
  }],
  concept: [{
    title: "Moment 1: cash purchase",
    rows: [
      { side: "Dr", acct: "Inventory", amt: "340,000" },
      { side: "Cr", acct: "Cash", amt: "340,000" }
    ],
    note: "Inventory comes in and cash goes out, with no liability left on the company."
  }, {
    title: "Moments 1 and 2: deferred purchase",
    rows: [
      { side: "Dr", acct: "Inventory", amt: "340,000" },
      { side: "Dr", acct: "Prepaid purchase interest", amt: "60,000" },
      { side: "Cr", acct: "Payables", amt: "400,000" }
    ],
    note: "The supplier is owed 400,000, and the 60,000 prepaid brings the net liability to 340,000. It is released monthly: Dr Finance cost 2,500 / Cr Prepaid purchase interest 2,500, until the net liability reaches 400,000."
  }, {
    title: "Moment 3: settlement",
    rows: [
      { side: "Dr", acct: "Payables", amt: "400,000" },
      { side: "Cr", acct: "Cash", amt: "400,000" }
    ],
    note: "The liability closes and cash falls by the amount agreed."
  }, {
    title: "Any expense: when it is incurred",
    rows: [
      { side: "Dr", acct: "Storage expense", amt: "12,000" },
      { side: "Cr", acct: "Payables", amt: "12,000" }
    ],
    note: "The expense is recognised as soon as it is incurred, and the liability is recorded at the same moment."
  }, {
    title: "Any expense: when it is paid",
    rows: [
      { side: "Dr", acct: "Payables", amt: "12,000" },
      { side: "Cr", acct: "Cash", amt: "12,000" }
    ],
    note: "When you pay, the liability closes and cash falls, and the expense is not recorded a second time."
  }],
  reality: {
    problems: [
      { t: "Every expense gets charged to inventory", b: "Any administrative expense gets charged to inventory on the argument that it served the inventory. The result is inflated inventory and profit that looks better, then a blow-up in the year of sale." },
      { t: "Storage always inside cost", b: "Warehouse rent, storage staff and insurance on the goods get charged to inventory. The Standard excludes them unless they are a necessary stage in production before a further production stage." },
      { t: "Interest on deferred terms inside cost", b: "If you buy on deferred terms at a higher price than the cash price, the difference goes into the cost of inventory. That turns a financing expense into an asset, and the company looks cheaper to finance than it is." }
    ],
    judgements: [
      { t: "Storage as a production stage, or storage of finished goods?", b: "Storage between two manufacturing stages (fermentation, drying, chilling, maturing) goes into cost because it is part of production. Storage of a finished product waiting to be sold is an expense. The production process map decides it." },
      { t: "Administrative expenses that serve inventory", b: "Not every administrative expense is excluded. If the expense genuinely contributes to bringing inventory to its present location and condition, it goes into cost. If it does not contribute, it is an expense. The test is actual contribution, not the name of the account." },
      { t: "Is there a financing element?", b: "If the gap between the deferred price and the cash price is not material, or the deferral is short, you do not have to separate it. If the period is long and the difference is large, you must separate it at an appropriate rate of interest. That is a judgement that needs documenting." }
    ],
    mismatches: [
      { t: "Odoo does not separate the financing element", b: "A distant due date on a purchase bill records the whole difference in the purchase price. You need a manual interest entry over the financing period, otherwise inventory is inflated and the expense disappears." }
    ],
    odoo: "Nothing stops you charging storage or waste to inventory; it takes a manual entry or an allocation to an expense account. Deferred purchase comes from Purchase → Bills with a due date, and the interest is a manual entry."
  },
  quiz: {
    theory: [
      { q: "Which of these is recorded as an expense in the period it arises?", opts: ["Customs on goods purchased", "Transport of the goods to the warehouse", "Storage costs not necessary for production", "Direct materials"], a: 2, why: "Storage is recorded as an expense unless it is a necessary stage in production before a further production stage.", ref: "IAS 2.16" },
      { q: "If a purchase is on deferred terms and carries a financing element, the difference between the cash price and the amount paid later:", opts: ["Is added to the cost of inventory", "Is recorded as interest over the financing period", "Is deferred as income", "Is not recorded"], a: 1, why: "The financing element is recorded as interest over the financing period, not as part of the cost of inventory.", ref: "IAS 2.18" },
      { q: "The cost of designing a product for a specific customer, incurred before production and specific to that product:", opts: ["Is an expense in the period it arises", "Goes into the cost of inventory because it brings the product to its present condition", "Is spread over 5 years", "Is charged directly to the customer"], a: 1, why: "The Standard gives the cost of designing a product for a specific customer as an example of costs that may be charged to inventory, because they bring the inventory to its present condition.", ref: "IAS 2.15" }
    ],
    practical: {
      q: "A company bought goods for 400,000 payable in two years, where the cash price is 340,000. In the same period it incurred storage of 12,000 after the product was finished, and abnormal waste of 7,000. Required: how do you record the purchase, what happens to the storage and the waste, and the entries.",
      steps: ["Inventory is recorded at the cash price = 340,000, with the payable at 400,000 and 60,000 prepaid interest", "The difference = 400,000 − 340,000 = 60,000 is interest over the financing period (two years)", "The prepaid interest is released at 2,500 a month (30,000 a year), so it is fully gone and the net liability reaches 400,000 at the end of the two years", "Storage of 12,000 is an expense in its period and never enters inventory", "Abnormal waste of 7,000 is an expense in its period and never enters inventory", "Expense of the period = 30,000 + 12,000 + 7,000 = 49,000, and cumulative expense over two years = 60,000 + 12,000 + 7,000 = 79,000, and inventory stays at 340,000"],
      entries: [
        { title: "Deferred purchase entry", rows: [{ side: "Dr", acct: "Inventory", amt: "340,000" }, { side: "Dr", acct: "Prepaid purchase interest", amt: "60,000" }, { side: "Cr", acct: "Payables", amt: "400,000" }] },
        { title: "Release of the prepaid interest (each month)", rows: [{ side: "Dr", acct: "Finance cost", amt: "2,500" }, { side: "Cr", acct: "Prepaid purchase interest", amt: "2,500" }] },
        { title: "Settlement entry", rows: [{ side: "Dr", acct: "Payables", amt: "400,000" }, { side: "Cr", acct: "Cash", amt: "400,000" }] },
        { title: "Storage and abnormal waste entry", rows: [{ side: "Dr", acct: "Storage expense", amt: "12,000" }, { side: "Dr", acct: "Abnormal waste", amt: "7,000" }, { side: "Cr", acct: "Cash (or payables)", amt: "19,000" }] }
      ],
      note: "The supplier is owed 400,000 at purchase, the 60,000 prepaid interest brings the net liability to 340,000, and it is released at 2,500 a month until it is gone and the net liability reaches 400,000. The storage and waste of 19,000 are expensed in their period, so the expense of the period is 49,000 and the cumulative expense over two years is 79,000, with inventory staying at 340,000."
    }
  }
};

window.IAS2_EN.topics[4] = {
  id: "t5", n: 5,
  title: "Measurement techniques",
  hook: "Standard cost and the retail method: allowed, on one condition",
  episode: { n: 5, name: "Measurement techniques", video: "1OrSV0kl67Dc3HI7IKeHvkMSkS3LMdYR2" },
  paras: ["IAS 2.21", "IAS 2.22"],
  explain: [
    "There are two techniques used in practice to cost inventory with less effort: standard cost and the retail method. Both are allowed by the Standard on one condition: the result approximates actual cost. They are allowed because they reach the same figure faster, not because you like them. That condition is what makes them a tool rather than a trick.",
    "If you produce the same product every month, you already know roughly how many kilos of material, how many labour hours and how much power each unit takes. You work out a standard cost from those numbers and use it instead of costing every production order from scratch. The Standard says: take account of the normal levels of materials, labour, efficiency and capacity utilisation, and review it regularly.",
    "A standard cost set two years ago, with prices and efficiency since moved, so the variance is now 15% or 20% of cost. Then the figure is not an approximation, it is a wrong number. The Standard says review it regularly, and that is exactly what gets forgotten because nobody asks.",
    "In retail you have thousands of items whose price changes every week, and costing each item is not practical. The method: take the goods at selling value, deduct the appropriate gross margin percentage, and what is left is cost. Example: goods with a selling value of 200,000 at a 35% margin give a cost of 130,000.",
    "The percentage is calculated for each sales department because department margins differ, and it takes account of goods that have been marked down. Use one percentage for the whole store, or forget the marked-down goods, and the figure comes out wrong in every department.",
    "A department holds goods with a selling value of 480,000 at a 30% margin, and it also holds marked-down goods with a selling value of 60,000 whose margin is now 10%. Let us work it out slowly.",
    "480,000 - 60,000 = 420,000 at the original price, and 60,000 marked down. You have to separate them because the margin on each part is different.",
    "420,000 x (1 - 30%) = 294,000 for the ordinary part. And 60,000 x (1 - 10%) = 54,000 for the marked-down part.",
    "Total = 294,000 + 54,000 = 348,000. Had you simply applied 30% to everything, you would have got 336,000, which is 12,000 below the truth. That is exactly what the Standard guards against when it says the percentage takes account of marked-down goods.",
    "Standard cost and the retail method are allowed provided the result approximates cost. Standard cost is compared regularly and revised in the light of conditions. The retail method uses a percentage per department and accounts for markdowns. And when the result drifts away from cost, the fault is in the method itself, not in the adjustment."
  ],
  explainHeads: [
    "A convenience, not a policy choice",
    "Standard cost: you already know the unit cost",
    "The problem: a stale standard nobody reviewed",
    "The retail method: from the shelf price back to cost",
    "A percentage per department, and never forget markdowns",
    "The example: a department with marked-down goods",
    "Step 1: separate the ordinary from the marked down",
    "Step 2: cost each part",
    "Step 3: add them up and compare with the naive answer",
    "What to take away"
  ],
  calc: {
    title: "The example on one screen",
    rows: [["1) Goods at selling price (ordinary part)", "420,000"], ["2) Less 30% margin", "− 126,000"], ["3) Cost of the ordinary part", "294,000"], ["4) Marked-down goods at selling price", "60,000"], ["5) Less 10% margin", "− 6,000"], ["6) Cost of the marked-down part", "54,000"], ["7) Total cost", "348,000"], ["8) One 30% rate on everything (12,000 too low)", "336,000"]],
    total: ["Cost of inventory under the retail method", "348,000"]
  },
  entries: [{
    title: "Receipt entry at standard cost",
    rows: [
      { side: "Dr", acct: "Inventory (at standard)", amt: "120,000" },
      { side: "Dr", acct: "Standard cost variance", amt: "4,000" },
      { side: "Cr", acct: "Goods received not invoiced", amt: "124,000" }
    ],
    note: "First line: inventory at standard cost of 120,000. Second line: the 4,000 gap between standard and actual, which is closed to profit or loss at the end of the period and not carried in inventory. Third line: what was actually received, 124,000. If the gap grows every month, the standard itself is wrong and has to be reviewed."
  }],
  reality: {
    problems: [
      { t: "A stale standard nobody reviewed", b: "A standard cost set years ago, with prices and efficiency long since moved, so the variance is now 15% or 20% of cost. The Standard says review regularly, and that gets ignored because nobody asks." },
      { t: "One margin for the whole store", b: "In the retail method, a single margin percentage across every department when in reality the departments differ a lot. The result is inventory valued wrongly in every department." },
      { t: "Variances piling up in inventory", b: "The variance gets charged to inventory instead of being closed to profit or loss, so it keeps piling up and hides a costing problem for years." }
    ],
    judgements: [
      { t: "When does standard cost 'approximate' cost?", b: "The Standard sets no percentage. In practice, if the total variance is small and moves randomly around zero, the standard is sound. If the variance has a consistent direction, the standard has gone wrong. That is a judgement you have to put a number on and defend." },
      { t: "Retail method: a percentage for each department", b: "The percentage is calculated for each sales department and takes account of marked-down goods. The decision needs enough real sales and cost data to compute it, otherwise the figure is a guess." },
      { t: "The retail method is not for everything", b: "The Standard describes it for retail with many items that change quickly and carry similar margins. Using it in a manufacturer, or on items with widely different margins, is the wrong call even if the result looks reasonable." }
    ],
    mismatches: [
      { t: "The retail method does not exist in Odoo", b: "Odoo has FIFO, Average and Standard only. The retail method needs a calculation outside the system and the result loaded back, or a custom report." }
    ],
    odoo: "Inventory → Configuration → Product Categories → Costing Method = Standard Price. Variances come from Adjust Valuation, or from a calculation outside the system in the retail case."
  },
  quiz: {
    theory: [
      { q: "Using standard cost is allowed on condition that:", opts: ["It stays fixed every year", "The results approximate cost", "It is used together with LIFO", "The auditor agrees"], a: 1, why: "Standard cost and the retail method are allowed as a convenience provided the result approximates cost, and standard cost is reviewed regularly.", ref: "IAS 2.21" },
      { q: "Under the retail method, how is the cost of inventory worked out?", opts: ["Selling price less the appropriate gross margin percentage", "Selling price", "Average cost", "The price of the latest purchase"], a: 0, why: "The selling value is reduced by the gross margin percentage, and that percentage takes account of goods whose price has been marked down.", ref: "IAS 2.22" },
      { q: "Standard cost must:", opts: ["Stay fixed so comparisons hold", "Be reviewed and revised in the light of current conditions", "Change every month", "Match the latest purchase"], a: 1, why: "The Standard says standard cost is reviewed regularly and revised where necessary in the light of current conditions.", ref: "IAS 2.21" }
    ],
    practical: {
      q: "A sales department holds goods with a selling value of 480,000 and the appropriate gross margin for the department is 30%. It also holds marked-down goods with a selling value of 60,000 whose margin is now 10%. Work out the cost of inventory using the retail method.",
      steps: ["Goods at the original price = 480,000 − 60,000 = 420,000, cost = 420,000 × (1 − 30%) = 294,000", "Marked-down goods = 60,000, cost = 60,000 × (1 − 10%) = 54,000", "Total cost = 294,000 + 54,000 = 348,000", "So a single 30% rate on everything would have given 336,000, which is 12,000 below the true figure"],
      note: "That is exactly why the Standard says the percentage takes account of marked-down goods, and is calculated for each department."
    }
  }
};

window.IAS2_EN.topics[5] = {
  id: "t6", n: 6,
  title: "Cost formulas",
  hook: "FIFO or average? And the choice is not a matter of taste",
  episode: { n: 6, name: "Cost formulas", video: "1UY-qK7rmq7SD58gT25bu-e2AY9zhMtph" },
  paras: ["IAS 2.23", "IAS 2.25", "IAS 2.27"],
  explain: [
    "You bought 300 units at 120, then 400 units at 140, then sold 500. The question: what did those 500 units cost? There is no single right answer in nature. There are two permitted methods and one prohibited one. And the choice is not a matter of taste, it is an accounting policy you write down and apply consistently.",
    "If an item is not interchangeable (a machine to a bespoke specification, a specific property unit, goods made for one project), you must identify its cost individually: specific identification. That is mandatory, not a choice, and it needs real records (serial or lot numbers), otherwise you cannot apply it.",
    "Everything else: FIFO or weighted average. FIFO means what arrived first is sold first, so what is left in inventory carries the most recent prices. Weighted average means the unit cost is the average of everything you hold (opening plus what came in during the period). LIFO is prohibited by the Standard, even though it lowers tax when prices rise.",
    "The same cost formula applies to all inventory of a similar nature and use. Raw materials for two different production lines can justify two formulas, while a single line of trading goods needs one. And the justification belongs in the accounting policy, not in a verbal explanation to the auditor.",
    "There are two kinds of average: periodic, calculated once at the end of the period, and moving, calculated with every receipt. Periodic is simpler, moving is more accurate when prices move fast and volumes are large. Whatever you choose has to stay fixed, and changing it is treated as a change of policy, not a correction of a mistake.",
    "The same movement: 300 units at 120, a purchase of 400 units at 140, and a sale of 500 units. Let us cost it both ways and see where the difference comes from.",
    "300 x 120 = 36,000, and 400 x 140 = 56,000. Total 92,000 over 700 units. That figure does not change with the method; what changes is how it is split between what was sold and what is left.",
    "Sold 500: the first 300 from the opening balance (36,000) plus 200 from the new purchase (200 x 140 = 28,000) = 64,000 cost of sales. Remaining 200 units x 140 = 28,000.",
    "Average = 92,000 / 700 = 131.43 per unit. Cost of sales 500 x 131.43 = 65,714, and the balance 200 x 131.43 = 26,286.",
    "The difference is 1,714. FIFO gives a lower cost of sales (so a higher profit) and a balance at the most recent prices, while the average spreads the difference. The total under both is 92,000, and the whole difference sits in the split.",
    "Items that are not interchangeable: specific identification. Everything else: FIFO or average, with LIFO prohibited. The same formula for inventory of a similar nature and use. Your choice changes gross profit and the balance, not the total. That is why changing it is treated as a change of policy."
  ],
  explainHeads: [
    "The problem: the same item bought at different prices",
    "Items with no substitute: identify them individually",
    "Everything else: FIFO or average, and LIFO is out",
    "The rule of consistent use",
    "Average: periodic or moving?",
    "The example: the same movement under both methods",
    "Step 1: total available",
    "Step 2: FIFO",
    "Step 3: weighted average",
    "Step 4: the difference and what it does",
    "What to take away"
  ],
  calc: {
    title: "The example on one screen",
    rows: [["1) Opening inventory", "300 x 120 = 36,000"], ["2) Purchases", "400 x 140 = 56,000"], ["3) Total available", "92,000 over 700 units"], ["4) FIFO: cost of sales", "64,000"], ["5) FIFO: closing inventory", "28,000"], ["6) Average per unit = 92,000 / 700", "131.43"], ["7) Average: cost of sales", "65,714"], ["8) Average: closing inventory", "26,286"], ["9) Difference in cost of sales", "1,714"]],
    total: ["The total under both methods", "92,000"]
  },
  entries: [{
    title: "Cost of sales entry (FIFO)",
    rows: [
      { side: "Dr", acct: "Cost of sales", amt: "64,000" },
      { side: "Cr", acct: "Inventory", amt: "64,000" }
    ],
    note: "Under the average the entry would be 65,714. Note that the total under both is 92,000, and what changes is the split between the expense and the balance. The 1,714 is not money lost, it is where the figure sits in the statement: a higher profit this year with a higher balance, or the other way round."
  }],
  reality: {
    problems: [
      { t: "LIFO in the books", b: "Companies use LIFO because it lowers tax when prices rise. The Standard prohibits it, and the statements end up non-compliant. The fix is not an adjustment, it is a change of policy with retrospective treatment." },
      { t: "Different formulas for the same kind of stock", b: "The same item under two formulas in two warehouses, or in two companies in the same group. The Standard wants the same formula for inventory of a similar nature and use." },
      { t: "The average is calculated on the old balance only", b: "People calculate the average on opening inventory and forget purchases during the period. The result is a wrong cost of sales and a wrong closing balance." },
      { t: "Specific identification without the records", b: "You say you use specific identification and you have no serial number or lot number for each item. You cannot apply it, and in that case you need a permitted formula." }
    ],
    judgements: [
      { t: "What does 'similar nature and use' mean?", b: "The same kind of goods and the same way they are used in the business. Raw materials for two different production lines can justify two formulas, while one line of trading goods needs one formula. The decision belongs in the accounting policy." },
      { t: "Periodic or moving average?", b: "The Standard leaves it to the company's circumstances. Periodic is simpler, moving is more accurate when prices move fast and volumes are large. Whatever you choose has to stay fixed, and a change is treated as a change of policy." },
      { t: "Specific identification for expensive items", b: "Expensive items set aside for a project (machines, equipment, specific property units) are the typical case. But repeat stock with the same specification is interchangeable, so specific identification is not allowed for it." }
    ],
    mismatches: [
      { t: "Odoo matches the Standard on this point", b: "Odoo has FIFO, Average and Standard, and no LIFO. So if you come from an old system on LIFO, you have to convert to a permitted method, and the difference hits the opening balances." }
    ],
    odoo: "Inventory → Configuration → Product Categories → Costing Method = FIFO / Average / Standard. Reports come from Inventory → Reporting → Valuation. Set Tracking = Serial / Lot number if you are going to use specific identification."
  },
  quiz: {
    theory: [
      { q: "Specific identification of the cost of items is required when the items:", opts: ["Are similar and repetitive", "Are not interchangeable, or are segregated for a specific project", "Have fallen in price", "Are imported"], a: 1, why: "Items that are not interchangeable, and goods or services produced and segregated for specific projects, have their cost determined by identifying the individual items.", ref: "IAS 2.23" },
      { q: "The cost formulas permitted for inventory other than the items in ¶23:", opts: ["FIFO or weighted average", "FIFO or LIFO", "LIFO or average", "Any formula"], a: 0, why: "FIFO or weighted average are permitted. LIFO is not.", ref: "IAS 2.25" },
      { q: "A company must use the same cost formula for:", opts: ["All inventory", "Inventory of a similar nature and use", "Each department separately", "Imported inventory only"], a: 1, why: "The same formula applies to all inventory of a similar nature and use, and a different formula can be justified for inventory of a different nature.", ref: "IAS 2.25" }
    ],
    practical: {
      q: "Opening inventory of 400 units at 50 each, a purchase of 600 units at 65 each, and a sale of 700 units. Work out the cost of sales and the closing inventory under FIFO and under the weighted average method, and compare them.",
      steps: ["Total available = 400×50 + 600×65 = 20,000 + 39,000 = 59,000 over 1,000 units", "FIFO: cost of sales = 400×50 + 300×65 = 20,000 + 19,500 = 39,500", "FIFO: closing inventory = 300×65 = 19,500", "Average = 59,000 ÷ 1,000 = 59 per unit", "Average: cost of sales = 700×59 = 41,300, and closing inventory = 300×59 = 17,700", "Difference in cost of sales = 41,300 − 39,500 = 1,800 (FIFO is lower, so gross profit is higher)"],
      entries: [
        { title: "Cost of sales entry (FIFO)", rows: [{ side: "Dr", acct: "Cost of sales", amt: "39,500" }, { side: "Cr", acct: "Inventory", amt: "39,500" }] }
      ],
      note: "The total under both is 59,000. The difference is that FIFO leaves the balance at the most recent prices, while the average spreads the difference between the two."
    }
  }
};
