/* IFRS 15 — Full exam, English mirror of data-ifrs15-exam.js */
window.IFRS15_EN = window.IFRS15_EN || { topics: [], exam: null };
window.IFRS15_EN.exam = {
  title: "IFRS 15 exam",
  info: "20 theory questions + 8 practical questions · Suggested time 90 minutes",
  brief: "Part one is 20 multiple choice questions, and part two is 8 practical questions. Each question has exactly one correct answer. Write your answers against the question numbers, and in the practical questions show the calculation step by step and the full entry (debit and credit).",
  theory: [
    { n: 1, q: "Which of these contracts is outside the scope of IFRS 15?", opts: ["A contract to sell goods to customers", "A lease contract that falls under IFRS 16", "An annual maintenance contract", "A contract to deliver a project"], a: 1, ref: "IFRS 15.5", why: "The Standard excludes leases (IFRS 16), insurance (IFRS 17), financial instruments and the investment standards, and non-monetary exchanges between companies in the same line of business." },
    { n: 2, q: "A customer under the Standard is:", opts: ["Any party that deals with the company", "A party that has contracted to obtain goods or services that are the output of ordinary activities, for consideration", "Any party that pays money", "A partner in a joint venture"], a: 1, ref: "IFRS 15.6", why: "A customer obtains the output of ordinary activities. A party that shares the risks and benefits is not a customer." },
    { n: 3, q: "An oral contract created enforceable rights and obligations:", opts: ["Is not a contract until signed", "Is a contract and the Standard applies to it", "Is always deferred revenue", "Is recorded only if there is a deposit"], a: 1, ref: "IFRS 15.10", why: "Contracts may be written, oral or implied by customary business practices, and what matters is legal enforceability." },
    { n: 4, q: "The condition of commercial substance means:", opts: ["The contract is written", "The timing, amount or uncertainty of future cash flows will change because of the contract", "The customer paid a deposit", "There is a warranty"], a: 1, ref: "IFRS 15.9", why: "Commercial substance means the risk, timing or amount of the entity's future cash flows is expected to change as a result of the contract." },
    { n: 5, q: "Consideration received from a customer before the conditions of the contract are met is recorded as:", opts: ["Revenue", "A liability measured at the amount received", "A contract asset", "A receivable"], a: 1, ref: "IFRS 15.16", why: "Before the conditions are met or the contract ends, the consideration is recorded as a liability, measured at the amount received." },
    { n: 6, q: "Two contracts with the same customer at the same time, where the price of one depends on the other:", opts: ["Each contract stands alone", "They are combined and accounted for as one contract", "Recognition is deferred", "They are accounted for as inventory"], a: 1, ref: "IFRS 15.17", why: "Contracts are combined where they are negotiated as a package with a single commercial objective, where the price of one depends on the other, or where the goods and services form a single performance obligation." },
    { n: 7, q: "A modification added distinct goods at a price below their stand-alone selling price:", opts: ["A separate contract", "Treated as terminating the old contract and starting a new one, or as part of the same contract, depending on whether the remainder is distinct", "No accounting adjustment", "Deferred revenue"], a: 1, ref: "IFRS 15.20", why: "A separate contract needs a price that reflects stand-alone selling price. Below that price there is no separate contract, and the treatment is a termination and new start, or a cumulative adjustment." },
    { n: 8, q: "A performance obligation is identified:", opts: ["When the invoice is issued", "At the start of the contract, for each promise to transfer a distinct good or service or a similar series", "At the end of the year", "By the number of sales order lines"], a: 1, ref: "IFRS 15.22", why: "At the start of the contract you identify each promise to transfer a distinct good or service, or a series of similar ones with the same pattern of transfer, as a performance obligation." },
    { n: 9, q: "Administrative set-up work before the service starts:", opts: ["Is a performance obligation with revenue", "Is not a performance obligation because it does not transfer a service to the customer", "Is deferred revenue", "Is a fixed asset"], a: 1, ref: "IFRS 15.25", why: "Activities that do not transfer a good or service to the customer are not performance obligations." },
    { n: 10, q: "A good is distinct when:", opts: ["It has a price on the list", "The customer can benefit from it on its own or with available resources, and the promise is separately identifiable in the context of the contract", "It is delivered on a fixed date", "The company produces it"], a: 1, ref: "IFRS 15.27", why: "Both conditions together: capable of being distinct, and distinct within the context of the contract." },
    { n: 11, q: "Revenue is recognised:", opts: ["On signature", "When, or as, control of the good or service transfers to the customer", "On the invoice", "On collection"], a: 1, ref: "IFRS 15.31", why: "An asset transfers when the customer obtains control of it, and recognition follows the transfer of control." },
    { n: 12, q: "Which of these makes performance over time?", opts: ["The customer consumes the benefit as performance occurs", "The invoice is monthly", "The contract is annual", "A deposit was paid"], a: 0, ref: "IFRS 15.35", why: "Performance over time: the customer consumes the benefit as you perform, or performance creates an asset the customer controls, or the asset has no alternative use with an enforceable right to payment." },
    { n: 13, q: "An indicator of transferred control at a point in time:", opts: ["A sales order signed internally", "Legal title, physical possession and customer acceptance", "Issuing a purchase order", "Collecting the deposit"], a: 1, ref: "IFRS 15.38", why: "The indicators are the right to payment, legal title, possession, the risks and rewards of ownership, and acceptance." },
    { n: 14, q: "The transaction price excludes:", opts: ["Discounts", "Amounts collected on behalf of a third party such as certain sales taxes", "Bonuses", "Late penalties"], a: 1, ref: "IFRS 15.47", why: "The transaction price is the consideration expected to be entitled to, excluding amounts collected on behalf of a third party." },
    { n: 15, q: "The best way to estimate variable consideration in a large portfolio of similar contracts:", opts: ["Most likely amount", "Expected value", "Cost", "Zero"], a: 1, ref: "IFRS 15.53", why: "The expected value, the sum of probability weighted amounts, suits a large portfolio of similar contracts." },
    { n: 16, q: "Variable consideration enters the transaction price:", opts: ["At its full amount", "Only to the extent it is highly probable there will be no significant reversal of cumulative revenue", "At a fixed percentage", "After collection"], a: 1, ref: "IFRS 15.56", why: "The constraint on variable consideration prevents recognising amounts exposed to a significant reversal." },
    { n: 17, q: "A significant financing element arises when:", opts: ["The contract is longer than a year", "The timing of payments provides a significant benefit of financing to the customer or the company", "The customer always pays a deposit", "There is a discount"], a: 1, ref: "IFRS 15.60", why: "The Standard ties the financing element to the significance of the benefit of financing, not to the contract term alone." },
    { n: 18, q: "Consideration paid to the customer (a cash incentive) is treated how?", opts: ["As a marketing expense", "As a reduction of the transaction price and revenue, unless it is in exchange for a distinct good or service", "As an asset", "As deferred revenue"], a: 1, ref: "IFRS 15.70", why: "Consideration paid to the customer is deducted from the transaction price, unless it is in exchange for a distinct good or service received from the customer." },
    { n: 19, q: "A discount in the contract is allocated:", opts: ["To the most expensive item", "Proportionally across all performance obligations, unless there is observable evidence that it relates to specific obligations", "It is not allocated", "To the last obligation"], a: 1, ref: "IFRS 15.81", why: "The default is a proportional allocation of the discount, with an exception where there is observable evidence it relates to identified obligations." },
    { n: 20, q: "A contract asset is assessed for impairment:", opts: ["There is no assessment", "Under IFRS 9", "Under IAS 36", "Under IAS 2"], a: 1, ref: "IFRS 15.107", why: "A contract asset is assessed for impairment under IFRS 9, and presented and disclosed on the same basis as a financial asset." }
  ],
  practical: [
    {
      n: 21, title: "Allocating the transaction price across performance obligations", ref: "IFRS 15.76",
      q: "A company sold a contract for a total of 900,000 with three obligations: equipment, installation and two years of technical support. Stand-alone selling prices are 600,000 for the equipment, 200,000 for the installation and 200,000 for the support. Required: allocate the transaction price across the obligations, and write the entry for receiving the amount and the entry for delivering the equipment.",
      steps: ["Total stand-alone selling prices = 600,000 + 200,000 + 200,000 = 1,000,000", "Share of the equipment = 600,000 ÷ 1,000,000 × 900,000 = 540,000", "Share of the installation = 200,000 ÷ 1,000,000 × 900,000 = 180,000", "Share of the support = 200,000 ÷ 1,000,000 × 900,000 = 180,000", "Total allocated = 900,000, and the total discount of 100,000 was allocated proportionally across the three obligations"],
      entries: [
        { title: "Receiving the amount on signature", rows: [{ side: "Dr", acct: "Cash", amt: "900,000" }, { side: "Cr", acct: "Contract liability", amt: "900,000" }] },
        { title: "Delivering the equipment", rows: [{ side: "Dr", acct: "Contract liability", amt: "540,000" }, { side: "Cr", acct: "Contract revenue", amt: "540,000" }] }
      ]
    },
    {
      n: 22, title: "The significant financing element", ref: "IFRS 15.60",
      q: "A company sold equipment for 1,210,000 payable in two years, where the cash selling price is 1,000,000. Required: identify the transaction price, the interest spread over the two years at 10%, and write the entries.",
      steps: ["Transaction price = the cash selling price = 1,000,000, and the 210,000 difference is financing interest", "Year one: 1,000,000 × 10% = 100,000, bringing the balance to 1,100,000", "Year two: 1,100,000 × 10% = 110,000, bringing the balance to 1,210,000", "Revenue is 1,000,000 only, and 210,000 is finance income over the two years"],
      entries: [
        { title: "On the sale", rows: [{ side: "Dr", acct: "Receivables", amt: "1,000,000" }, { side: "Cr", acct: "Contract revenue", amt: "1,000,000" }] },
        { title: "Interest for year one", rows: [{ side: "Dr", acct: "Receivables", amt: "100,000" }, { side: "Cr", acct: "Finance income", amt: "100,000" }] }
      ]
    },
    {
      n: 23, title: "Recognition over time and the contract asset", ref: "IFRS 15.39 / 15.41",
      q: "A construction contract at a price of 2,500,000, estimated costs of 1,000,000, costs incurred to the reporting date of 400,000, and 800,000 invoiced to the customer. Required: work out the progress, the revenue recognised and the contract asset balance, and write the entries.",
      steps: ["Progress = 400,000 ÷ 1,000,000 = 40%", "Revenue recognised = 40% × 2,500,000 = 1,000,000", "Invoiced 800,000, so the contract asset = 1,000,000 − 800,000 = 200,000", "If the invoiced amount had been higher than the revenue, the difference would be a contract liability"],
      entries: [
        { title: "Recognising revenue", rows: [{ side: "Dr", acct: "Contract asset", amt: "1,000,000" }, { side: "Cr", acct: "Contract revenue", amt: "1,000,000" }] },
        { title: "The invoice", rows: [{ side: "Dr", acct: "Receivables", amt: "800,000" }, { side: "Cr", acct: "Contract asset", amt: "800,000" }] },
        { title: "Cost of sales", rows: [{ side: "Dr", acct: "Cost of sales", amt: "400,000" }, { side: "Cr", acct: "Contract cost", amt: "400,000" }] }
      ]
    },
    {
      n: 24, title: "Variable consideration and its constraint", ref: "IFRS 15.53 / 15.56",
      q: "A contract with a fixed price of 2,000,000 and a performance bonus of 300,000 if a certain service level is met. The company assesses the probability of meeting it at 70%, and has past experience with the same kind of contract. Required: work out the transaction price, and say what changes if the estimate were highly uncertain.",
      steps: ["Expected value of the bonus = 300,000 × 70% = 210,000", "Constraint: the company's past experience supports that no significant reversal will occur, so 210,000 is included", "Transaction price = 2,000,000 + 210,000 = 2,210,000", "If the estimate were highly uncertain, the bonus would not be included (or only a small part of it) until the uncertainty is resolved"],
      entries: []
    },
    {
      n: 25, title: "Commission on obtaining a contract", ref: "IFRS 15.91 / 15.92 / 15.99",
      q: "A company paid a sales commission of 360,000 on a contract with a three year term, expected to be recovered from the contract margin. Required: the accounting treatment and the monthly entry, and say what happens if the contract term were 10 months.",
      steps: ["The commission is an incremental cost of obtaining the contract, so it is recorded as an asset because it is expected to be recovered", "Amortisation period 36 months, so 360,000 ÷ 36 = 10,000 a month", "Monthly entry: an expense of 10,000 against a reduction of the asset", "If the term were 10 months or less, you may use the practical expedient and expense it immediately, provided it is applied consistently"],
      entries: [
        { title: "Recording the commission", rows: [{ side: "Dr", acct: "Contract cost asset", amt: "360,000" }, { side: "Cr", acct: "Cash", amt: "360,000" }] },
        { title: "Monthly amortisation", rows: [{ side: "Dr", acct: "Cost of sales", amt: "10,000" }, { side: "Cr", acct: "Contract cost asset", amt: "10,000" }] }
      ]
    },
    {
      n: 26, title: "The deposit and the contract liability", ref: "IFRS 15.106",
      q: "A one year technical support contract for 1,200,000 was paid in full in advance on 1 January. Required: the entry on collection, the monthly entry, and the liability balance at 31 December.",
      steps: ["The amount received before performance is a contract liability of 1,200,000", "Monthly revenue = 1,200,000 ÷ 12 = 100,000", "After 12 months the liability is nil", "If the contract were cancelled before performance and the payment were non-refundable, the liability would turn into revenue"],
      entries: [
        { title: "Collection on 1 January", rows: [{ side: "Dr", acct: "Cash", amt: "1,200,000" }, { side: "Cr", acct: "Contract liability", amt: "1,200,000" }] },
        { title: "Each month", rows: [{ side: "Dr", acct: "Contract liability", amt: "100,000" }, { side: "Cr", acct: "Contract revenue", amt: "100,000" }] }
      ]
    },
    {
      n: 27, title: "Costs of fulfilling a contract", ref: "IFRS 15.95",
      q: "For an identified service contract the company spent: design specific to the contract 50,000, site preparation tied to the contract 60,000, general team training 20,000, and administrative salaries 30,000. Required: what is capitalised and what is an expense, and the entries.",
      steps: ["The contract specific design and site preparation: tied to an identified contract, generate resources for future use, and are expected to be recovered, so an asset of 110,000", "General training and administrative salaries: not tied to an identified contract, so an expense of 50,000", "The asset is amortised on a basis consistent with the transfer of the service to the customer"],
      entries: [
        { title: "Capitalising fulfilment costs", rows: [{ side: "Dr", acct: "Contract cost asset", amt: "110,000" }, { side: "Cr", acct: "Cash / payables", amt: "110,000" }] },
        { title: "The excluded costs", rows: [{ side: "Dr", acct: "Period expenses", amt: "50,000" }, { side: "Cr", acct: "Cash / payables", amt: "50,000" }] }
      ]
    },
    {
      n: 28, title: "Contract modification", ref: "IFRS 15.20 / 15.21",
      q: "An original contract for 10,000 units at 100 each (1,000,000 in total). 6,000 units were delivered, and the customer then ordered an extra 2,000 units at 100 each, which is the stand-alone selling price. Required: the treatment and the future revenue. And what changes if the price were 80?",
      steps: ["The modification adds a distinct quantity at a price that reflects stand-alone selling price, so it is a separate contract", "The remaining 4,000 units of the original contract stay at 100 each = 400,000", "The 2,000 new units are treated as a separate contract = 200,000", "Future revenue = 400,000 + 200,000 = 600,000", "If the price were 80, below stand-alone, there is no separate contract: it is treated as terminating the old contract and starting a new one if the remainder is distinct, or as a cumulative adjustment if it is not"],
      entries: []
    }
  ]
};
