/* IAS 2 — English mirror of data-ias2-t2.js */
window.IAS2_EN = window.IAS2_EN || { topics: [], exam: null };

window.IAS2_EN.topics[3] = {
 "id": "t4",
 "n": 4,
 "title": "Measurement of inventories",
 "hook": "How cost is built up, and when it drops to net realisable value",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "Cost = purchase + conversion + any cost that brings the goods to their present location and condition.",
   "Cost of purchase is net of trade discounts; import duties and transport are inside it.",
   "Conversion: direct costs plus production overheads allocated on normal capacity.",
   "Cost formulas: FIFO or weighted average.",
   "And at the end: the lower of cost and net realisable value."
  ]
 },
 "episode": [
  {
   "n": 2,
   "name": "Cost of purchase",
   "video": "1Sm0WRH_mir3UgHlj8r7ae2_Vp0ZPJIuX"
  },
  {
   "n": 3,
   "name": "Cost of conversion",
   "video": "15-sMqF2-QStZv5IMG5GuS0MvzRqjzwGL"
  },
  {
   "n": 4,
   "name": "Other costs and exclusions",
   "video": "1MtOeGYK9Nj1R-NBw7kayDSKCiy6D6EA6"
  },
  {
   "n": 5,
   "name": "Measurement techniques",
   "video": "1OrSV0kl67Dc3HI7IKeHvkMSkS3LMdYR2"
  },
  {
   "n": 6,
   "name": "Cost formulas",
   "video": "1UY-qK7rmq7SD58gT25bu-e2AY9zhMtph"
  },
  {
   "n": 7,
   "name": "Net realisable value, write-down and reversal",
   "video": "1l-dgC1lyZbvPhqkYF-XTpoetwTe_KOzZ"
  }
 ],
 "paras": [
  "IAS 2.9",
  "IAS 2.10",
  "IAS 2.11",
  "IAS 2.12",
  "IAS 2.13",
  "IAS 2.15",
  "IAS 2.16",
  "IAS 2.18",
  "IAS 2.20",
  "IAS 2.21",
  "IAS 2.22",
  "IAS 2.23",
  "IAS 2.25",
  "IAS 2.27",
  "IAS 2.28",
  "IAS 2.29",
  "IAS 2.33"
 ],
 "explain": [
  "Inventory is measured at the lower of cost and net realisable value. That line is the whole rule: if cost is lower, leave it; if NRV is lower, write it down. No choice, and no argument about the going concern basis.",
  "At every reporting date, not once at the end of the year. That means quarterly and half-yearly too. The reason is simple: prices move, and a cost that was sound in March can be too high in September.",
  "One sentence governs this whole section: the cost of inventories is all costs of purchase, costs of conversion and other costs incurred in bringing the inventories to their present location and condition. The test is not the type of cost; the test is whether it brought the goods to where they are and what they are.",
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
  "Cost = the invoice less discounts, plus customs and non-refundable taxes, plus transport, handling and anything directly attributable. Recoverable tax stays out. And what you would have paid even if the goods never arrived stays out of cost too.",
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
  "Direct cost follows the unit. Indirect cost is a fixed monthly lump that gets spread with a rate. The rate is calculated on normal capacity. What you produced carries its share, and what you did not produce goes to expense. Variable overheads are charged on actual production because they only appear with output. That is the same rule as in paragraph 13.",
  "Costs turn up every month and nobody knows where to put them: a design for one customer, storage, waste, interest on a late payment. Getting it wrong hurts in both directions: charge them to inventory when they do not belong and profit looks better than it is this year and blows up next year. The test is one: the cost goes into inventory where it was incurred in bringing the goods to their present location and condition, and it does not have to be materials or labour; it can be the cost of designing a product for a specific customer. Anything else is an expense.",
  "Four things go to expense whatever happens: abnormal waste, storage unless it is a necessary stage in production before a further production stage, administrative expenses that do not contribute to bringing inventory to its present location and condition, and selling costs. All four are an expense in the period they arise, not a cost of the unit. Storage between two manufacturing stages (fermentation, drying, chilling, maturing) is part of production so it goes into cost, while storage of a finished product waiting to be sold is an expense.",
  "If you buy goods for 400,000 payable in two years where the cash price is 340,000, the 60,000 difference is not the cost of goods, it is the price of time. Inventory is recorded at 340,000, and the 60,000 is interest over the financing period spread across the two years. And why can it not sit in inventory? Because you would be turning a financing expense into an asset, the company would look cheaper to finance than it is, and the loss would show up late. Where the difference is not material, or the period is short, you do not have to separate it.",
  "A company bought goods for 400,000 payable in two years where the cash price is 340,000, incurred storage of 12,000 after the product was finished, and abnormal waste of 7,000. Inventory = 340,000, and the liability on day one is 340,000 because that is what you owe. Interest accrues at 30,000 at the end of each year, so the liability grows: 340,000 + 30,000 = 370,000 after one year, and 370,000 + 30,000 = 400,000 after two, and then you pay 400,000 and clear it.",
  "12,000 + 7,000 = 19,000. Expense for one year = 30,000 of interest + 19,000 = 49,000, and total expense over two years = 60,000 + 19,000 = 79,000. That 79,000 is not one line: 60,000 of finance cost over two years, and 12,000 of storage and 7,000 of waste that the Standard took out of inventory. That is why inventory stays at 340,000.",
  "Every transaction has three moments: purchase, accrual, settlement. What sits in the statement of financial position is what you still owe at that date, not the total you will pay in the end. The entries below show all three on the same example.",
  "Where the inventory itself is a qualifying asset (it takes a long time to get ready for sale or use), borrowing costs are capitalised into its cost. That is a separate rule from the deferred purchase in IAS 2.18, which stays interest over the financing period.",
  "Produce harvested from a biological asset (a tree, land, an animal) does not carry the cash you spent on it. The standard says: its cost at the date of harvest is fair value less costs to sell. That figure is the starting point, and IAS 2 takes it from there.",
  "So the harvest is recorded at fair value less costs to sell, and the difference from the cost of growing it is a gain or loss at that moment (that part is IAS 41). From the next day, that inventory is measured at the lower of cost and NRV like any other.",
  "There are two techniques used in practice to cost inventory with less effort: standard cost and the retail method. Both are allowed by the Standard on one condition: the result approximates actual cost. They are allowed because they reach the same figure faster, not because you like them. That condition is what makes them a tool rather than a trick.",
  "If you produce the same product every month, you already know roughly how many kilos of material, how many labour hours and how much power each unit takes. You work out a standard cost from those numbers and use it instead of costing every production order from scratch. The Standard says: take account of the normal levels of materials, labour, efficiency and capacity utilisation, and review it regularly.",
  "A standard cost set two years ago, with prices and efficiency since moved, so the variance is now 15% or 20% of cost. Then the figure is not an approximation, it is a wrong number. The Standard says review it regularly, and that is exactly what gets forgotten because nobody asks.",
  "In retail you have thousands of items whose price changes every week, and costing each item is not practical. The method: take the goods at selling value, deduct the appropriate gross margin percentage, and what is left is cost. Example: goods with a selling value of 200,000 at a 35% margin give a cost of 130,000.",
  "The percentage is calculated for each sales department because department margins differ, and it takes account of goods that have been marked down. Use one percentage for the whole store, or forget the marked-down goods, and the figure comes out wrong in every department.",
  "A department holds goods with a selling value of 480,000 at a 30% margin, and it also holds marked-down goods with a selling value of 60,000 whose margin is now 10%. Let us work it out slowly.",
  "480,000 - 60,000 = 420,000 at the original price, and 60,000 marked down. You have to separate them because the margin on each part is different.",
  "420,000 x (1 - 30%) = 294,000 for the ordinary part. And 60,000 x (1 - 10%) = 54,000 for the marked-down part.",
  "Total = 294,000 + 54,000 = 348,000. Had you simply applied 30% to everything, you would have got 336,000, which is 12,000 below the truth. That is exactly what the Standard guards against when it says the percentage takes account of marked-down goods.",
  "Standard cost and the retail method are allowed provided the result approximates cost. Standard cost is compared regularly and revised in the light of conditions. The retail method uses a percentage per department and accounts for markdowns. And when the result drifts away from cost, the fault is in the method itself, not in the adjustment.",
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
  "Items that are not interchangeable: specific identification. Everything else: FIFO or average, with LIFO prohibited. The same formula for inventory of a similar nature and use. Your choice changes gross profit and the balance, not the total. That is why changing it is treated as a change of policy.",
  "Goods in the warehouse carried at 120, but the market has fallen, or the goods have become obsolete, or part of them is damaged, or the costs of completion and sale have gone up. In those cases cost no longer represents what you will actually get, and the Standard says it in one line: an asset is not carried at more than the amount it will realise.",
  "Four reasons cost may not be recoverable: the goods are damaged, they have become wholly or partly obsolete, their price has fallen, or the costs of completion or sale have increased. Any one of the four is enough to trigger a fresh assessment.",
  "The write-down is done item by item, not as one company wide decision. You may group similar or related items (the same product line, the same end use, the same geographical area, and not able to be measured separately). But writing down by a broad classification such as finished goods, or by an entire segment, is not allowed, because then you write down sound items and leave damaged ones at cost.",
  "1,000 units costing 120,000 (120 each). The expected selling price is 150, the cost of completion 25 and the cost of sale 15. In the next period the cost of completion becomes 20 and the cost of sale 12, and the price is still 150. Let us walk it slowly.",
  "150 - 25 - 15 = 110 per unit, so 110,000. Cost of 120,000 is higher, so the 10 per unit is a write-down, meaning 10,000.",
  "A write-down loss of 10,000 debited, inventory of 10,000 credited. The carrying amount falls from 120,000 to 110,000, and the loss appears in the period the reason appeared.",
  "150 - 20 - 12 = 118 per unit, so 118,000. The carrying amount is 110,000, so there is 8,000 that could come back.",
  "Two ceilings govern the reversal: it cannot exceed the original write-down (10,000), and it cannot take the carrying amount above cost (120,000). Here 8,000 is below both, so the full amount is allowed and the balance goes to 118,000. And if NRV became 130, the reversal would be capped at 10,000 and the balance would go back to 120,000, not 130,000.",
  "Because the original loss was an expense, so reversing it reduces that same expense. Record it as revenue and gross profit changes twice: once when you wrote it down and once when you reversed it, and the reader cannot tell a price recovery from higher sales.",
  "The write-down is assessed every period, item by item, with grouping allowed for similar items but never by a broad classification. The write-down is an expense in its own period, and the reversal reduces the expense subject to two ceilings: the original write-down and cost. A write-down is not a final decision and not the correction of a mistake; it is a measurement at a date that moves when conditions move.",
  "Someone says: cost 120, selling price 150, so there is a 30 profit and no need for any write-down. Wait. You still have to spend 25 to finish the product and 15 to sell it. So what reaches your pocket is 110, below the cost of 120.",
  "NRV = expected selling price 150 - cost of completion 25 - cost of sale 15 = 110 per unit.",
  "Cost is 120 and NRV is 110. Cost is higher, so inventory is written down to 110, and the 10 per unit is a loss in the same period. Holding 1,000 units? The write-down is 10,000, and inventory stands at 110,000 instead of 120,000.",
  "Inventory is not everything in the warehouse, it is three kinds only. Measurement is at the lower of cost and NRV, at every reporting date. NRV is the selling price less the cost of completion and the cost of sale. Fair value is something else entirely. And when NRV falls below cost, the difference is a loss now, not when you sell."
 ],
 "explainHeads": [
  "The rule you measure with",
  "When does the rule apply?",
  "Cost of inventories = purchase + conversion + other costs",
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
  "What to take away",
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
  "What to take away",
  "Cost or expense?",
  "Four things that go to expense whatever happens",
  "Deferred purchase: the difference is not the cost of goods",
  "The example, step by step",
  "The 79,000 is not one line",
  "Three moments in any transaction",
  "IAS 23: when inventory is a qualifying asset",
  "Harvested produce: its cost on the day",
  "And after harvest?",
  "A convenience, not a policy choice",
  "Standard cost: you already know the unit cost",
  "The problem: a stale standard nobody reviewed",
  "The retail method: from the shelf price back to cost",
  "A percentage per department, and never forget markdowns",
  "The example: a department with marked-down goods",
  "Step 1: separate the ordinary from the marked down",
  "Step 2: cost each part",
  "Step 3: add them up and compare with the naive answer",
  "What to take away",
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
  "What to take away",
  "When does cost become a number that is not real?",
  "Four reasons cost may not be recoverable",
  "Write-down item by item, not at company level",
  "The example: the same item in two periods",
  "Step 1: NRV in the first period",
  "Step 2: the write-down entry",
  "Step 3: next period, NRV has improved",
  "Step 4: two ceilings govern the reversal",
  "Why is the reversal not revenue?",
  "What to take away",
  "The example: a product that costs 120 and sells for 150",
  "Step 1: work out NRV",
  "Step 2: compare with cost and write down",
  "What to take away"
 ],
 "explainSections": [
  "The rule",
  null,
  "Cost of inventories",
  "Costs of purchase",
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  "Costs of conversion",
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  "Other costs",
  null,
  null,
  null,
  null,
  null,
  null,
  "Cost of agricultural produce",
  null,
  "Techniques for the measurement of cost",
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  "Cost formulas",
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  "Net realisable value",
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null
 ],
 "calc": [
  {
   "title": "The example on one screen",
   "rows": [
    [
     "1) Cost per unit",
     "120"
    ],
    [
     "2) Expected selling price",
     "150"
    ],
    [
     "3) Less cost of completion",
     "− 25"
    ],
    [
     "4) Less cost of sale",
     "− 15"
    ],
    [
     "5) NRV per unit = 150 - 25 - 15",
     "110"
    ],
    [
     "6) Is cost above NRV?",
     "Yes, there is a write-down"
    ],
    [
     "7) Write-down per unit = 120 - 110",
     "10"
    ],
    [
     "8) Total write-down on 1,000 units",
     "10,000"
    ]
   ],
   "total": [
    "Inventory stands at 1,000 x 110",
    "110,000"
   ]
  },
  {
   "title": "The example on one screen",
   "rows": [
    [
     "1) Invoice price",
     "100,000"
    ],
    [
     "2) Less trade discount 5%",
     "− 5,000"
    ],
    [
     "3) Net owed to the supplier",
     "95,000"
    ],
    [
     "4) Plus non-refundable customs",
     "+ 10,000"
    ],
    [
     "5) Plus transport to the warehouse",
     "+ 5,000"
    ],
    [
     "6) Cost of purchase",
     "110,000"
    ],
    [
     "7) Number of units",
     "1,000"
    ],
    [
     "8) Cost per unit = 110,000 / 1,000",
     "110"
    ],
    [
     "9) Storage 3,000 and administrative expenses 4,000",
     "Expense, not inventory"
    ]
   ],
   "total": [
    "Total cost of purchase",
    "110,000"
   ]
  },
  {
   "title": "The example on one screen",
   "rows": [
    [
     "1) Fixed production overheads for the year",
     "200,000"
    ],
    [
     "2) Normal capacity",
     "2,500 units"
    ],
    [
     "3) Fixed rate = 200,000 / 2,500",
     "80 per unit"
    ],
    [
     "4) Actual production",
     "2,000 units"
    ],
    [
     "5) Fixed absorbed = 2,000 x 80",
     "160,000"
    ],
    [
     "6) Variable absorbed = 2,000 x 32",
     "64,000"
    ],
    [
     "7) Total into inventory",
     "224,000"
    ],
    [
     "8) Cost per unit = 224,000 / 2,000",
     "112"
    ],
    [
     "9) Fixed not absorbed (idle capacity) = 200,000 - 160,000",
     "40,000"
    ]
   ],
   "total": [
    "Into inventory / to expense",
    "224,000 / 40,000"
   ]
  },
  {
   "title": "The example on one screen",
   "rows": [
    [
     "1) Amount payable after two years",
     "400,000"
    ],
    [
     "2) Cash price",
     "340,000"
    ],
    [
     "3) Difference = finance cost over two years",
     "60,000"
    ],
    [
     "4) Interest for one year = 60,000 / 2",
     "30,000"
    ],
    [
     "5) Storage after production",
     "12,000"
    ],
    [
     "6) Abnormal waste",
     "7,000"
    ],
    [
     "7) Expense for the period = 30,000 + 12,000 + 7,000",
     "49,000"
    ]
   ],
   "total": [
    "Inventory / total expense over two years",
    "340,000 / 79,000"
   ]
  },
  {
   "title": "The example on one screen",
   "rows": [
    [
     "1) Goods at selling price (ordinary part)",
     "420,000"
    ],
    [
     "2) Less 30% margin",
     "− 126,000"
    ],
    [
     "3) Cost of the ordinary part",
     "294,000"
    ],
    [
     "4) Marked-down goods at selling price",
     "60,000"
    ],
    [
     "5) Less 10% margin",
     "− 6,000"
    ],
    [
     "6) Cost of the marked-down part",
     "54,000"
    ],
    [
     "7) Total cost",
     "348,000"
    ],
    [
     "8) One 30% rate on everything (12,000 too low)",
     "336,000"
    ]
   ],
   "total": [
    "Cost of inventory under the retail method",
    "348,000"
   ]
  },
  {
   "title": "The example on one screen",
   "rows": [
    [
     "1) Opening inventory",
     "300 x 120 = 36,000"
    ],
    [
     "2) Purchases",
     "400 x 140 = 56,000"
    ],
    [
     "3) Total available",
     "92,000 over 700 units"
    ],
    [
     "4) FIFO: cost of sales",
     "64,000"
    ],
    [
     "5) FIFO: closing inventory",
     "28,000"
    ],
    [
     "6) Average per unit = 92,000 / 700",
     "131.43"
    ],
    [
     "7) Average: cost of sales",
     "65,714"
    ],
    [
     "8) Average: closing inventory",
     "26,286"
    ],
    [
     "9) Difference in cost of sales",
     "1,714"
    ]
   ],
   "total": [
    "The total under both methods",
    "92,000"
   ]
  },
  {
   "title": "The example on one screen",
   "rows": [
    [
     "1) Cost per unit",
     "120"
    ],
    [
     "2) First NRV = 150 - 25 - 15",
     "110"
    ],
    [
     "3) Write-down per unit = 120 - 110",
     "10"
    ],
    [
     "4) Write-down on 1,000 units",
     "10,000"
    ],
    [
     "5) New NRV = 150 - 20 - 12",
     "118"
    ],
    [
     "6) Reversal = 8 × 1,000 units",
     "8,000"
    ],
    [
     "7) Ceiling: the original write-down",
     "10,000"
    ],
    [
     "8) Ceiling: cost",
     "120,000"
    ]
   ],
   "total": [
    "Balance after the reversal",
    "118,000"
   ]
  }
 ],
 "entries": [
  {
   "title": "Write-down entry (1,000 units)",
   "rows": [
    {
     "side": "Dr",
     "acct": "Inventory write-down loss",
     "amt": "10,000"
    },
    {
     "side": "Cr",
     "acct": "Inventory",
     "amt": "10,000"
    }
   ],
   "note": "First line: the loss, recorded as an expense in the period the gap appears, not when the sale happens. Second line: the carrying amount of inventory itself comes down from 120,000 to 110,000. If the gap reverses later because the price recovers, it goes back as a reduction of the same expense, not as revenue."
  },
  {
   "title": "Purchase entry (same example)",
   "rows": [
    {
     "side": "Dr",
     "acct": "Inventory",
     "amt": "110,000"
    },
    {
     "side": "Cr",
     "acct": "Payables",
     "amt": "95,000"
    },
    {
     "side": "Cr",
     "acct": "Cash",
     "amt": "15,000"
    }
   ],
   "note": "First line: inventory at the full cost of 110,000 (95,000 + 15,000). Second line: the supplier is settled net of the discount at 95,000. Third line: the 15,000 paid in cash for customs and transport came out of inventory and not out of expense. Record it as an expense and inventory is understated while profit in the year of purchase looks higher than it is."
  },
  {
   "title": "Absorbing the production overheads (same example)",
   "rows": [
    {
     "side": "Dr",
     "acct": "Inventory",
     "amt": "224,000"
    },
    {
     "side": "Dr",
     "acct": "Unallocated overhead (idle capacity)",
     "amt": "40,000"
    },
    {
     "side": "Cr",
     "acct": "Manufacturing overheads incurred",
     "amt": "264,000"
    }
   ],
   "note": "First line: inventory's share of the fixed and variable cost (160,000 + 64,000). Second line: the 40,000 of idle capacity, a period expense. Third line: what was actually spent = 200,000 fixed + 64,000 variable = 264,000. Debits equal credits, and inventory did not take all of the 200,000."
  },
  {
   "title": "Deferred purchase entry",
   "rows": [
    {
     "side": "Dr",
     "acct": "Inventory",
     "amt": "340,000"
    },
    {
     "side": "Cr",
     "acct": "Payables",
     "amt": "340,000"
    }
   ]
  },
  {
   "title": "Interest at the end of each year",
   "rows": [
    {
     "side": "Dr",
     "acct": "Finance cost",
     "amt": "30,000"
    },
    {
     "side": "Cr",
     "acct": "Payables",
     "amt": "30,000"
    }
   ]
  },
  {
   "title": "Settlement after two years",
   "rows": [
    {
     "side": "Dr",
     "acct": "Payables",
     "amt": "400,000"
    },
    {
     "side": "Cr",
     "acct": "Cash",
     "amt": "400,000"
    }
   ]
  },
  {
   "title": "Storage and waste in the same period",
   "rows": [
    {
     "side": "Dr",
     "acct": "Storage expense",
     "amt": "12,000"
    },
    {
     "side": "Dr",
     "acct": "Abnormal waste",
     "amt": "7,000"
    },
    {
     "side": "Cr",
     "acct": "Cash (or payables)",
     "amt": "19,000"
    }
   ]
  },
  {
   "title": "Receipt entry at standard cost",
   "rows": [
    {
     "side": "Dr",
     "acct": "Inventory (at standard)",
     "amt": "120,000"
    },
    {
     "side": "Dr",
     "acct": "Standard cost variance",
     "amt": "4,000"
    },
    {
     "side": "Cr",
     "acct": "Goods received not invoiced",
     "amt": "124,000"
    }
   ],
   "note": "First line: inventory at standard cost of 120,000. Second line: the 4,000 gap between standard and actual, which is closed to profit or loss at the end of the period and not carried in inventory. Third line: what was actually received, 124,000. If the gap grows every month, the standard itself is wrong and has to be reviewed."
  },
  {
   "title": "Cost of sales entry (FIFO)",
   "rows": [
    {
     "side": "Dr",
     "acct": "Cost of sales",
     "amt": "64,000"
    },
    {
     "side": "Cr",
     "acct": "Inventory",
     "amt": "64,000"
    }
   ],
   "note": "Under the average the entry would be 65,714. Note that the total under both is 92,000, and what changes is the split between the expense and the balance. The 1,714 is not money lost, it is where the figure sits in the statement: a higher profit this year with a higher balance, or the other way round."
  },
  {
   "title": "Write-down entry",
   "rows": [
    {
     "side": "Dr",
     "acct": "Inventory write-down loss",
     "amt": "10,000"
    },
    {
     "side": "Cr",
     "acct": "Inventory",
     "amt": "10,000"
    }
   ],
   "note": "The loss is debited and inventory credited, and the carrying amount falls from 120,000 to 110,000. The entry is made in the period the reason appeared, not when the sale happens."
  },
  {
   "title": "Reversal entry",
   "rows": [
    {
     "side": "Dr",
     "acct": "Inventory",
     "amt": "8,000"
    },
    {
     "side": "Cr",
     "acct": "Write-down reversed",
     "amt": "8,000"
    }
   ],
   "note": "The reversal goes into inventory and reduces the expense, it is not revenue. The balance after the entry is 118,000, still below cost of 120,000, and it has not passed the original write-down ceiling of 10,000."
  }
 ],
 "reality": {
  "problems": [
   {
    "t": "Trade discount recorded as income",
    "b": "A common mistake: the discount goes to an income account or to 'discount received', so inventory is overstated and gross profit looks better than it is. The Standard is clear: a discount reduces cost."
   },
   {
    "t": "Customs and transport left in expenses",
    "b": "Because they are paid in cash to a third party and are not on the supplier's invoice, they get booked as freight or customs expense. The result: inventory cost is understated, profit in the year of purchase is higher, and profit in the year of sale is lower."
   },
   {
    "t": "Recoverable tax inside cost",
    "b": "Pushing recoverable VAT into inventory cost inflates the asset and loses you the right to recover it at the same time."
   },
   {
    "t": "Absorbing on actual production",
    "b": "The most common mistake: absorbing all the fixed costs into the units you actually produced. When production falls, the unit cost takes off, inventory is inflated, and the loss disappears from profit or loss and hides in the balance sheet."
   },
   {
    "t": "Normal capacity means the highest output in the company's history",
    "b": "Some people take their best month as normal capacity. The result is permanent under-absorption and a huge idle capacity figure every month. Normal capacity is an average under normal circumstances, not a record."
   },
   {
    "t": "Right-of-use depreciation never absorbed",
    "b": "The Standard names right-of-use assets explicitly among fixed production overheads. Plenty of companies forget that depreciation because it does not sit directly on the factory account."
   },
   {
    "t": "Every expense gets charged to inventory",
    "b": "Any administrative expense gets charged to inventory on the argument that it served the inventory. The result is inflated inventory and profit that looks better, then a blow-up in the year of sale."
   },
   {
    "t": "Storage always inside cost",
    "b": "Warehouse rent, storage staff and insurance on the goods get charged to inventory. The Standard excludes them unless they are a necessary stage in production before a further production stage."
   },
   {
    "t": "Interest on deferred terms inside cost",
    "b": "If you buy on deferred terms at a higher price than the cash price, the difference goes into the cost of inventory. That turns a financing expense into an asset, and the company looks cheaper to finance than it is."
   },
   {
    "t": "A stale standard nobody reviewed",
    "b": "A standard cost set years ago, with prices and efficiency long since moved, so the variance is now 15% or 20% of cost. The Standard says review regularly, and that gets ignored because nobody asks."
   },
   {
    "t": "One margin for the whole store",
    "b": "In the retail method, a single margin percentage across every department when in reality the departments differ a lot. The result is inventory valued wrongly in every department."
   },
   {
    "t": "Variances piling up in inventory",
    "b": "The variance gets charged to inventory instead of being closed to profit or loss, so it keeps piling up and hides a costing problem for years."
   },
   {
    "t": "LIFO in the books",
    "b": "Companies use LIFO because it lowers tax when prices rise. The Standard prohibits it, and the statements end up non-compliant. The fix is not an adjustment, it is a change of policy with retrospective treatment."
   },
   {
    "t": "Different formulas for the same kind of stock",
    "b": "The same item under two formulas in two warehouses, or in two companies in the same group. The Standard wants the same formula for inventory of a similar nature and use."
   },
   {
    "t": "The average is calculated on the old balance only",
    "b": "People calculate the average on opening inventory and forget purchases during the period. The result is a wrong cost of sales and a wrong closing balance."
   },
   {
    "t": "Specific identification without the records",
    "b": "You say you use specific identification and you have no serial number or lot number for each item. You cannot apply it, and in that case you need a permitted formula."
   },
   {
    "t": "Writing down at the category level",
    "b": "One decision across all finished goods, or across a whole segment. The Standard prohibits it, and the result is sound items written down while damaged items stay at cost."
   },
   {
    "t": "A reversal with no ceiling",
    "b": "The whole write-down gets reversed when the price improves, and the balance climbs above the original cost. The reversal is limited to the original write-down and capped at cost."
   },
   {
    "t": "The reversal recorded as revenue",
    "b": "It goes to a revenue line or to other gains. The Standard says a reduction of the expense, and the difference is not cosmetic: gross profit changes."
   },
   {
    "t": "No review after the write-down",
    "b": "People write down once and stop. The Standard wants a fresh assessment every period, which means the reversal is required if the reason has gone, not optional."
   }
  ],
  "judgements": [
   {
    "t": "What is 'directly attributable' to acquiring the goods?",
    "b": "Freight, insurance on the shipment, handling and unloading, customs clearance fees, buying agent commission. What is not attributable: general administrative expenses, warehouse rent, general travel for the purchasing team, advertising. The dividing line: would that cost have been incurred if the goods had never arrived? If yes, it is not part of the cost of the goods."
   },
   {
    "t": "Non-refundable tax",
    "b": "If input tax is not deductible (exempt goods, a particular activity, charges that cannot be reclaimed), it goes into cost. The decision is settled by the company's actual tax position, not by the type of tax."
   },
   {
    "t": "Imported goods in a foreign currency",
    "b": "The exchange difference is settled by the accounting policy applied and by how the financial instrument is treated. The rule here is that the initial cost is measured at the exchange rate on the transaction date, and any difference afterwards is not an inventory item."
   },
   {
    "t": "Estimating normal capacity",
    "b": "The Standard gives no number. It is a management estimate: an average over periods or seasons, after deducting planned maintenance. It has to be written down and justified, because the auditor will ask about it and it drives the whole absorption."
   },
   {
    "t": "Abnormally high production",
    "b": "If production is above normal, the absorption per unit falls below the rate. This choice needs working: absorb at the full rate, which pushes inventory above cost, or reduce the rate the way the Standard wants?"
   },
   {
    "t": "What counts as factory and what counts as administrative",
    "b": "Factory management and production line supervision are cost of conversion. General management, sales and finance are expense. Mixing them changes the inventory figure and gross profit at the same time."
   },
   {
    "t": "Storage as a production stage, or storage of finished goods?",
    "b": "Storage between two manufacturing stages (fermentation, drying, chilling, maturing) goes into cost because it is part of production. Storage of a finished product waiting to be sold is an expense. The production process map decides it."
   },
   {
    "t": "Administrative expenses that serve inventory",
    "b": "Not every administrative expense is excluded. If the expense genuinely contributes to bringing inventory to its present location and condition, it goes into cost. If it does not contribute, it is an expense. The test is actual contribution, not the name of the account."
   },
   {
    "t": "Is there a financing element?",
    "b": "If the gap between the deferred price and the cash price is not material, or the deferral is short, you do not have to separate it. If the period is long and the difference is large, you must separate it at an appropriate rate of interest. That is a judgement that needs documenting."
   },
   {
    "t": "When does standard cost 'approximate' cost?",
    "b": "The Standard sets no percentage. In practice, if the total variance is small and moves randomly around zero, the standard is sound. If the variance has a consistent direction, the standard has gone wrong. That is a judgement you have to put a number on and defend."
   },
   {
    "t": "Retail method: a percentage for each department",
    "b": "The percentage is calculated for each sales department and takes account of marked-down goods. The decision needs enough real sales and cost data to compute it, otherwise the figure is a guess."
   },
   {
    "t": "The retail method is not for everything",
    "b": "The Standard describes it for retail with many items that change quickly and carry similar margins. Using it in a manufacturer, or on items with widely different margins, is the wrong call even if the result looks reasonable."
   },
   {
    "t": "What does 'similar nature and use' mean?",
    "b": "The same kind of goods and the same way they are used in the business. Raw materials for two different production lines can justify two formulas, while one line of trading goods needs one formula. The decision belongs in the accounting policy."
   },
   {
    "t": "Periodic or moving average?",
    "b": "The Standard leaves it to the company's circumstances. Periodic is simpler, moving is more accurate when prices move fast and volumes are large. Whatever you choose has to stay fixed, and a change is treated as a change of policy."
   },
   {
    "t": "Specific identification for expensive items",
    "b": "Expensive items set aside for a project (machines, equipment, specific property units) are the typical case. But repeat stock with the same specification is interchangeable, so specific identification is not allowed for it."
   },
   {
    "t": "Estimating NRV needs evidence",
    "b": "Price quotations, actual selling prices after the reporting date, sales orders, estimates of the cost of completion. The figure has to be defensible in front of the auditor, not a feeling."
   },
   {
    "t": "Grouping items: allowed or not?",
    "b": "Grouping is allowed where it is the same product line, the same purpose and area, and the items cannot be measured separately. If each item has its own price and cost, the write-down is item by item."
   },
   {
    "t": "Damaged and obsolete: write-down or scrap?",
    "b": "If the goods are damaged beyond use and will not be sold, that is not a write-down to NRV, it is a scrapping and a full loss. If they will still be sold, only cheaper, that is a write-down. The distinction affects disclosure and the timing of the expense."
   }
  ],
  "mismatches": [
   {
    "t": "The invoice does not carry everything",
    "b": "If customs and transport are on the supplier's own invoice, Odoo brings them into cost automatically. If they are paid to a shipping company or to customs directly, you need Landed Costs, otherwise they stay as an expense against inventory rather than inside it."
   },
   {
    "t": "Odoo absorbs on the actual",
    "b": "The system builds the manufacturing order cost from materials and actual work centres. There is no setting for normal capacity, so if production is below capacity you will absorb all the fixed cost into the units produced, and that is wrong under ¶13."
   },
   {
    "t": "Odoo does not separate the financing element",
    "b": "A distant due date on a purchase bill records the whole difference in the purchase price. You need a manual interest entry over the financing period, otherwise inventory is inflated and the expense disappears."
   },
   {
    "t": "The retail method does not exist in Odoo",
    "b": "Odoo has FIFO, Average and Standard only. The retail method needs a calculation outside the system and the result loaded back, or a custom report."
   },
   {
    "t": "Odoo matches the Standard on this point",
    "b": "Odoo has FIFO, Average and Standard, and no LIFO. So if you come from an old system on LIFO, you have to convert to a permitted method, and the difference hits the opening balances."
   },
   {
    "t": "Odoo shows the valuation but does not compare",
    "b": "The Valuation report gives carrying value item by item, but there is no NRV in it and no reversal ceiling. The comparison and the adjustment happen on paper or in another program, then a manual entry or Adjust Valuation."
   }
  ],
  "odoo": "Purchase → Bills for the invoice. Then Inventory → Operations → Landed Costs to spread customs and transport over the receipt. · Manufacturing → Orders: the manufacturing order cost = materials + work centre cost. Under-absorption has to be dealt with by a manual entry or an allocation across cost centres. · Nothing stops you charging storage or waste to inventory; it takes a manual entry or an allocation to an expense account. Deferred purchase comes from Purchase → Bills with a due date, and the interest is a manual entry. · Inventory → Configuration → Product Categories → Costing Method = Standard Price. Variances come from Adjust Valuation, or from a calculation outside the system in the retail case. · Inventory → Configuration → Product Categories → Costing Method = FIFO / Average / Standard. Reports come from Inventory → Reporting → Valuation. Set Tracking = Serial / Lot number if you are going to use specific identification. · Inventory → Reporting → Valuation for the item by item comparison. The write-down and the reversal come from Adjust Valuation or a manual entry, and Odoo does not calculate the reversal ceiling."
 },
 "quiz": {
  "theory": [
   {
    "q": "The lower of cost and net realisable value rule applies:",
    "opts": [
     "Once at the end of the financial year",
     "At every reporting date",
     "Only when the price falls",
     "Only to imported goods"
    ],
    "a": 1,
    "why": "The Standard says inventory is measured at the lower of cost and NRV, and the rule applies at every reporting date, not once.",
    "ref": "IAS 2.9"
   },
   {
    "q": "Which of these costs is included in the cost of purchase of inventory?",
    "opts": [
     "Recoverable VAT",
     "Non-refundable customs duties",
     "Selling expenses",
     "General administrative expenses"
    ],
    "a": 1,
    "why": "Cost of purchase includes customs and non-refundable taxes. Recoverable tax is not included, and selling and administrative expenses are recorded as expenses.",
    "ref": "IAS 2.11"
   },
   {
    "q": "How are trade discounts and rebates treated?",
    "opts": [
     "Recorded as income",
     "Deducted from the cost of purchase",
     "Spread over the financing period",
     "Added to cost"
    ],
    "a": 1,
    "why": "Trade discounts, rebates and similar items are deducted when determining the cost of purchase, not treated as income.",
    "ref": "IAS 2.11"
   },
   {
    "q": "A company received goods and paid a shipping company 8,000 to move them to the warehouse. The right treatment is:",
    "opts": [
     "Freight expense in profit or loss",
     "Added to the cost of purchase of the inventory",
     "Charged to the supplier account",
     "Spread over the financing period"
    ],
    "a": 1,
    "why": "Transport and handling are costs directly attributable to acquiring the goods, so they go into the cost of purchase.",
    "ref": "IAS 2.11"
   },
   {
    "q": "Fixed production overheads are allocated on the basis of:",
    "opts": [
     "Actual production",
     "Normal capacity",
     "The highest production in the company's history",
     "Maximum capacity"
    ],
    "a": 1,
    "why": "Allocation is on normal capacity: the level expected on average under normal circumstances, allowing for planned maintenance.",
    "ref": "IAS 2.13"
   },
   {
    "q": "If production is below normal capacity, the unallocated fixed cost:",
    "opts": [
     "Is charged to the units produced",
     "Is carried forward to the next period",
     "Is recorded as an expense in the same period",
     "Is charged to opening inventory"
    ],
    "a": 2,
    "why": "The amount per unit does not rise because production was low, and the unallocated difference is an expense of the period in which it arose.",
    "ref": "IAS 2.13"
   },
   {
    "q": "In periods of abnormally high production, the fixed cost per unit:",
    "opts": [
     "Rises",
     "Falls",
     "Stays the same",
     "Is not calculated"
    ],
    "a": 1,
    "why": "It falls, so that inventory is not measured above cost.",
    "ref": "IAS 2.13"
   },
   {
    "q": "Which of these is recorded as an expense in the period it arises?",
    "opts": [
     "Customs on goods purchased",
     "Transport of the goods to the warehouse",
     "Storage costs not necessary for production",
     "Direct materials"
    ],
    "a": 2,
    "why": "Storage is recorded as an expense unless it is a necessary stage in production before a further production stage.",
    "ref": "IAS 2.16"
   },
   {
    "q": "If a purchase is on deferred terms and carries a financing element, the difference between the cash price and the amount paid later:",
    "opts": [
     "Is added to the cost of inventory",
     "Is recorded as interest over the financing period",
     "Is deferred as income",
     "Is not recorded"
    ],
    "a": 1,
    "why": "The financing element is recorded as interest over the financing period, not as part of the cost of inventory.",
    "ref": "IAS 2.18"
   },
   {
    "q": "The cost of designing a product for a specific customer, incurred before production and specific to that product:",
    "opts": [
     "Is an expense in the period it arises",
     "Goes into the cost of inventory because it brings the product to its present condition",
     "Is spread over 5 years",
     "Is charged directly to the customer"
    ],
    "a": 1,
    "why": "The Standard gives the cost of designing a product for a specific customer as an example of costs that may be charged to inventory, because they bring the inventory to its present condition.",
    "ref": "IAS 2.15"
   },
   {
    "q": "Using standard cost is allowed on condition that:",
    "opts": [
     "It stays fixed every year",
     "The results approximate cost",
     "It is used together with LIFO",
     "The auditor agrees"
    ],
    "a": 1,
    "why": "Standard cost and the retail method are allowed as a convenience provided the result approximates cost, and standard cost is reviewed regularly.",
    "ref": "IAS 2.21"
   },
   {
    "q": "Under the retail method, how is the cost of inventory worked out?",
    "opts": [
     "Selling price less the appropriate gross margin percentage",
     "Selling price",
     "Average cost",
     "The price of the latest purchase"
    ],
    "a": 0,
    "why": "The selling value is reduced by the gross margin percentage, and that percentage takes account of goods whose price has been marked down.",
    "ref": "IAS 2.22"
   },
   {
    "q": "Standard cost must:",
    "opts": [
     "Stay fixed so comparisons hold",
     "Be reviewed and revised in the light of current conditions",
     "Change every month",
     "Match the latest purchase"
    ],
    "a": 1,
    "why": "The Standard says standard cost is reviewed regularly and revised where necessary in the light of current conditions.",
    "ref": "IAS 2.21"
   },
   {
    "q": "Specific identification of the cost of items is required when the items:",
    "opts": [
     "Are similar and repetitive",
     "Are not interchangeable, or are segregated for a specific project",
     "Have fallen in price",
     "Are imported"
    ],
    "a": 1,
    "why": "Items that are not interchangeable, and goods or services produced and segregated for specific projects, have their cost determined by identifying the individual items.",
    "ref": "IAS 2.23"
   },
   {
    "q": "The cost formulas permitted for inventory other than the items in ¶23:",
    "opts": [
     "FIFO or weighted average",
     "FIFO or LIFO",
     "LIFO or average",
     "Any formula"
    ],
    "a": 0,
    "why": "FIFO or weighted average are permitted. LIFO is not.",
    "ref": "IAS 2.25"
   },
   {
    "q": "A company must use the same cost formula for:",
    "opts": [
     "All inventory",
     "Inventory of a similar nature and use",
     "Each department separately",
     "Imported inventory only"
    ],
    "a": 1,
    "why": "The same formula applies to all inventory of a similar nature and use, and a different formula can be justified for inventory of a different nature.",
    "ref": "IAS 2.25"
   },
   {
    "q": "A write-down to net realisable value is done:",
    "opts": [
     "At company level",
     "Item by item, and similar items may be grouped",
     "At the 'finished goods' category level",
     "At segment level"
    ],
    "a": 1,
    "why": "Item by item, and grouping is allowed for items of a similar nature or that are related. Grouping by a broad classification such as finished goods, or by an entire segment, is not allowed.",
    "ref": "IAS 2.29"
   },
   {
    "q": "A reversal of a write-down in later periods:",
    "opts": [
     "Is prohibited",
     "Is open with no ceiling",
     "Is limited to the original write-down and capped at cost",
     "Is recorded as revenue"
    ],
    "a": 2,
    "why": "The reversal is limited to the amount of the original write-down, and the new carrying amount is the lower of cost and the revised NRV.",
    "ref": "IAS 2.33"
   },
   {
    "q": "Which of these is not a reason to write inventory down?",
    "opts": [
     "The inventory was damaged",
     "The selling price fell",
     "The cost of completion increased",
     "The company changed its cost formula from FIFO to average"
    ],
    "a": 3,
    "why": "Changing the cost formula is a change of accounting policy, not a reason why cost is not recoverable. The reasons are damage, obsolescence, a fall in price, and higher costs of completion or sale.",
    "ref": "IAS 2.28"
   }
  ],
  "practical": [
   {
    "q": "You hold 500 units costing 90 each. The estimated selling price is 120, the cost of completion is 20, and the cost of sale is 12. Required: NRV per unit and in total, the amount inventory is measured at, and the entry.",
    "steps": [
     "NRV per unit = 120 − 20 − 12 = 88",
     "Cost of 90 is above NRV of 88, so inventory is written down to 88 per unit",
     "Inventory value after the write-down = 500 × 88 = 44,000",
     "Write-down amount = 500 × (90 − 88) = 1,000"
    ],
    "entries": [
     {
      "title": "Write-down entry",
      "rows": [
       {
        "side": "Dr",
        "acct": "Inventory write-down loss",
        "amt": "1,000"
       },
       {
        "side": "Cr",
        "acct": "Inventory",
        "amt": "1,000"
       }
      ]
     }
    ],
    "note": "The write-down is an expense in the period it happens, and any later reversal is recorded as a reduction of that expense, not as revenue."
   },
   {
    "q": "The company bought 800 units. The invoice was 240,000, with a 10% trade discount, non-refundable customs of 30,000, transport to the warehouse of 8,000 paid in cash, storage costs of 6,000 and administrative expenses of 9,000. Work out the total cost of purchase and the cost per unit, and say how each of the other items is treated.",
    "steps": [
     "Invoice after the discount = 240,000 − 24,000 = 216,000",
     "Customs + transport = 30,000 + 8,000 = 38,000, charged to cost",
     "Cost of purchase = 216,000 + 38,000 = 254,000",
     "Cost per unit = 254,000 ÷ 800 = 317.5",
     "Storage of 6,000 is an expense (it is not a production stage), and administrative expenses of 9,000 are an expense"
    ],
    "entries": [
     {
      "title": "Purchase entry",
      "rows": [
       {
        "side": "Dr",
        "acct": "Inventory",
        "amt": "254,000"
       },
       {
        "side": "Cr",
        "acct": "Payables",
        "amt": "216,000"
       },
       {
        "side": "Cr",
        "acct": "Cash (customs and transport)",
        "amt": "38,000"
       }
      ]
     }
    ],
    "note": "The 15,000 of storage and administration is recorded as an expense in the period it happens, not against inventory."
   },
   {
    "q": "Actual fixed production overheads are 300,000, normal capacity is 5,000 units, actual production is 4,000 units, and variable overheads are 40 per unit. Work out the fixed absorption rate, the fixed and variable amounts absorbed, the total absorbed into inventory, the amount that goes to expense, and write the entry.",
    "steps": [
     "Fixed absorption rate = 300,000 ÷ 5,000 = 60 per unit",
     "Fixed absorbed = 4,000 × 60 = 240,000",
     "Variable absorbed = 4,000 × 40 = 160,000",
     "Total absorbed into inventory = 240,000 + 160,000 = 400,000",
     "Unabsorbed fixed = 300,000 − 240,000 = 60,000, which is a period expense"
    ],
    "entries": [
     {
      "title": "Absorption entry",
      "rows": [
       {
        "side": "Dr",
        "acct": "Inventory",
        "amt": "400,000"
       },
       {
        "side": "Dr",
        "acct": "Unallocated overhead (idle capacity)",
        "amt": "60,000"
       },
       {
        "side": "Cr",
        "acct": "Manufacturing overheads incurred",
        "amt": "460,000"
       }
      ]
     }
    ],
    "note": "The 60,000 is not absorbed into the unit and is not carried forward. It is an expense of the period in which it was incurred."
   },
   {
    "q": "A company bought goods for 400,000 payable in two years, where the cash price is 340,000. In the same period it incurred storage of 12,000 after the product was finished and abnormal waste of 7,000. Required: how to record the purchase, what part of the storage and waste goes into inventory, and the entries.",
    "steps": [
     "Inventory is recorded at the cash price = 340,000, and the liability on day one is 340,000.",
     "The difference = 400,000 - 340,000 = 60,000 is interest over the financing period (two years).",
     "Interest accrues at 30,000 at the end of each year, so the liability grows: 340,000 + 30,000 = 370,000 after one year, and 370,000 + 30,000 = 400,000 after two.",
     "Storage of 12,000 is an expense in its period and does not go into inventory.",
     "Abnormal waste of 7,000 is an expense in its period and does not go into inventory.",
     "Expense for the period = 30,000 + 12,000 + 7,000 = 49,000, and total expense over two years = 60,000 + 12,000 + 7,000 = 79,000, while inventory stays at 340,000."
    ],
    "entries": [
     {
      "title": "Deferred purchase entry",
      "rows": [
       {
        "side": "Dr",
        "acct": "Inventory",
        "amt": "340,000"
       },
       {
        "side": "Cr",
        "acct": "Payables",
        "amt": "340,000"
       }
      ]
     },
     {
      "title": "Interest at the end of each year",
      "rows": [
       {
        "side": "Dr",
        "acct": "Finance cost",
        "amt": "30,000"
       },
       {
        "side": "Cr",
        "acct": "Payables",
        "amt": "30,000"
       }
      ]
     },
     {
      "title": "Settlement after two years",
      "rows": [
       {
        "side": "Dr",
        "acct": "Payables",
        "amt": "400,000"
       },
       {
        "side": "Cr",
        "acct": "Cash",
        "amt": "400,000"
       }
      ]
     },
     {
      "title": "Storage and waste in the same period",
      "rows": [
       {
        "side": "Dr",
        "acct": "Storage expense",
        "amt": "12,000"
       },
       {
        "side": "Dr",
        "acct": "Abnormal waste",
        "amt": "7,000"
       },
       {
        "side": "Cr",
        "acct": "Cash (or payables)",
        "amt": "19,000"
       }
      ]
     }
    ],
    "note": "The 79,000 is not one line: 60,000 of finance cost over two years, and 12,000 of storage and 7,000 of waste that the Standard took out of inventory, while inventory stays at 340,000."
   },
   {
    "q": "A sales department holds goods with a selling value of 480,000 and the appropriate gross margin for the department is 30%. It also holds marked-down goods with a selling value of 60,000 whose margin is now 10%. Work out the cost of inventory using the retail method.",
    "steps": [
     "Goods at the original price = 480,000 − 60,000 = 420,000, cost = 420,000 × (1 − 30%) = 294,000",
     "Marked-down goods = 60,000, cost = 60,000 × (1 − 10%) = 54,000",
     "Total cost = 294,000 + 54,000 = 348,000",
     "So a single 30% rate on everything would have given 336,000, which is 12,000 below the true figure"
    ],
    "note": "That is exactly why the Standard says the percentage takes account of marked-down goods, and is calculated for each department."
   },
   {
    "q": "Opening inventory of 400 units at 50 each, a purchase of 600 units at 65 each, and a sale of 700 units. Work out the cost of sales and the closing inventory under FIFO and under the weighted average method, and compare them.",
    "steps": [
     "Total available = 400×50 + 600×65 = 20,000 + 39,000 = 59,000 over 1,000 units",
     "FIFO: cost of sales = 400×50 + 300×65 = 20,000 + 19,500 = 39,500",
     "FIFO: closing inventory = 300×65 = 19,500",
     "Average = 59,000 ÷ 1,000 = 59 per unit",
     "Average: cost of sales = 700×59 = 41,300, and closing inventory = 300×59 = 17,700",
     "Difference in cost of sales = 41,300 − 39,500 = 1,800 (FIFO is lower, so gross profit is higher)"
    ],
    "entries": [
     {
      "title": "Cost of sales entry (FIFO)",
      "rows": [
       {
        "side": "Dr",
        "acct": "Cost of sales",
        "amt": "39,500"
       },
       {
        "side": "Cr",
        "acct": "Inventory",
        "amt": "39,500"
       }
      ]
     }
    ],
    "note": "The total under both is 59,000. The difference is that FIFO leaves the balance at the most recent prices, while the average spreads the difference between the two."
   },
   {
    "q": "1,000 units with a total cost of 120,000. The estimated selling price is 150 per unit, the cost of completion 25, and the cost of sale 15. In the following period the cost of completion is 20 and the cost of sale 12, and the price is still 150. Work out the write-down, the reversal and the entry, and say what changes if the new NRV were 130.",
    "steps": [
     "First NRV = 150 − 25 − 15 = 110 per unit, so 110,000",
     "Cost of 120,000 is higher, so the write-down is 10,000",
     "New NRV = 150 − 20 − 12 = 118, so 118,000",
     "Reversal = 118,000 − 110,000 = 8,000, which is below the original write-down of 10,000 and leaves 118,000 below cost of 120,000, so the full amount is allowed",
     "If NRV were 130: the reversal is capped at the original write-down of 10,000, and the balance goes back to 120,000 (the cost ceiling), not 130,000"
    ],
    "entries": [
     {
      "title": "Write-down entry",
      "rows": [
       {
        "side": "Dr",
        "acct": "Inventory write-down loss",
        "amt": "10,000"
       },
       {
        "side": "Cr",
        "acct": "Inventory",
        "amt": "10,000"
       }
      ]
     },
     {
      "title": "Reversal entry",
      "rows": [
       {
        "side": "Dr",
        "acct": "Inventory",
        "amt": "8,000"
       },
       {
        "side": "Cr",
        "acct": "Write-down reversed",
        "amt": "8,000"
       }
      ]
     }
    ],
    "note": "Two ceilings work at the same time: the original write-down and cost. The lower one is what stops the reversal."
   }
  ]
 }
};
