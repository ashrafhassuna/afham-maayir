/* IAS 2 — Topics 4 to 6, English mirror of data-ias2-t2.js */
window.IAS2_EN = window.IAS2_EN || { topics: [], exam: null };

window.IAS2_EN.topics[3] = {
  id: "t4", n: 4,
  title: "Other costs and exclusions",
  hook: "Any other cost: does it go into cost, or to expense?",
  episode: { n: 4, name: "Other costs and exclusions", video: "1MtOeGYK9Nj1R-NBw7kayDSKCiy6D6EA6" },
  paras: ["IAS 2.15", "IAS 2.16", "IAS 2.18"],
  explain: [
    "Any other cost goes into the cost of inventory on one condition: it was incurred in bringing the inventory to its present location and condition. The Standard's example: the cost of designing a product for a specific customer, or certain non-production costs.",
    "And four things go to expense in the period they arise: abnormal waste of materials, labour or production; storage costs, unless they are a necessary stage in production before a further production stage; administrative expenses that do not contribute to bringing inventory to its present location and condition; and selling costs.",
    "Deferred purchase: if the arrangement contains a financing element, the difference between the cash price and the amount paid later is recorded as interest over the financing period, not as part of the cost of inventory.",
    "One rule compresses those paragraphs: ask yourself, was this cost incurred to get the goods ready for sale, or did it happen after that, or for another reason? The first goes into cost, the second is an expense."
  ],
  explainHeads: ["The condition for any other cost", "Four things that go to expense", "Deferred purchase and the financing element", "The rule that compresses the paragraphs"],
  entries: [
    { title: "Entry to take storage and waste out of inventory", rows: [{ side: "Dr", acct: "Storage expense", amt: "8,000" }, { side: "Dr", acct: "Abnormal waste", amt: "5,000" }, { side: "Cr", acct: "Inventory", amt: "13,000" }], note: "The entry is made in the period the cost was incurred, not when the goods are sold." },
    { title: "Deferred purchase with a financing element", rows: [{ side: "Dr", acct: "Inventory (at the cash price)", amt: "100,000" }, { side: "Cr", acct: "Payables", amt: "100,000" }, { side: "Dr", acct: "Interest expense (over the financing period)", amt: "—" }, { side: "Cr", acct: "Payables", amt: "—" }], note: "Inventory is recorded at the cash price, and the difference is spread as interest over the financing period. If the difference is not material, you do not have to separate it." }
  ],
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
      q: "A company bought goods for 400,000 payable in two years, where the cash price is 340,000. In the same period it charged storage of 12,000 after the product was finished, and abnormal waste of 7,000. Required: how do you record the purchase, what happens to the storage and the waste, and the entries.",
      steps: ["Inventory is recorded at the cash price = 340,000", "The difference = 400,000 − 340,000 = 60,000 is interest over the financing period (two years)", "Storage of 12,000 is an expense (the product is finished and waiting to be sold)", "Abnormal waste of 7,000 is an expense", "Total coming out of inventory = 19,000"],
      entries: [
        { title: "Purchase entry", rows: [{ side: "Dr", acct: "Inventory", amt: "340,000" }, { side: "Cr", acct: "Payables", amt: "340,000" }] },
        { title: "Entry to take storage and waste out of inventory", rows: [{ side: "Dr", acct: "Storage expense", amt: "12,000" }, { side: "Dr", acct: "Abnormal waste", amt: "7,000" }, { side: "Cr", acct: "Inventory", amt: "19,000" }] }
      ],
      note: "The 60,000 is spread as interest over the two years, and does not go into the cost of inventory."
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
    "Techniques such as standard cost and the retail method are allowed as a convenience on one condition: the result approximates cost. They are not allowed as a policy choice you happen to like; they are allowed because they reach the same figure with less effort.",
    "Standard cost takes account of the normal levels of materials and supplies, labour, efficiency and capacity utilisation. It has to be reviewed regularly, and revised where necessary in the light of current conditions.",
    "The retail method is used in retail to measure a large volume of items that change quickly and carry a similar margin. Cost is determined by reducing the selling value by the appropriate percentage of gross margin. That percentage takes account of goods that have been marked down, and is calculated as an average for each sales department.",
    "And the practical condition: a stale standard cost nobody reviews is an estimate, not a cost. If the variance has grown large, the problem is in the standard itself, not in the adjustment."
  ],
  explainHeads: ["Standard cost and the retail method", "Standard cost", "The retail method", "The practical condition"],
  calc: {
    title: "The retail method",
    rows: [["Goods at selling price", "200,000"], ["Less gross margin 35%", "− 70,000"]],
    total: ["Estimated cost of inventory", "130,000"]
  },
  entries: [
    { title: "Entry for a receipt at standard cost", rows: [{ side: "Dr", acct: "Inventory (at standard)", amt: "120,000" }, { side: "Dr", acct: "Standard cost variance", amt: "4,000" }, { side: "Cr", acct: "Goods received not invoiced", amt: "124,000" }], note: "The 4,000 difference is closed to profit or loss at the end of the period. If the difference grows every month, the problem is in the standard itself." }
  ],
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
    "Items that are not ordinarily interchangeable, and goods or services produced and segregated for a specific project, must have their cost determined by identifying the individual items. That is not a choice, it is mandatory.",
    "Everything else: FIFO or weighted average. LIFO is prohibited. A company must use the same cost formula for all inventory of a similar nature and use. For inventory of a different nature or use, a different formula can be justified.",
    "FIFO means the items bought or produced first are the ones sold first, so what is left at the end carries the most recent prices. Weighted average means the cost of an item is determined from the weighted average of the cost of similar items at the beginning of the period and the cost of those acquired during it.",
    "The average can be calculated on a periodic basis (end of period) or on each new receipt, depending on the company's circumstances. The difference is not cosmetic: a moving average moves with every purchase, while a periodic one is calculated once."
  ],
  explainHeads: ["Items that are not interchangeable", "FIFO or average, and LIFO is out", "What FIFO and average mean", "Periodic or on every receipt"],
  calc: {
    title: "The same movement under both methods: 300 units at 120 plus a purchase of 400 at 140, and a sale of 500",
    rows: [["Total available = 300×120 + 400×140", "92,000 over 700 units"], ["FIFO: cost of sales = 300×120 + 200×140", "64,000"], ["FIFO: closing inventory = 200×140", "28,000"], ["Average = 92,000 ÷ 700", "131.43 per unit"], ["Average: cost of sales = 500 × 131.43", "65,714"], ["Average: closing inventory = 200 × 131.43", "26,286"]],
    total: ["Difference in cost of sales between the two methods", "1,714"]
  },
  entries: [
    { title: "Cost of sales entry (FIFO)", rows: [{ side: "Dr", acct: "Cost of sales", amt: "64,000" }, { side: "Cr", acct: "Inventory", amt: "64,000" }], note: "Under the average the entry would be 65,714. The total under both is 92,000; what changes is the split between the expense and the balance." }
  ],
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
