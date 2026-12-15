/* IFRS 15 — Topics 1 to 3, English mirror of data-ifrs15-t1.js */
window.IFRS15_EN = window.IFRS15_EN || { topics: [], exam: null };

window.IFRS15_EN.topics[0] = {
  id: "t1", n: 1,
  title: "Scope and definitions",
  hook: "Who counts as a customer, when an agreement becomes a contract, and what sits outside the Standard",
  episode: { n: 1, name: "The five step model", video: "1m6tJz3Cr6s_qcx7_MTPY0GB43RaFoDPb" },
  paras: ["IFRS 15.5", "IFRS 15.6", "IFRS 15.10", "IFRS 15.11"],
  explain: [
    "This Standard governs revenue that comes from a contract with a customer. Contracts that fall under another standard are not here: leases under IFRS 16, insurance under IFRS 17, and financial instruments and contract assets and liabilities under IFRS 9 and the investment standards. Even a non-monetary exchange between two companies in the same line of business, such as two oil companies swapping product to serve customers in different places, is outside the Standard.",
    "A customer is not just any party you deal with. A customer is the party that has contracted with you to obtain goods or services that are the output of your ordinary activities, in exchange for consideration. A party that shares the risks and benefits of an activity or process with you, such as a partner developing an asset alongside you, is not a customer even if it receives cash or a share.",
    "A contract does not have to be a signed piece of paper. It can be oral, or implied by your usual way of dealing with this kind of customer. What matters is that it creates legally enforceable rights and obligations, and your own practice is what determines when an agreement becomes a binding contract.",
    "In open or automatically renewing contracts, the Standard applies to the period in which rights and obligations are currently enforceable, not to the whole term written on paper. In a one year contract that renews automatically with neither party obliged to continue, only the binding period counts."
  ],
  explainHeads: ["What sits outside the Standard", "Who counts as a customer", "A contract need not be on paper", "The contract term"],
  calc: null,
  entries: [],
  reality: {
    problems: [
      { t: "A framework agreement with no obligation", b: "An open supply agreement that fixes prices only, with no quantities and no commitment to buy. That is not a contract under the Standard: there are no enforceable rights and obligations, so there is no revenue to record. Revenue is recorded with each purchase order that is actually performed." },
      { t: "Customer or partner", b: "A company takes a share of the profit on a development project with a property developer and records it as revenue. If the two parties share risks and benefits, that party is not a customer, and the contract is not under IFRS 15." },
      { t: "A swap of products", b: "Trading goods with a company in the same line of business to ease supply to customers in different regions. The Standard excludes that case explicitly, so it is not treated as revenue under IFRS 15." }
    ],
    judgements: [
      { t: "The term of a renewing contract", b: "An annual maintenance contract that renews automatically unless one party gives a month's notice. The period that counts under the Standard is the binding year, and you must not assume renewals for years ahead without evidence of the commitment." },
      { t: "The implied contract", b: "A customer orders work by phone and you perform it in the same way you have for years. The usual practice has become the contract, and it has to be documented in the accounting policy so you can demonstrate it to the auditor." }
    ],
    mismatches: [
      { t: "An invoice is not a contract", b: "In Odoo the invoice is generated after delivery. Revenue recognition follows the contract and the transfer of control, not the invoice date. If the order is recorded a month before the invoice, revenue comes before the invoice." }
    ],
    odoo: "Recurring revenue contracts are recorded in Odoo as sale subscriptions or contracts, and each sales order stays an execution document inside the contract. The difference between a framework agreement and a binding contract is what decides whether revenue is recorded or deferred."
  },
  quiz: {
    theory: [
      { q: "Which of these contracts is outside the scope of IFRS 15?", opts: ["Selling goods to customers on instalments", "A lease contract that falls under IFRS 16", "An annual maintenance contract with a customer", "A contract to deliver a project for a fixed fee"], a: 1, why: "The Standard excludes leases (IFRS 16), insurance (IFRS 17), financial instruments (IFRS 9 and the investment standards), and non-monetary exchanges between companies in the same line of business.", ref: "IFRS 15.5" },
      { q: "A party that shares the risks and benefits of developing an asset with the company: is it a customer?", opts: ["Yes, any party that contracts and receives money is a customer", "No, because it does not obtain the output of ordinary activities", "Yes, if the contract is in writing", "No, unless it paid a deposit"], a: 1, why: "A customer contracts to obtain goods or services that are the output of ordinary activities. A party sharing risks and benefits is not a customer.", ref: "IFRS 15.6" },
      { q: "An oral contract with a customer created enforceable rights and obligations. How is it treated?", opts: ["No revenue until it is written and signed", "It is treated as a contract and the Standard applies to it", "It is always recorded as deferred revenue", "It is recorded only if there is a deposit"], a: 1, why: "Contracts may be written, oral, or implied by customary business practices, and what matters is legal enforceability.", ref: "IFRS 15.10" }
    ]
  ,
    practical: {
      "q": "A company leases equipment to a third party for an annual rent of 240,000, provides maintenance services to the same customer for 360,000 a year, and takes 100,000 as its share of the profit of a joint arrangement with a property developer. What is recorded as revenue under IFRS 15, and what falls outside it?",
      "steps": [
        "The equipment rent of 240,000 is not revenue under IFRS 15: leases fall under IFRS 16, and the amount is recorded as lease income.",
        "The maintenance services of 360,000 are the revenue this Standard governs.",
        "The profit share of 100,000 is not revenue: that party is not a customer, because it shares the risks and benefits.",
        "Total collected from the customer = 240,000 + 360,000 = 600,000, of which 360,000 is revenue under this Standard."
      ],
      "entries": [
        {
          "title": "Recording the amount due from the customer",
          "rows": [
            {
              "side": "Dr",
              "acct": "Receivable",
              "amt": "600,000"
            },
            {
              "side": "Cr",
              "acct": "Service revenue",
              "amt": "360,000"
            },
            {
              "side": "Cr",
              "acct": "Lease income",
              "amt": "240,000"
            }
          ]
        }
      ],
      "note": "The profit share of 100,000 goes to the investment in the joint arrangement, not to revenue. The lease has its own standard and the maintenance has its own."
    }
  }
};

window.IFRS15_EN.topics[1] = {
  id: "t2", n: 2,
  title: "Step 1: the contract",
  hook: "Five conditions before any revenue, plus combining and modifying contracts",
  episode: null,
  paras: ["IFRS 15.9", "IFRS 15.13", "IFRS 15.17", "IFRS 15.20", "IFRS 15.21"],
  explain: [
    "Before you think about revenue, the contract has to pass five conditions: the parties have approved the contract and are committed to performing their obligations; you can identify each party's rights in relation to the goods or services; you can identify the payment terms; the contract has commercial substance, meaning the timing, amount or uncertainty of future cash flows will change because of it; and it is probable that the consideration will be collected. One condition missing means there is no contract under the Standard.",
    "The assessment is made once, at the start of the contract, and is not revisited every period unless there is evidence of a significant change in the facts, such as a clear deterioration in the customer's ability to pay. In that case you reassess collectability for the remaining goods or services only.",
    "If the customer pays before the contract meets the five conditions, the amount is not revenue. It is recorded as a liability of the company, measured at the amount received, and it stays a liability until the conditions are met or the contract ends and the payment becomes non-refundable.",
    "Several contracts with the same customer at the same time are combined into one contract if they are negotiated as a package with a single commercial objective, or the price of one contract depends on the other, or the goods and services in them form a single performance obligation.",
    "A contract modification has three treatments. If it adds distinct goods or services at their stand-alone selling price, it is a separate contract. If the remaining goods or services are distinct but the price does not reflect stand-alone selling price, it is treated as terminating the old contract and starting a new one with the remaining consideration. If the remaining goods or services are not distinct, it is treated as part of the same contract with a cumulative adjustment to revenue at the date of modification."
  ],
  explainHeads: ["Five conditions", "Reassessment", "Consideration before the conditions are met", "Combining contracts", "Modifying the contract"],
  calc: null,
  entries: [],
  reality: {
    problems: [
      { t: "Revenue on work with no binding contract", b: "The sales team takes a work order from a large customer and starts performing before signature. If the five conditions are not met, what is collected is recorded as a liability, not revenue." },
      { t: "A deposit recorded as revenue", b: "An advance on a maintenance contract is recorded as revenue in the month it is collected. It should be a contract liability that turns into revenue as the service is performed." },
      { t: "A modification recorded as a new contract when it is not", b: "An increase in quantity of the same product at the same stand-alone price: that is a separate contract. But a discount on the remaining quantity of the same item is not distinct, and is treated with a cumulative adjustment." }
    ],
    judgements: [
      { t: "Collectability", b: "Probable in the Standard means probable, and it is assessed on the customer's ability and intention to pay only. A long history with the same customer supports the assessment, but it does not override current evidence of distress." },
      { t: "Linked contracts", b: "A supply contract and a maintenance contract on the same equipment, where the price of the second depends on the first. They have to be combined and accounted for as one contract." }
    ],
    mismatches: [
      { t: "Odoo produces an order, not a contract", b: "A sales order in Odoo is an execution document. Where the work happens in stages with payments, the real contract is the agreement that sets the obligations, and the order is only a tool for executing it." }
    ],
    odoo: "Contract modifications in Odoo are handled by an amendment on the sales order. If the modification changes scope or price, you have to reflect the right accounting treatment: a separate contract, a termination and a new start, or a cumulative adjustment."
  },
  quiz: {
    theory: [
      { q: "The five conditions for a contract under IFRS 15 do not include:", opts: ["The parties approve and are committed", "Each party's rights are identified", "The payment terms are identified", "The contract is signed on official paper"], a: 3, why: "The conditions are approval and commitment, identified rights, identified payment terms, commercial substance, and probable collection. A paper signature is not one of them.", ref: "IFRS 15.9" },
      { q: "A contract met the five conditions. When do you reassess them?", opts: ["At the end of every financial period", "Only if there is evidence of a significant change in the facts", "Every month", "Never"], a: 1, why: "The assessment is made at the start of the contract and is only revisited where there is evidence of a significant change, such as a deterioration in the customer's ability to pay.", ref: "IFRS 15.13" },
      { q: "A modification added a distinct good at its stand-alone selling price. How is it treated?", opts: ["As a separate contract", "As terminating the old contract and starting a new one", "As a cumulative adjustment to revenue", "No accounting adjustment"], a: 0, why: "Where the modification adds distinct goods or services at a price that reflects stand-alone selling price, it is treated as a separate contract. Otherwise it is a termination and new start, or a cumulative adjustment depending on whether the remainder is distinct.", ref: "IFRS 15.20" }
    ]
  ,
    practical: {
      "q": "A customer agreed a work order of 600,000, but neither party had signed or committed to it, and paid 150,000 in January. The contract was signed in March and the work was delivered in full that same month. In June the customer added distinct goods of 200,000 at their stand-alone selling price. What is recorded in January, and what is recorded in March?",
      "steps": [
        "The 150,000 paid in January is not revenue: before signature neither party was committed, so the conditions in IFRS 15.10 were not met and the amount is recorded as a liability.",
        "After signature in March the contract is 600,000: the 150,000 liability is released, and the remaining 450,000 becomes a receivable.",
        "Revenue recognised = 150,000 + 450,000 = 600,000.",
        "The June modification of 200,000 for distinct goods at stand-alone price is a separate contract, recorded on its own.",
        "Total revenue across the two contracts = 600,000 + 200,000 = 800,000."
      ],
      "entries": [
        {
          "title": "Recording the payment before the contract is signed",
          "rows": [
            {
              "side": "Dr",
              "acct": "Cash",
              "amt": "150,000"
            },
            {
              "side": "Cr",
              "acct": "Contract liability",
              "amt": "150,000"
            }
          ]
        },
        {
          "title": "Recording revenue after performance",
          "rows": [
            {
              "side": "Dr",
              "acct": "Contract liability",
              "amt": "150,000"
            },
            {
              "side": "Dr",
              "acct": "Receivable",
              "amt": "450,000"
            },
            {
              "side": "Cr",
              "acct": "Revenue",
              "amt": "600,000"
            }
          ]
        }
      ],
      "note": "If the customer's ability to pay deteriorates after signature, you reassess probable collection for the remaining goods only, not the whole contract from the start."
    }
  }
};

window.IFRS15_EN.topics[2] = {
  id: "t3", n: 3,
  title: "Step 2: performance obligations",
  hook: "What counts as a performance obligation, and when a good or service is distinct",
  episode: null,
  paras: ["IFRS 15.22", "IFRS 15.25", "IFRS 15.26", "IFRS 15.27", "IFRS 15.28", "IFRS 15.29", "IFRS 15.30"],
  explain: [
    "A performance obligation is every promise to transfer a distinct good or service to the customer, or a series of distinct goods or services that are substantially the same and have the same pattern of transfer. The number of performance obligations decides how many times you recognise revenue and how many obligations you spread the contract price over.",
    "Not every activity you perform is a performance obligation. Set-up activities such as preparing the customer's file or configuring the system before the service starts do not transfer a service to the customer at the time they are performed, so they are not performance obligations and carry no revenue of their own.",
    "Distinct has two meanings that must both hold: the customer can benefit from the good or service either on its own or together with resources available to the customer, and the promise to transfer it is separately identifiable from the other promises in the contract. If either one is missing, it is not distinct.",
    "Separateness is judged in the context of the contract. If you are providing a significant integration service that turns the inputs into a single output, or the goods modify each other or depend on each other significantly, those promises are not separate and are combined into a single performance obligation.",
    "And if a good or service is not distinct, it is combined with others until it forms a distinct bundle, and in some cases the whole contract becomes a single performance obligation."
  ],
  explainHeads: ["What counts as a performance obligation", "Set-up activities", "What distinct means", "When it is not separate", "Combining until it is distinct"],
  calc: null,
  entries: [],
  reality: {
    problems: [
      { t: "One performance obligation for supply, installation and maintenance", b: "If the installation significantly modifies the equipment and the maintenance is tied to it, they can be one obligation. If each is sold on its own and the customer benefits from each on its own, they are three." },
      { t: "Set-up activities recorded as revenue", b: "Preparing and configuring the system before go-live is not a performance obligation. Revenue is spread over the actual performance obligations that transfer a service." },
      { t: "An arbitrary split of the contract", b: "Splitting one contract into 12 monthly services at an equal price when the services differ and are delivered at different times. You have to identify the actual distinct promises first." }
    ],
    judgements: [
      { t: "A series of similar services", b: "A monthly cleaning service with the same specification and the same pattern of transfer is treated as one performance obligation, which simplifies measurement instead of 12 separate obligations." },
      { t: "The degree of customisation", b: "If the equipment is built to the customer's specification so that it has no alternative use to you, that is strong evidence that the promise is not separate from the installation." }
    ],
    mismatches: [
      { t: "Odoo lines are not performance obligations", b: "Odoo sales order lines represent the products to be invoiced, not necessarily accounting performance obligations. A performance obligation may be several lines, or one line delivered in stages." }
    ],
    odoo: "In Odoo, a Service product with the Delivered policy recognises revenue on delivery, while Prepaid/Fixed spreads it over a period. But the right split has to follow the performance obligations you identified, not the product setting alone."
  },
  quiz: {
    theory: [
      { q: "When is a performance obligation identified?", opts: ["At the end of the financial year", "At the start of the contract, when assessing the promises to the customer", "When the invoice is issued", "When the cash is collected"], a: 1, why: "At the start of the contract you assess the promises in the contract and identify each promise to transfer a distinct good or service, or a series of similar ones, as a performance obligation.", ref: "IFRS 15.22" },
      { q: "Set-up activities such as preparing the customer's file before the service starts:", opts: ["Are a separate performance obligation with revenue of their own", "Are not a performance obligation because they do not transfer a service at the time they are performed", "Are always deferred revenue", "Are a deferred expense"], a: 1, why: "Activities that do not transfer a good or service to the customer are not performance obligations, such as administrative set-up work.", ref: "IFRS 15.25" },
      { q: "A good or service is distinct when:", opts: ["The customer can benefit from it on its own or with available resources, and the promise to transfer it is separately identifiable in the context of the contract", "It appears on the price list", "It is delivered on a fixed date", "It is profitable"], a: 0, why: "Both conditions together: capable of being distinct (the customer can benefit from it) and distinct within the context of the contract.", ref: "IFRS 15.27" }
    ]
  ,
    practical: {
      "q": "A contract of 1,000,000 covers 100 units at 5,000 each, installation at 200,000, and two years of maintenance at 300,000, and each of them is distinct. How many performance obligations are there, and how much revenue is recognised once the units and the installation are delivered?",
      "steps": [
        "Value of the units = 100 × 5,000 = 500,000.",
        "Total contract = 500,000 + 200,000 + 300,000 = 1,000,000.",
        "Three performance obligations: the units (a series of similar items delivered on the same pattern = one obligation), the installation, and the maintenance.",
        "Revenue once the units and the installation are delivered = 500,000 + 200,000 = 700,000, and the maintenance of 300,000 over the two years."
      ],
      "entries": [
        {
          "title": "Revenue after the units and the installation are delivered",
          "rows": [
            {
              "side": "Dr",
              "acct": "Contract asset",
              "amt": "700,000"
            },
            {
              "side": "Cr",
              "acct": "Revenue",
              "amt": "700,000"
            }
          ]
        }
      ],
      "note": "If the installation significantly modified the unit, it would merge with it into one obligation and revenue would wait until the installation was finished."
    }
  }
};
