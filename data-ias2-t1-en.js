/* IAS 2 — English mirror of data-ias2-t1.js */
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
  ],
  "odoo": "Nothing in Odoo is configured by the objective itself; it governs the asset-or-expense decision in every section after it."
 },
 "quiz": {
  "theory": [
   {
    "q": "Cost stays an asset on the balance sheet until when?",
    "opts": [
     "Until the revenue it relates to is recognised",
     "Until the end of the financial year",
     "Until you pay the supplier invoice",
     "Until you sell half the quantity"
    ],
    "a": 0,
    "ref": "IAS 2.1",
    "why": "The standard says the primary issue is the amount of cost recognised as an asset and carried forward until the related revenues are recognised. Not the payment date, not the balance sheet date."
   },
   {
    "q": "Which of these does the standard NOT provide?",
    "opts": [
     "How to determine cost",
     "How to recognise cost as an expense",
     "How to assign cost through cost formulas",
     "How to compute tax on profits"
    ],
    "a": 3,
    "ref": "IAS 2.1",
    "why": "It provides three things only: determination of cost, recognition as an expense including write-downs, and cost formulas. Tax on profits is a different standard."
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
 "episode": {
  "n": 1,
  "name": "Scope and definitions",
  "video": "1xNdD6MjUkWAyN-mjyG7ihy1LvgZl2EwE"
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
  ],
  "odoo": "If you carry agricultural produce or minerals at NRV, give them their own product category in Odoo (Inventory → Configuration → Product Categories) so they do not mix with cost-measured inventory."
 },
 "quiz": {
  "theory": [
   {
    "q": "Inventory that is a financial instrument is accounted for under:",
    "opts": [
     "IAS 2",
     "IFRS 9",
     "IAS 41",
     "IAS 16"
    ],
    "a": 1,
    "ref": "IAS 2.2",
    "why": "The standard explicitly excludes financial instruments and points to IAS 32 and IFRS 9. IAS 41 is agriculture, IAS 16 is property, plant and equipment."
   },
   {
    "q": "Agricultural produce after harvest is measured at NRV. That exception is from:",
    "opts": [
     "The whole standard",
     "The measurement requirements only",
     "The disclosure requirements only",
     "No exception: it is measured at cost"
    ],
    "a": 1,
    "ref": "IAS 2.4",
    "why": "Such inventories are excluded from only the measurement requirements. Recognition as an expense and disclosure still come from IAS 2."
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
  "mismatches": [
   {
    "t": "Odoo does not calculate NRV",
    "b": "The system shows carrying value at cost only. There is no field for net realisable value and no automatic comparison. So applying ¶9 has to come out of a report outside the system, followed by a manual adjustment to inventory."
   }
  ],
  "odoo": "Inventory → Reporting → Valuation shows carrying value using the costing method you chose. NRV is not calculated automatically."
 },
 "quiz": {
  "theory": [
   {
    "q": "Which of these is not inventory under the Standard?",
    "opts": [
     "Goods bought for resale",
     "Raw materials waiting for production",
     "Company equipment rented out to others",
     "Finished goods not yet sold"
    ],
    "a": 2,
    "why": "Equipment rented out to others is a fixed asset that is depreciated, not inventory. Inventory is assets held for sale, in the process of production for sale, or materials to be consumed in production or in a service.",
    "ref": "IAS 2.6"
   },
   {
    "q": "Net realisable value (NRV) equals?",
    "opts": [
     "The estimated selling price",
     "The estimated selling price less costs of completion and costs of sale",
     "Fair value less costs of sale",
     "Cost less depreciation"
    ],
    "a": 1,
    "why": "NRV is the estimated selling price in the ordinary course of business, less the costs of completion, less the costs necessary to make the sale.",
    "ref": "IAS 2.6"
   },
   {
    "q": "What is the difference between NRV and fair value?",
    "opts": [
     "No difference, it is the same figure",
     "Fair value is market based and governed by IFRS 13, while NRV is tied to the company's own costs",
     "NRV is always higher",
     "Fair value is only used in an active market"
    ],
    "a": 1,
    "why": "Fair value is an exit price between market participants at the measurement date (IFRS 13). NRV is the company's estimated selling price less the costs of completion and sale.",
    "ref": "IAS 2.6"
   }
  ]
 }
};
