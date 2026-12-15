/* IFRS 15 — Topics 4 to 6, English mirror of data-ifrs15-t2.js */
window.IFRS15_EN = window.IFRS15_EN || { topics: [], exam: null };

window.IFRS15_EN.topics[3] = {
  id: "t4", n: 4,
  title: "Step 3: the transaction price",
  hook: "Variable consideration, constraining it, the financing element, and consideration paid to the customer",
  episode: null,
  paras: ["IFRS 15.47", "IFRS 15.50", "IFRS 15.53", "IFRS 15.56", "IFRS 15.60", "IFRS 15.66", "IFRS 15.70"],
  explain: [
    "The transaction price is the amount you expect to be entitled to in exchange for transferring the goods or services to the customer, excluding amounts collected on behalf of a third party such as sales taxes. It can be a fixed amount, a variable amount, or both together.",
    "Variable consideration, such as discounts, rebates, late penalties and performance bonuses, is estimated in one of two ways: the expected value, which is the sum of probability weighted amounts and suits you when you have many similar contracts, or the most likely amount, which suits a contract with only two possible outcomes, such as a bonus that is either earned or not.",
    "Variable consideration does not go into the transaction price in full. It goes in only to the extent that it is highly probable there will be no significant reversal of cumulative revenue when the uncertainty is resolved. The more uncertain the estimate, the smaller the amount you include.",
    "Where the timing of payments gives the customer or the company a benefit of financing, the transaction price is adjusted for the time value of money. It does not matter whether that is written in the contract explicitly; what matters is that the payment terms provide significant financing. Two years deferred is not the same price as a cash sale.",
    "Non-cash consideration, such as goods, shares or services, is measured at fair value at contract inception. Fair value is measured under IFRS 13, and it may be measured by reference to the stand-alone selling price of the good if you cannot measure it reliably.",
    "Consideration paid to the customer, such as a rebate, coupon or incentive, is deducted from the transaction price and therefore from revenue, unless it is in exchange for a distinct good or service you receive from the customer. Cash incentives to a customer are not a marketing expense, they are a reduction of revenue."
  ],
  explainHeads: ["What the transaction price is", "Estimating variable consideration", "Constraining variable consideration", "The significant financing element", "Non-cash consideration", "Consideration paid to the customer"],
  calc: {
    title: "Variable consideration at expected value",
    rows: [["Bonus of 100,000 × 60% probability", "60,000"], ["Bonus of 80,000 × 40% probability", "32,000"]],
    total: ["Expected transaction price", "92,000"]
  },
  entries: [],
  reality: {
    problems: [
      { t: "A later discount recorded as an expense", b: "A volume discount paid to the customer at year end gets recorded as selling expense. It should be a reduction of the transaction price, which means a reduction of revenue, not an expense." },
      { t: "The financing element ignored", b: "A sale of 1,200,000 due in two years where the cash selling price is 1,000,000. The 200,000 difference is financing interest spread over the two years, not sale revenue." },
      { t: "A performance bonus recognised in full", b: "A bonus of 500,000 tied to the customer approving the specifications, where approval is not likely. It should not go into the transaction price in full; it goes in only to the extent it is certain not to reverse." }
    ],
    judgements: [
      { t: "Expected value or most likely amount", b: "One contract with two outcomes (bonus or no bonus) points to the most likely amount. A large portfolio of similar contracts with different amounts points to the expected value." },
      { t: "The practical expedient for financing", b: "The Standard offers a simplification: where the gap between cash and deferred payment is less than a year, it is usually not treated as significant financing, but that depends on the actual interest, not on the period alone." }
    ],
    mismatches: [
      { t: "Odoo deducts it or expenses it", b: "If the discount is recorded as a journal item against revenue, that is right. If it is recorded on a marketing expense account, it has to be reclassified as a reduction of revenue." }
    ],
    odoo: "Variable incentives and discounts are recorded in Odoo as a price list or a discount on the order line. Where the incentive is paid to the customer after the sale, record it as a credit note on the same revenue account so that it stays a reduction of revenue and not an expense."
  },
  quiz: {
    theory: [
      { q: "The transaction price is:", opts: ["The invoice value", "The amount expected to be entitled to in exchange for transferring goods or services, excluding amounts collected for a third party", "The list price", "The amount collected in cash"], a: 1, why: "The transaction price is the consideration expected to be entitled to, excluding amounts collected on behalf of a third party such as certain sales taxes.", ref: "IFRS 15.47" },
      { q: "A contract has two possible outcomes: either a bonus of 100,000 or nothing. The most appropriate way to estimate variable consideration is:", opts: ["Expected value", "Most likely amount", "The arithmetic average of the two", "Always zero"], a: 1, why: "The most likely amount suits a contract with two possible outcomes, while the expected value suits a large number of similar contracts.", ref: "IFRS 15.53" },
      { q: "Variable consideration enters the transaction price:", opts: ["At its full estimated amount", "Only to the extent that it is highly probable there will be no significant reversal of cumulative revenue", "At 50% always", "Only after actual collection"], a: 1, why: "The constraint on variable consideration: it is included only to the extent it is highly probable there will be no significant reversal of cumulative revenue when the uncertainty is resolved.", ref: "IFRS 15.56" }
    ]
  ,
    practical: {
      "q": "A contract of 1,000,000 carries a performance bonus of 200,000 at a 70% probability and a late-delivery penalty of 100,000 at a 30% probability. The entity has done this work for this customer before, and on that history it concludes that it is highly probable that no significant reversal of cumulative revenue will occur on the bonus. Work out the transaction price.",
      "steps": [
        "Expected bonus = 200,000 × 70% = 140,000.",
        "Expected penalty = 100,000 × 30% = 30,000.",
        "Expected value of the variable consideration = 140,000 - 30,000 = 110,000.",
        "The constraint in IFRS 15.56 applies to that estimate: only the amount for which it is highly probable that no significant reversal will occur is included. Here the entity has concluded, on its history with this customer, that the condition is met, so the full 110,000 is included. Had it concluded otherwise, the amount included would be lower, and that judgement would have to be disclosed.",
        "Transaction price = 1,000,000 + 110,000 = 1,110,000, and the entry is for 1,110,000."
      ],
      "entries": [
        {
          "title": "Recording revenue when the obligation is performed",
          "rows": [
            {
              "side": "Dr",
              "acct": "Contract asset",
              "amt": "1,110,000"
            },
            {
              "side": "Cr",
              "acct": "Revenue",
              "amt": "1,110,000"
            }
          ]
        }
      ],
      "note": "Two steps in order: first the estimate of 110,000, then the constraint, which guards against a downward correction of revenue already recognised. The judgement is what decides the number, not the arithmetic, and it is reassessed each period."
    }
  }
};

window.IFRS15_EN.topics[5] = {
  id: "t6", n: 6,
  title: "Step 5: recognising revenue",
  hook: "Control, performance over time, and recognition at a point in time",
  episode: null,
  paras: ["IFRS 15.31", "IFRS 15.35", "IFRS 15.38", "IFRS 15.39", "IFRS 15.41", "IFRS 15.44", "IFRS 15.45"],
  explain: [
    "Revenue is recognised when, or as, control of the good or service transfers to the customer. Not when the contract is signed, not when the invoice is issued, and not when the cash is collected. Control is the ability to direct the use of the asset and obtain the benefits from it.",
    "Performance is over time if one of three things holds: the customer receives and consumes the benefit as you perform; your performance creates or enhances an asset the customer controls while it is being created; or your performance does not create an asset with an alternative use to you and you have an enforceable right to payment for the work completed to date.",
    "If none of those three holds, recognition is at a point in time. The indicators of transferred control are: a present right to payment, legal title, physical possession, the risks and rewards of ownership, and customer acceptance. Those indicators are read together, not one on its own.",
    "Where performance is over time, you have to measure progress in a way that reflects the transfer of control: output methods such as units delivered or work completed, or input methods such as costs incurred or labour hours. The nature of the service decides the right method.",
    "And if you cannot measure the outcome reasonably in the early stages of the contract, you recognise revenue only to the extent that the costs incurred are recoverable, until you can measure the outcome reasonably."
  ],
  explainHeads: ["Transfer of control", "Performance over time", "Recognition at a point in time", "Measuring progress", "When you cannot measure"],
  calc: {
    title: "Revenue using costs incurred",
    rows: [["Costs incurred to date", "400,000"], ["Total estimated costs", "1,000,000"], ["Contract price", "2,500,000"]],
    total: ["Revenue recognised at 40%", "1,000,000"]
  },
  entries: [
    { title: "Recognising revenue over time", rows: [{ side: "Dr", acct: "Contract asset", amt: "1,000,000" }, { side: "Cr", acct: "Contract revenue", amt: "1,000,000" }] },
    { title: "When the invoice is issued", rows: [{ side: "Dr", acct: "Receivables", amt: "800,000" }, { side: "Cr", acct: "Contract asset", amt: "800,000" }] },
    { title: "Cost of sales attached to the revenue recognised", rows: [{ side: "Dr", acct: "Cost of sales", amt: "400,000" }, { side: "Cr", acct: "Contract cost", amt: "400,000" }] }
  ],
  reality: {
    problems: [
      { t: "Recognising by the percentage invoiced", b: "A contracting company records revenue by the proportion of invoices issued to the customer. Where the work done exceeds what has been invoiced, the difference is a contract asset, not extra revenue, and revenue has to follow the measure of progress." },
      { t: "Delivery without transfer of control", b: "Goods are stored at the customer's site but the company still controls them (a sale with a right of repurchase). Physical possession alone is not evidence that control has transferred." },
      { t: "A monthly service recognised all at once", b: "A technical support service provided across the year is recognised entirely in the first month because the invoice is annual. It should be recognised over the period the service is provided." }
    ],
    judgements: [
      { t: "Choosing the measure of progress", b: "Costs incurred suit where cost is proportional to the work done. If there are materials stored on site that have not been consumed, the cost method overstates progress, and units of work are the better measure." },
      { t: "Alternative use", b: "If the asset you are producing has an alternative use to you (you could sell it to someone else) and you have no enforceable right to payment for the work done, then performance is not over time." }
    ],
    mismatches: [
      { t: "Odoo recognises on delivery", b: "A Service product with the Delivered policy recognises once, on delivery. For services provided over a period, use percentage of completion or time based spreading so that all the revenue is not recorded on one day." }
    ],
    odoo: "Projects in Odoo support percentage of completion from costs or from hours. Linking invoice lines to project stages stops revenue being recorded before the work is done."
  },
  quiz: {
    theory: [
      { q: "When is revenue recognised?", opts: ["When the contract is signed", "When the invoice is issued", "When, or as, control of the good or service transfers to the customer", "When the cash is collected"], a: 2, why: "The revenue standard rests on the transfer of control, and an asset transfers when the customer obtains control of it.", ref: "IFRS 15.31" },
      { q: "Which of these makes performance over time?", opts: ["The customer consumes the benefit as performance occurs", "The invoice is issued monthly", "The contract is annual", "The customer paid a deposit"], a: 0, why: "Performance is over time where the customer receives and consumes the benefit while performance occurs, or performance creates an asset the customer controls, or the asset has no alternative use and there is an enforceable right to payment.", ref: "IFRS 15.35" },
      { q: "The indicators of transferred control at a point in time do not include:", opts: ["A present right to payment", "Legal title", "Physical possession and customer acceptance", "A sales order signed inside the system"], a: 3, why: "The indicators are the right to payment, legal title, possession, the risks and rewards of ownership, and acceptance. An internal order signature is not an indicator that control passed to the customer.", ref: "IFRS 15.38" }
    ]
  ,
    practical: {
      "q": "A contract of 1,800,000, costs incurred of 300,000, and total estimated costs of 1,200,000. Recognise the revenue on the costs incurred basis and record the cost.",
      "steps": [
        "Percentage of completion = 300,000 / 1,200,000 = 25%.",
        "Revenue recognised = 1,800,000 × 25% = 450,000.",
        "Cost of sales matched to the revenue = 300,000.",
        "Gross profit = 450,000 - 300,000 = 150,000."
      ],
      "entries": [
        {
          "title": "Revenue recognised over time",
          "rows": [
            {
              "side": "Dr",
              "acct": "Contract asset",
              "amt": "450,000"
            },
            {
              "side": "Cr",
              "acct": "Revenue",
              "amt": "450,000"
            }
          ]
        },
        {
          "title": "Cost of sales",
          "rows": [
            {
              "side": "Dr",
              "acct": "Cost of sales",
              "amt": "300,000"
            },
            {
              "side": "Cr",
              "acct": "Contract cost",
              "amt": "300,000"
            }
          ]
        }
      ],
      "note": "That percentage is costs incurred over the total estimate, and it is updated each period with any change in estimate, with revenue moving with it."
    }
  }
};

window.IFRS15_EN.topics[4] = {
  id: "t5", n: 5,
  title: "Step 4: allocating the transaction price",
  hook: "Stand-alone selling price, and how a discount is allocated",
  episode: null,
  paras: ["IFRS 15.73", "IFRS 15.76", "IFRS 15.78", "IFRS 15.81"],
  explain: [
    "The objective of allocation is to spread the transaction price over each performance obligation in an amount that reflects the consideration you expect to be entitled to in exchange for transferring that obligation to the customer. Allocation is not a marketing decision, it is measurement.",
    "The basic allocation is on the relative stand-alone selling price of each obligation, determined at the start of the contract. Each obligation takes a share of the contract price in the same proportion as its stand-alone selling price bears to the total of the stand-alone selling prices.",
    "If the stand-alone selling price is not observable, it is estimated at an amount that achieves the allocation objective, using all reasonably available information including market conditions, company specific factors and information about the customer, maximising the use of observable inputs and applying the same estimation method in similar circumstances.",
    "A discount appears where the sum of the stand-alone selling prices exceeds the consideration in the contract. The default is to allocate the discount proportionally across all performance obligations, unless there is observable evidence that the entire discount relates to specific obligations rather than all of them, in which case it is allocated to those obligations alone."
  ],
  explainHeads: ["The objective of allocation", "Stand-alone selling price", "Estimating the stand-alone price", "Allocating a discount"],
  calc: {
    title: "Allocating a contract price of 900 across two obligations",
    rows: [["Stand-alone selling price of product A", "600"], ["Stand-alone selling price of service B", "400"], ["Total stand-alone selling prices", "1,000"], ["Share of A = 600 ÷ 1,000 × 900", "540"], ["Share of B = 400 ÷ 1,000 × 900", "360"]],
    total: ["Total allocated", "900"]
  },
  entries: [],
  reality: {
    problems: [
      { t: "Allocating equally", b: "A contract with equipment, installation and warranty for a single price, allocated equally across the three. The allocation should follow the relative stand-alone selling prices, and the warranty may be a separate performance obligation." },
      { t: "An invented stand-alone price", b: "Using an old price list as the stand-alone selling price with no recent observation. If the price is not observable, the estimate has to be documented with the method you used." },
      { t: "A discount on one obligation spread across all", b: "The customer got a discount on the equipment only (a special offer), and the discount was spread over the installation as well. That is wrong where there is observable evidence the whole discount relates to the equipment." }
    ],
    judgements: [
      { t: "Method for estimating the stand-alone price", b: "The Standard is flexible on the method (adjusted market price, cost plus margin, or the residual approach); what matters is that it achieves the allocation objective and is applied consistently." },
      { t: "The residual approach", b: "Where one obligation has no observable price at all, you can deduct the observable stand-alone prices of the other obligations from the transaction price, and the remainder is the price of that obligation." }
    ],
    mismatches: [
      { t: "Odoo allocates by line", b: "Sales order lines determine invoicing, not accounting allocation. Where one performance obligation is delivered in stages, or one obligation covers several lines, the allocation has to follow the performance obligations." }
    ],
    odoo: "If you use projects in Odoo, you can link performance obligations to project stages and let revenue recognition follow progress rather than invoicing."
  },
  quiz: {
    theory: [
      { q: "The basic allocation of the transaction price is on the basis of:", opts: ["Relative cost", "The relative stand-alone selling price of each performance obligation", "Equal allocation", "The price list at the invoice date"], a: 1, why: "Allocation is on the relative stand-alone selling price, determined at the start of the contract.", ref: "IFRS 15.76" },
      { q: "If the stand-alone selling price is not observable, the company:", opts: ["Allocates equally", "Estimates a price that achieves the allocation objective using the available information and maximising observable inputs", "Uses cost only", "Defers recognition"], a: 1, why: "The estimate must achieve the allocation objective, using all reasonably available information, maximising observable inputs, and applying the method consistently.", ref: "IFRS 15.78" },
      { q: "How is a discount in the contract allocated?", opts: ["Proportionally across all performance obligations, unless there is observable evidence that it relates to specific obligations", "To the most expensive obligation", "It is not allocated at all", "To the last performance obligation"], a: 0, why: "The default is a proportional allocation of the discount across all performance obligations, unless there is observable evidence that the entire discount relates to one or more but not all of the obligations.", ref: "IFRS 15.81" }
    ]
  ,
    practical: {
      "q": "A contract of 1,200,000 covers three items whose stand-alone selling prices are 500,000, 700,000 and 300,000. Allocate the contract price, and record revenue for the first two items once they are delivered.",
      "steps": [
        "Total stand-alone selling prices = 500,000 + 700,000 + 300,000 = 1,500,000.",
        "First item's share = 500,000 / 1,500,000 × 1,200,000 = 400,000.",
        "Second item's share = 700,000 / 1,500,000 × 1,200,000 = 560,000.",
        "Third item's share = 300,000 / 1,500,000 × 1,200,000 = 240,000.",
        "Total allocated = 400,000 + 560,000 + 240,000 = 1,200,000."
      ],
      "entries": [
        {
          "title": "Revenue for the first and second items",
          "rows": [
            {
              "side": "Dr",
              "acct": "Contract asset",
              "amt": "960,000"
            },
            {
              "side": "Cr",
              "acct": "Revenue",
              "amt": "960,000"
            }
          ]
        }
      ],
      "note": "The 300,000 discount was spread in proportion to selling prices, not equally, because each item takes its share of the market price."
    }
  }
};
