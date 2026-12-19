/* IAS2 — English mirror of data-ias2-t3.js */
window.IAS2_EN = window.IAS2_EN || { topics: [], exam: null };

window.IAS2_EN.topics[4] = {
 "id": "t5",
 "n": 5,
 "title": "Recognition as an expense",
 "hook": "When cost leaves the balance sheet, and which line of profit or loss it lands on",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "When you sell, the carrying amount goes to expense in the same moment the revenue appears.",
   "A write-down to NRV, shrinkage and abnormal waste are expensed in their own period.",
   "A reversal of a write-down reduces the expense; it is not revenue."
  ]
 },
 "paras": [
  "IAS 2.34",
  "IAS 2.35"
 ],
 "explain": [
  "The principle is simple: when you sell, the cost of the goods leaves in the same period as the revenue related to the sale. Not before, and not after.",
  "If the revenue lands in January and the cost in February, January looks like a month with no cost and February looks like a loss. The statement misleads twice, and the manager concludes January was a great month.",
  "A write-down to net realisable value, and inventory losses, are recognised as an expense in the period the write-down or loss occurs, not in the period the goods are sold. The reason is that the asset lost value in that period, and the goods still sitting in the warehouse are not the ones that absorbed the loss.",
  "A reversal of a write-down is recognised as a reduction of the amount of inventory recognised as an expense, in the period the reversal occurs, not as revenue. The loss was an expense, so reversing it reduces that same expense.",
  "There is a special case: inventory allocated as part of an asset the company is building for itself, such as a component in a machine it is constructing. That inventory is expensed over the useful life of the asset, not all at once at the time of transfer.",
  "Why? Because it has become part of an asset that will serve for years. Expense it at once and the first year is loss making while the four years after it are artificially profitable, and the machine looks free from then on.",
  "The carrying amount of the inventory after the write-down is 110,000, and 1,000 units were sold at 150 each. Let us see where each figure lands.",
  "1,000 x 150 = 150,000. Receivables debited, revenue credited, in the period the customer took control.",
  "The carrying amount of 110,000 is what leaves inventory into cost of sales, not 120,000. The 10,000 was already expensed in the period of the write-down, and expensing it again here would charge it twice.",
  "Gross profit = 150,000 - 110,000 = 40,000. The 10,000 write-down shows on its own line in the statement (not inside cost of sales) so the reader can see it, and the 8,000 reversal reduces the expense in the period it happens.",
  "Cost leaves with revenue in the same period. The write-down is an expense in its own period, and the reversal reduces the expense rather than creating revenue. Inventory converted into a component of an asset is expensed over the life of that asset. That ordering is what makes the profit figure in the statement mean something."
 ],
 "explainHeads": [
  "When you sell, cost leaves with revenue",
  "Why does the ordering matter?",
  "Write-downs and losses: an expense in their own period",
  "The reversal: a reduction of the expense",
  "The special case: inventory converted into an asset",
  "Why over the life of the asset?",
  "The example: selling 1,000 units",
  "Step 1: the revenue",
  "Step 2: cost of sales",
  "Step 3: the profit and where each figure sits",
  "What to take away"
 ],
 "calc": {
  "title": "The example on one screen",
  "rows": [
   [
    "1) Revenue = 1,000 x 150",
    "150,000"
   ],
   [
    "2) Carrying amount after the write-down",
    "110,000"
   ],
   [
    "3) Cost of sales",
    "110,000"
   ],
   [
    "4) Gross profit = 150,000 - 110,000",
    "40,000"
   ],
   [
    "5) The write-down (its own period)",
    "10,000, a separate expense"
   ],
   [
    "6) The reversal",
    "8,000, a reduction of the expense"
   ]
  ],
  "total": [
   "Gross profit after the sale",
   "40,000"
  ]
 },
 "entries": [
  {
   "title": "Revenue entry",
   "rows": [
    {
     "side": "Dr",
     "acct": "Receivables",
     "amt": "150,000"
    },
    {
     "side": "Cr",
     "acct": "Revenue",
     "amt": "150,000"
    }
   ],
   "note": "Revenue is recorded in the period the customer took control of the goods, not in the period of the invoice or the collection."
  },
  {
   "title": "Cost of sales entry",
   "rows": [
    {
     "side": "Dr",
     "acct": "Cost of sales",
     "amt": "110,000"
    },
    {
     "side": "Cr",
     "acct": "Inventory",
     "amt": "110,000"
    }
   ],
   "note": "The carrying amount of 110,000 (after the write-down) is what leaves, not 120,000. Had the write-down been buried inside cost of sales instead of showing on its own, the figure would have been 120,000 and gross profit 30,000 instead of 40,000, and the 10,000 would have disappeared inside the expense."
  }
 ],
 "reality": {
  "problems": [
   {
    "t": "The reversal sitting in revenue",
    "b": "A reversal of a write-down gets put with revenue and gross profit looks better. The Standard says a reduction of the expense, and the difference changes the comparatives between years."
   },
   {
    "t": "The write-down left inside inventory",
    "b": "The adjustment is calculated on paper and never recorded, so inventory on the balance sheet is higher than it should be and the loss never shows."
   },
   {
    "t": "Inventory converted into an asset expensed at once",
    "b": "Inventory used in building an internal asset goes out as a full expense in the year of transfer. It should be expensed over the life of the asset, otherwise the first year is loss making and the four years after it are artificially profitable."
   },
   {
    "t": "Cost leaving before or after revenue",
    "b": "Delivered in January, invoiced in February: the cost and the expense land in two different periods, and profit is spread wrongly across the two years."
   }
  ],
  "judgements": [
   {
    "t": "Matching revenue on long contracts",
    "b": "In contracting and stage by stage production, the cost has to leave in the same proportion as the revenue recognised. That link is a real accounting judgement and needs a written policy."
   },
   {
    "t": "Converted inventory: asset or expense?",
    "b": "If the inventory becomes part of an asset that serves more than one period, it turns into a fixed asset and is expensed over its life. If it is part of a product that will be sold, it stays inventory until the sale. The final purpose of the asset decides it."
   },
   {
    "t": "Cost of sales: what goes in it?",
    "b": "Not only what was sold. ¶38 adds unallocated production overheads and abnormal waste. The decision needs the accounts sorted before the month is closed."
   }
  ],
  "mismatches": []
 },
 "quiz": {
  "theory": [
   {
    "q": "A company uses the standard cost method. It is permitted provided:",
    "opts": [
     "The result approximates actual cost",
     "Management approves",
     "It is updated every 5 years",
     "It is not permitted"
    ],
    "a": 0,
    "ref": "IAS 2.21",
    "why": "Techniques such as standard cost are permitted for convenience only if the results approximate cost."
   },
   {
    "q": "The retail method computes cost from:",
    "opts": [
     "Unit counts",
     "The ratio of cost to selling price",
     "The latest purchase price",
     "Weighted average"
    ],
    "a": 1,
    "ref": "IAS 2.22",
    "why": "The retail method reduces selling price by the cost ratio, which suits retail with many lines."
   },
   {
    "q": "Standard costs have drifted well away from actual. What is required?",
    "opts": [
     "Leave them",
     "Review and revise, otherwise they no longer approximate cost",
     "Switch to FIFO",
     "Put the difference in equity"
    ],
    "a": 1,
    "ref": "IAS 2.21",
    "why": "Standard costs are reviewed regularly and revised in the light of current conditions."
   },
   {
    "q": "In the retail method, if selling prices were cut heavily at year end, the ratio:",
    "opts": [
     "Stays as it is",
     "Is adjusted to reflect the markdown",
     "Becomes NRV",
     "Is not used"
    ],
    "a": 1,
    "ref": "IAS 2.22",
    "why": "The ratio is adjusted for significant markdowns, otherwise cost comes out above reality."
   },
   {
    "q": "The real difference between a measurement technique and a cost formula:",
    "opts": [
     "None",
     "A technique is a way to arrive at cost; a formula is a way to assign cost to units",
     "Techniques are for services",
     "Techniques are mandatory"
    ],
    "a": 1,
    "ref": "IAS 2.21",
    "why": "Techniques (standard cost, retail) approximate cost; formulas (FIFO, average) assign it to units."
   }
  ],
  "practical": {
   "q": "The company sold 1,000 units at 150 each. The carrying amount of the inventory after the write-down is 110,000. Work out revenue, cost of sales and gross profit, write the two entries, and say where the write-down and the reversal hit profit or loss.",
   "steps": [
    "Revenue = 1,000 × 150 = 150,000",
    "Cost of sales = the carrying amount after the write-down = 110,000",
    "Gross profit = 150,000 − 110,000 = 40,000",
    "The 10,000 write-down is an expense in the period it happens, on its own line, not inside cost of sales",
    "The 8,000 reversal is a reduction of the expense, not revenue"
   ],
   "entries": [
    {
     "title": "Revenue entry",
     "rows": [
      {
       "side": "Dr",
       "acct": "Receivables",
       "amt": "150,000"
      },
      {
       "side": "Cr",
       "acct": "Revenue",
       "amt": "150,000"
      }
     ]
    },
    {
     "title": "Cost of sales entry",
     "rows": [
      {
       "side": "Dr",
       "acct": "Cost of sales",
       "amt": "110,000"
      },
      {
       "side": "Cr",
       "acct": "Inventory",
       "amt": "110,000"
      }
     ]
    }
   ],
   "note": "If the write-down had been put inside cost of sales, the figure would have been 120,000 and gross profit 30,000. The 10,000 difference is in one place only in the statement."
  }
 }
};

window.IAS2_EN.topics[5] = {
 "id": "t6",
 "n": 6,
 "title": "Disclosure",
 "hook": "The figure on the balance sheet is not enough. The reader wants to see the movement",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "The accounting policy for inventories, including the cost formula used.",
   "The carrying amount of each classification, and the amount carried at fair value less costs to sell.",
   "The amount recognised as expense during the period, including write-downs and reversals."
  ]
 },
 "paras": [
  "IAS 2.36",
  "IAS 2.37",
  "IAS 2.38"
 ],
 "explain": [
  "Plenty of statements disclose inventory as a single figure. The reader cannot tell what it is made of, why it moved, whether there was a write-down, or whether any of it is pledged. The Standard is blunt: a figure on its own is not a disclosure. A disclosure is the figure together with its movement and the reasons for it.",
  "The Standard requires eight disclosures: the accounting policy for measuring inventory including the cost formula, the total carrying amount and the carrying amount by classifications appropriate to the company, the carrying amount carried at fair value less costs to sell, the amount recognised as an expense, the amount of any write-down, the amount of any reversal, the circumstances or events that led to the reversal, and the carrying amount pledged as security for liabilities.",
  "The common classifications are merchandise, production supplies, materials, work in progress and finished goods. The Standard does not impose those five word for word; it requires classifications appropriate to the company. A manufacturer of a single product may use materials, work in progress and finished goods, while a trading company uses merchandise and packing materials.",
  "The amount recognised as an expense during the period, usually called cost of sales, is not only what was sold. It includes the costs that were part of inventory and were sold, plus unallocated production overheads, plus abnormal waste. The company's circumstances may call for adding distribution costs.",
  "The two that get missed in practice: the amount of the reversal, and the circumstances that led to it. Without them the reader cannot check the figure, or tell a price recovery from a cost reduction.",
  "And if inventory is pledged as security for a loan, its amount has to be disclosed. That figure is not a field in any system, it comes out of the financing contracts, and if nobody collects it the disclosure is incomplete.",
  "A manufacturer holds raw materials of 200,000, work in progress of 150,000, finished goods of 320,000, and inventory of 100,000 pledged as security. Write-downs during the year were 15,000, and a reversal of 6,000 arose because the price of one item improved.",
  "State the cost formula (FIFO or average) and present the balance by classification: 200,000, 150,000 and 320,000, a total of 670,000.",
  "Then the movement: the amount recognised as an expense during the period (cost of sales), the 15,000 write-down, the 6,000 reversal and the circumstances behind it, and the 100,000 pledged.",
  "The figure, the classifications, the movement, the reasons, and what is pledged. Miss any one of them and the reader cannot judge the quality of the balance, and the disclosure is decoration rather than information."
 ],
 "explainHeads": [
  "A figure on its own is not a disclosure",
  "The eight disclosures the Standard requires",
  "Classifications: pick the ones that describe your business",
  "Cost of sales: not only what was sold",
  "The two that always get forgotten",
  "The pledged balance",
  "The example: a manufacturer",
  "Step 1: the policy and the classifications",
  "Step 2: the movement and the reasons",
  "What to take away"
 ],
 "entries": null,
 "reality": {
  "problems": [
   {
    "t": "The total balance and nothing else",
    "b": "Plenty of statements disclose a single inventory figure with no classifications and no write-down or reversal. The reader cannot see the movement in the asset or the quality of the balance."
   },
   {
    "t": "The reversal amount and its circumstances get forgotten",
    "b": "¶36 (f) and (g) are the two most often missed in practice: the amount of the reversal and the circumstances that led to it. Without them the figure cannot be checked."
   },
   {
    "t": "The cost formula is never named",
    "b": "The policy is written in general terms without naming FIFO or average. That disclosure is required, not optional."
   }
  ],
  "judgements": [
   {
    "t": "Classifications that fit the company",
    "b": "The Standard does not impose those five word for word. It requires classifications appropriate to the company. A manufacturer of a single product may classify as materials, work in progress and finished goods, while a trading company uses merchandise and packing materials."
   },
   {
    "t": "What belongs in cost of sales?",
    "b": "The Standard says the costs that were in inventory and were sold, plus unallocated costs, plus abnormal waste, and distribution may be added where the circumstances call for it. The decision needs the accounts clearly sorted."
   },
   {
    "t": "Disclosing fair value less costs to sell",
    "b": "Item (c) applies only to inventory carried at fair value less costs to sell, such as commodity traders. If you do not hold that kind, you disclose that it is nil or not applicable, as appropriate."
   }
  ],
  "mismatches": []
 },
 "quiz": {
  "theory": [
   {
    "q": "Bought 100 units at 10 and 100 at 14; sold 120. Cost of sales under FIFO?",
    "opts": [
     "1,440",
     "1,240",
     "1,200",
     "1,480"
    ],
    "a": 1,
    "ref": "IAS 2.25",
    "why": "FIFO: 100 × 10 + 20 × 14 = 1,240; the remaining 80 units at 14 are 1,120 of inventory."
   },
   {
    "q": "Same data, weighted average. Cost of sales?",
    "opts": [
     "1,240",
     "1,440",
     "1,200",
     "1,320"
    ],
    "a": 1,
    "ref": "IAS 2.25",
    "why": "Average = (1,000 + 1,400) ÷ 200 = 12, so cost of sales is 120 × 12 = 1,440."
   },
   {
    "q": "Is LIFO permitted under IAS 2?",
    "opts": [
     "Permitted",
     "Prohibited",
     "Permitted with disclosure",
     "Permitted for interchangeable goods only"
    ],
    "a": 1,
    "ref": "IAS 2.25",
    "why": "LIFO is prohibited. FIFO and weighted average are permitted."
   },
   {
    "q": "An item with no substitute, built for one specific project, uses:",
    "opts": [
     "FIFO",
     "Weighted average",
     "Specific identification",
     "Any of them"
    ],
    "a": 2,
    "ref": "IAS 2.25",
    "why": "Items that are not ordinarily interchangeable are assigned by specific identification."
   },
   {
    "q": "A company moves from FIFO to weighted average. That is:",
    "opts": [
     "Prohibited",
     "A change in accounting policy, applied retrospectively and disclosed",
     "Permitted without disclosure",
     "Applied prospectively only"
    ],
    "a": 1,
    "ref": "IAS 2.36",
    "why": "Changing the cost formula is a change in accounting policy, applied retrospectively and disclosed."
   }
  ],
  "practical": {
   "q": "A manufacturer holds raw materials of 200,000, work in progress of 150,000, finished goods of 320,000, and inventory of 100,000 pledged as security for a loan. Write-downs during the year were 15,000, and a reversal of 6,000 arose because the price of one item improved. List five required disclosures, and identify two that companies usually forget.",
   "steps": [
    "The accounting policy and the cost formula (FIFO or average)",
    "The carrying amount by classification: raw materials 200,000 / work in progress 150,000 / finished goods 320,000",
    "The amount of inventory recognised as an expense during the period (cost of sales)",
    "The write-down of 15,000 recognised as an expense",
    "The reversal of 6,000 and the circumstances that led to it, and the pledged balance of 100,000",
    "Usually forgotten: the amount of the reversal (f) and the circumstances behind it (g), and the pledged balance (h)"
   ],
   "note": "The pledged balance has to be collected from the financing contracts before the statements are closed."
  }
 }
};
