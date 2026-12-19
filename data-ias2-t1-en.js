/* IAS2 — English mirror of data-ias2-t1.js */
window.IAS2_EN = window.IAS2_EN || { topics: [], exam: null };

window.IAS2_EN.topics[0] = {
 "id": "t1",
 "n": 1,
 "title": "Objective",
 "hook": "What this standard is really for: is this cost an asset or an expense?",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "The standard decides one thing: is this cost an asset or an expense?",
   "Cost stays an asset until the revenue it relates to is recognised.",
   "Then it tells you how to determine cost, when it becomes an expense, and how to assign it to units."
  ]
 },
 "paras": [
  "IAS 2.1"
 ],
 "explain": [
  "This standard is not a list of procedures. It sets one large rule: when does a cost you have paid stay an asset on the balance sheet, and when does it turn into an expense in profit or loss. Inventory is where money parks while it waits to be sold.",
  "The primary issue it solves: if you leave every cost as an asset, the balance sheet inflates and profit flatters itself. If you expense every cost at once, this year is punished and next year is credited for work done before. The standard asks one question: when will this cost produce revenue? What produces revenue later stays an asset; what will not becomes an expense.",
  "That is why it gives you three things: how to determine cost, how to recognise it as an expense later (including any write-down to net realisable value), and how to assign cost to units through cost formulas."
 ],
 "explainHeads": [
  "The standard solves one problem",
  "Asset or expense?",
  "Three things it gives you"
 ],
 "reality": {
  "problems": [
   {
    "t": "The objective is read as a skipped introduction",
    "b": "Most readers pass over the objective and then disagree on the detail. The objective states the whole logic in one line: cost stays an asset until the revenue it relates to is recognised. Every later disagreement goes back to that line."
   },
   {
    "t": "Inventory treated as a balance sheet line only",
    "b": "Inventory drives profit. Every pound of cost left in inventory is profit not yet shown, and every pound expensed early is profit given up for nothing."
   }
  ],
  "judgements": [
   {
    "t": "A cost that serves more than one year",
    "b": "The question is not the type of cost but when its related revenue arrives. A cost that serves future periods stays an asset; one consumed this period becomes an expense."
   }
  ],
  "mismatches": [
   {
    "t": "The objective is not application guidance",
    "b": "It is one paragraph of logic, not implementation steps. Steps live in the sections that follow."
   }
  ]
 },
 "quiz": {
  "theory": [
   {
    "q": "A company pays 50,000 for one year of insurance on its inventory, covering next year. Under the logic of the standard?",
    "opts": [
     "Full expense this year",
     "An asset spread over the period it serves",
     "Added to the cost of inventory",
     "Deferred until the goods are sold"
    ],
    "a": 1,
    "ref": "IAS 2.1",
    "why": "Cost stays an asset until the revenue it relates to is recognised. Next year's insurance is not this year's expense, and it is not part of inventory cost."
   },
   {
    "q": "Goods costing 100 with an expected selling price of 80 are carried at cost. The effect?",
    "opts": [
     "No effect on profit",
     "Inventory and profit are both overstated by 20 per unit",
     "Expense rises by 20",
     "Liabilities fall"
    ],
    "a": 1,
    "ref": "IAS 2.1",
    "why": "Cost stays an asset only if it is recoverable. Carrying an unrecoverable cost inflates inventory and profit together."
   },
   {
    "q": "A company expenses every cost immediately. The effect across two years?",
    "opts": [
     "Profit is right in both years",
     "Profit is understated this year and overstated next year when the goods are sold",
     "Inventory inflates",
     "No difference, the total is the same"
    ],
    "a": 1,
    "ref": "IAS 2.1",
    "why": "Expensing early shifts profit between years: this year is punished and next year is credited for work done before."
   },
   {
    "q": "Which sentence states the objective of the standard?",
    "opts": [
     "Determining the expected selling price",
     "Determining the amount of cost recognised as an asset and carried forward until the related revenue is recognised",
     "Setting a profit margin per product",
     "Setting the purchasing policy"
    ],
    "a": 1,
    "ref": "IAS 2.1",
    "why": "That is the objective as written: the primary issue is the amount of cost recognised as an asset and carried forward until the related revenues are recognised."
   },
   {
    "q": "Why does the standard require a write-down to net realisable value?",
    "opts": [
     "To reduce tax",
     "So an asset is not carried above the amount recoverable",
     "To increase profit",
     "To align cost formulas"
    ],
    "a": 1,
    "ref": "IAS 2.1",
    "why": "If cost exceeds what will be recovered, the asset is carried above its recoverable amount; the write-down brings it back."
   }
  ]
 }
};

window.IAS2_EN.topics[1] = {
 "id": "t2",
 "n": 2,
 "title": "Scope",
 "hook": "When this standard applies, and when it sends you to another one",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "The standard applies to all inventories.",
   "Financial instruments go to IFRS 9; biological assets and produce at harvest go to IAS 41.",
   "Producers of agriculture and minerals, and broker-traders, are out of measurement only, when they measure at NRV or fair value less costs to sell."
  ]
 },
 "paras": [
  "IAS 2.2",
  "IAS 2.3",
  "IAS 2.4",
  "IAS 2.5"
 ],
 "explain": [
  "The rule: the standard applies to all inventories. There are two exceptions only: financial instruments (a share or a bond), which belong to IAS 32 and IFRS 9; and biological assets related to agricultural activity and agricultural produce at the point of harvest, which belong to IAS 41.",
  "There is a second, different exception: not \"the standard does not apply\" but \"measurement only\". Producers of agricultural and forest products, agricultural produce after harvest, and minerals and mineral products, when they measure at NRV under well-established industry practice, are outside the measurement requirements: they are carried at NRV, and the change goes to profit or loss in the period of the change.",
  "The same applies to broker-traders: those who buy or sell commodities for others or on their own account to profit from price movements. They measure at fair value less costs to sell, with changes in profit or loss. Both groups are outside measurement only, not outside the standard altogether.",
  "When does that exception actually run? When sale is assured: a forward contract, a government guarantee, or an active market with negligible risk of failure to sell. Only then do you measure at NRV. If sale is not assured, there is no exception and the standard applies."
 ],
 "explainHeads": [
  "The rule and the two exceptions",
  "The measurement exception: agriculture and minerals",
  "Broker-traders",
  "When the exception actually runs"
 ],
 "reality": {
  "problems": [
   {
    "t": "Agricultural produce carried at cost regardless",
    "b": "After harvest, when sale is assured by an active market, a forward contract or a government guarantee, it is measured at NRV, not cost, and the change goes to profit or loss in the period."
   },
   {
    "t": "A share or bond counted as inventory",
    "b": "A securities portfolio held for sale is not inventory, even for a trading house. It is IFRS 9, and the difference is not cosmetic: measurement and recognition both differ."
   }
  ],
  "judgements": [
   {
    "t": "A farming company selling into the local market",
    "b": "With no forward contract, no active market and no guarantee, there is no exception: cost, then the lower of cost and NRV like any other inventory."
   }
  ],
  "mismatches": [
   {
    "t": "The exception read as cancelling the standard",
    "b": "It removes measurement only. Recognition as an expense and disclosure still come from IAS 2."
   }
  ]
 },
 "quiz": {
  "theory": [
   {
    "q": "A company holds bonds in a trading portfolio. That portfolio is accounted for under:",
    "opts": [
     "IAS 2, because it is held for sale",
     "IFRS 9, because these are financial instruments",
     "IAS 41",
     "IAS 16"
    ],
    "a": 1,
    "ref": "IAS 2.2",
    "why": "The standard excludes financial instruments outright and points to IFRS 9, even for a trading house."
   },
   {
    "q": "A farm sells harvested produce under a forward contract. Measurement?",
    "opts": [
     "At growing cost",
     "At net realisable value, with the change in profit or loss",
     "At fair value with no adjustment",
     "At the lower of cost and NRV"
    ],
    "a": 1,
    "ref": "IAS 2.3",
    "why": "Produce after harvest is measured at NRV when sale is assured, and the change goes to profit or loss in the period."
   },
   {
    "q": "Same produce, but no forward contract and no active market. Measurement?",
    "opts": [
     "NRV anyway",
     "The lower of cost and NRV like any inventory",
     "Fair value less costs to sell",
     "Market price with no costs"
    ],
    "a": 1,
    "ref": "IAS 2.4",
    "why": "The exception runs only when sale is assured. Otherwise there is no exception and the standard applies."
   },
   {
    "q": "What exactly does the exception in paragraphs 3-5 remove?",
    "opts": [
     "The whole standard",
     "The measurement requirements only",
     "Disclosure only",
     "Recognition as an expense"
    ],
    "a": 1,
    "ref": "IAS 2.4",
    "why": "Such inventories are excluded from the measurement requirements only; recognition as an expense and disclosure still come from IAS 2."
   },
   {
    "q": "A commodity broker-trader measures at fair value less costs to sell. Where does the change go?",
    "opts": [
     "Equity",
     "Profit or loss in the period of the change",
     "Other comprehensive income",
     "Closing inventory only"
    ],
    "a": 1,
    "ref": "IAS 2.3",
    "why": "Changes in fair value less costs to sell are recognised in profit or loss in the period of the change."
   }
  ]
 }
};

window.IAS2_EN.topics[2] = {
 "id": "t3",
 "n": 3,
 "title": "Definitions",
 "hook": "What inventory actually is, and what only looks like it",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "Inventory is held for sale, in production for sale, or as materials consumed in production or services.",
   "Net realisable value = selling price - costs of completion - costs of sale.",
   "Fair value is a market price; NRV is your own number after your own costs."
  ]
 },
 "paras": [
  "IAS 2.6",
  "IAS 2.7",
  "IAS 2.8"
 ],
 "explain": [
  "Picture yourself in the warehouse at year end, counting. Someone asks: is everything in this room inventory? No. Some of it is a fixed asset, some of it is not yours at all, and some of it really is inventory. The Standard does not ask where the thing is. It asks what it is and what it is for, and on that basis puts it in one of three buckets.",
  "Inventory is one of three things only: goods held for sale in your ordinary business; production still in process that is meant to be sold; or materials and supplies to be consumed in production or in providing a service. Take a bakery: flour and sugar (materials), dough proving (work in progress), bread on the shelf (finished goods). All three are inventory, each at a different stage.",
  "Machine spare parts, consumables used up in administration or selling (display samples among them), and goods you hold on consignment that are not yours. All of them are sitting in the warehouse, and none of them is inventory. Materials and supplies that will be consumed in production or in providing a service are inventory, even though they are not sold as they are. Spare parts are a fixed asset if they serve more than one period, and consignment goods are inventory for their owner, not for you. The first check in any audit is sorting the warehouse into those three buckets.",
  "The standard names five things outright: goods purchased and held for resale; land and other property held for sale; finished goods; work in progress; and raw materials. What matters is not where the item sits but what it is held for.",
  "You have a phone you want to sell for 1,000. But you must repair it for 100 and pay a 50 selling commission. What stays with you is 850. That is exactly net realisable value (NRV): the estimated selling price, less the cost of completion, less the cost necessary to make the sale.",
  "A selling price is a hope; NRV is money that arrives. The gap between them is the work still to be done and the costs still to be paid to make the sale. That is why the Standard measures at NRV and not at the price on the shelf label.",
  "Fair value (governed by IFRS 13) is the price you would receive to sell the asset in an orderly transaction between market participants at the measurement date. It is the market price between a willing seller and a willing buyer, not your own price after your own costs. NRV is about you and your costs; fair value is about the market. They are not substitutes, and you cannot calculate one and call it the other."
 ],
 "explainHeads": [
  "Standing on the warehouse floor",
  "The three buckets that count as inventory",
  "Things that look like inventory but are not",
  "The five the standard names",
  "NRV: the number that actually reaches your pocket",
  "Why NRV and not the selling price?",
  "Fair value: a completely different number"
 ],
 "reality": {
  "problems": [
   {
    "t": "Items in the warehouse that are not inventory",
    "b": "Spare parts for equipment, consumables, samples, and goods you hold on consignment that are not yours. The Standard judges an asset by its nature and its purpose, not by where it is sitting. The first check in any audit is sorting what is in the warehouse: what is inventory, what is a fixed asset, and what is not yours at all."
   },
   {
    "t": "The rule gets applied once a year",
    "b": "Many companies compare against NRV at year end only, then forget it for the rest of the year. The Standard wants measurement at every reporting date, and that includes quarterly and half-yearly reports too."
   },
   {
    "t": "Confusing NRV with fair value",
    "b": "NRV gets calculated as the selling price, or fair value gets calculated and then called NRV. The result is a wrong figure on the balance sheet and overstated profit, because the costs of completion and sale were never deducted."
   }
  ],
  "judgements": [
   {
    "t": "Spare parts: inventory or fixed asset?",
    "b": "If they will be consumed in production or in providing a service, they are inventory. If they last more than one period, serve more than one cycle and are not part of production, they are a fixed asset. The dividing line is purpose and use, not price."
   },
   {
    "t": "Goods on consignment",
    "b": "Goods you hold for someone else are not your inventory, and they show as inventory for the original owner. The contract decides it: who carries the risk of damage, and who sets the price."
   },
   {
    "t": "Land or property held for sale",
    "b": "If that is the company's ordinary activity, it is inventory. The same asset held for use in operations is a fixed asset. Held for renting out and investment, it is investment property."
   }
  ],
  "mismatches": []
 },
 "quiz": {
  "theory": [
   {
    "q": "Goods held on consignment in your warehouse belong to a supplier. Whose inventory are they?",
    "opts": [
     "Yours, because they are in your warehouse",
     "The owner's (the supplier)",
     "Nobody's",
     "Split between you"
    ],
    "a": 1,
    "ref": "IAS 2.6",
    "why": "The standard judges by nature, ownership and purpose, not location. Consigned goods are the owner's inventory."
   },
   {
    "q": "Spare parts for machinery, useful for 5 years, not part of production. Classified as:",
    "opts": [
     "Inventory because they are in the store",
     "Property, plant and equipment because they serve more than one period",
     "An expense immediately",
     "An intangible"
    ],
    "a": 1,
    "ref": "IAS 2.6",
    "why": "Purpose and use decide. What serves several periods and is not part of production is a fixed asset."
   },
   {
    "q": "Cost 500, expected selling price 700, completion 150, selling costs 80. NRV?",
    "opts": [
     "700",
     "620",
     "470",
     "550"
    ],
    "a": 2,
    "ref": "IAS 2.6",
    "why": "NRV = 700 − 150 − 80 = 470. The selling price alone is not NRV."
   },
   {
    "q": "Same example: is there a write-down?",
    "opts": [
     "No, the selling price is above cost",
     "Yes, 30",
     "Yes, 150",
     "No comparison is needed"
    ],
    "a": 1,
    "ref": "IAS 2.9",
    "why": "Cost 500 against NRV 470 gives a write-down of 30. The comparison is with NRV, not with the selling price."
   },
   {
    "q": "Fair value differs from NRV because fair value:",
    "opts": [
     "Deducts completion and selling costs",
     "Is a market price between market participants, not your number after your costs",
     "Is always higher",
     "Is computed per unit"
    ],
    "a": 1,
    "ref": "IAS 2.6",
    "why": "Fair value is a market price in an orderly transaction; NRV is your own number after completion and selling costs."
   }
  ]
 }
};
