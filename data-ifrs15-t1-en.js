/* IFRS 15 — English mirror of data-ifrs15-t1.js */
window.IFRS15_EN = window.IFRS15_EN || { topics: [], exam: null };

window.IFRS15_EN.topics[0] = {
 "id": "t1",
 "n": 1,
 "title": "Objective",
 "hook": "The standard answers one question: when is revenue recognised, and for how much?",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "Revenue is recognised when the customer obtains control, not when cash is collected.",
   "It is measured at the amount you expect to be entitled to for what you transferred.",
   "The five steps are how the standard gets to that number."
  ]
 },
 "paras": [
  "IFRS 15.1",
  "IFRS 15.2"
 ],
 "explain": [
  "Before this standard, each sector recognised revenue its own way: retail at the point of sale, contracting by percentage of completion, property on handover. Two companies doing the same work reported different numbers. This standard sets one rule for all of them.",
  "The rule: revenue is recognised when control of the goods or service transfers to the customer, not when cash arrives and not when the invoice is issued. Control is not legal title; it is the customer being able to use the item, take its benefits and stop others from getting it.",
  "And for how much? At the amount you expect to be entitled to for what you transferred, after any expected discount, return or penalty. Then the standard walks five steps to reach that number in any contract, whatever the business."
 ],
 "explainHeads": [
  "Before the standard: a method per sector",
  "The rule: control, not cash",
  "And for how much? What you are entitled to"
 ],
 "reality": {
  "problems": [
   {
    "t": "Revenue booked off the invoice",
    "b": "An invoice is a tax document, not an accounting event. Booking revenue before control transfers leaves you with revenue not yet earned and receivables that will not be collected."
   },
   {
    "t": "Each sector interprets its own way",
    "b": "Retail recognises at the till, contracting by percentage of completion, property on handover. The standard wants the same test in all three: has control transferred?"
   }
  ],
  "judgements": [
   {
    "t": "Collecting before delivery",
    "b": "A deposit or advance is not revenue. It is a contract liability until control transfers."
   }
  ],
  "mismatches": [
   {
    "t": "Treating control as legal title",
    "b": "Not always the same. You can transfer an item and keep a repurchase right (a sale and repurchase), and then it is financing, not revenue."
   }
  ],
  "odoo": "In Odoo, revenue posts on delivery confirmation, not on sales order confirmation. Review the recognition policy at company level before closing the month."
 },
 "quiz": {
  "theory": [
   {
    "q": "When is revenue recognised under the standard?",
    "opts": [
     "When cash is collected",
     "When the invoice is issued",
     "When control of the goods or service transfers to the customer",
     "When the contract is signed"
    ],
    "a": 2,
    "ref": "IFRS 15.31",
    "why": "Recognition is tied to the transfer of control, not to collection or invoicing."
   },
   {
    "q": "Revenue is measured at:",
    "opts": [
     "List price",
     "The amount the entity expects to be entitled to for what it transferred",
     "Cost plus a fixed margin",
     "Cash collected"
    ],
    "a": 1,
    "ref": "IFRS 15.47",
    "why": "The transaction price is the amount expected to be entitled to, after expected discounts, returns and penalties."
   }
  ]
 }
};

window.IFRS15_EN.topics[1] = {
 "id": "t2",
 "n": 2,
 "title": "Scope",
 "hook": "Who counts as a customer, when an agreement becomes a contract, and what sits outside the Standard",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "The standard covers every contract with a customer, except its five exclusions.",
   "A contract must be enforceable and create rights and obligations for both parties.",
   "Something that is not a contract, such as a gift or a forced sale, is outside the standard."
  ]
 },
 "episode": {
  "n": 1,
  "name": "The five step model",
  "video": "1m6tJz3Cr6s_qcx7_MTPY0GB43RaFoDPb"
 },
 "paras": [
  "IFRS 15.5",
  "IFRS 15.6",
  "IFRS 15.10",
  "IFRS 15.11"
 ],
 "explain": [
  "This Standard governs revenue that comes from a contract with a customer. Contracts that fall under another standard are not here: leases under IFRS 16, insurance under IFRS 17, and financial instruments and contract assets and liabilities under IFRS 9 and the investment standards. Even a non-monetary exchange between two companies in the same line of business, such as two oil companies swapping product to serve customers in different places, is outside the Standard.",
  "A customer is not just any party you deal with. A customer is the party that has contracted with you to obtain goods or services that are the output of your ordinary activities, in exchange for consideration. A party that shares the risks and benefits of an activity or process with you, such as a partner developing an asset alongside you, is not a customer even if it receives cash or a share.",
  "A contract does not have to be a signed piece of paper. It can be oral, or implied by your usual way of dealing with this kind of customer. What matters is that it creates legally enforceable rights and obligations, and your own practice is what determines when an agreement becomes a binding contract.",
  "In open or automatically renewing contracts, the Standard applies to the period in which rights and obligations are currently enforceable, not to the whole term written on paper. In a one year contract that renews automatically with neither party obliged to continue, only the binding period counts.",
  "Before the steps, six terms repeat: the contract (an agreement between two parties that creates enforceable rights and obligations), the customer (the party paying for the goods or service), a performance obligation (a promise to transfer a good or service), the transaction price (the amount you expect to be entitled to), the stand-alone selling price (what the item would sell for on its own), and distinct (an item the customer can benefit from on its own). Whenever one of them appears later, this is exactly what it means."
 ],
 "explainHeads": [
  "What sits outside the Standard",
  "Who counts as a customer",
  "A contract need not be on paper",
  "The contract term",
  "The terms you will meet"
 ],
 "reality": {
  "problems": [
   {
    "t": "A framework agreement with no obligation",
    "b": "An open supply agreement that fixes prices only, with no quantities and no commitment to buy. That is not a contract under the Standard: there are no enforceable rights and obligations, so there is no revenue to record. Revenue is recorded with each purchase order that is actually performed."
   },
   {
    "t": "Customer or partner",
    "b": "A company takes a share of the profit on a development project with a property developer and records it as revenue. If the two parties share risks and benefits, that party is not a customer, and the contract is not under IFRS 15."
   },
   {
    "t": "A swap of products",
    "b": "Trading goods with a company in the same line of business to ease supply to customers in different regions. The Standard excludes that case explicitly, so it is not treated as revenue under IFRS 15."
   }
  ],
  "judgements": [
   {
    "t": "The term of a renewing contract",
    "b": "An annual maintenance contract that renews automatically unless one party gives a month's notice. The period that counts under the Standard is the binding year, and you must not assume renewals for years ahead without evidence of the commitment."
   },
   {
    "t": "The implied contract",
    "b": "A customer orders work by phone and you perform it in the same way you have for years. The usual practice has become the contract, and it has to be documented in the accounting policy so you can demonstrate it to the auditor."
   }
  ],
  "mismatches": [
   {
    "t": "An invoice is not a contract",
    "b": "In Odoo the invoice is generated after delivery. Revenue recognition follows the contract and the transfer of control, not the invoice date. If the order is recorded a month before the invoice, revenue comes before the invoice."
   }
  ],
  "odoo": "Recurring revenue contracts are recorded in Odoo as sale subscriptions or contracts, and each sales order stays an execution document inside the contract. The difference between a framework agreement and a binding contract is what decides whether revenue is recorded or deferred."
 },
 "quiz": {
  "theory": [
   {
    "q": "Which of these contracts is outside the scope of IFRS 15?",
    "opts": [
     "Selling goods to customers on instalments",
     "A lease contract that falls under IFRS 16",
     "An annual maintenance contract with a customer",
     "A contract to deliver a project for a fixed fee"
    ],
    "a": 1,
    "why": "The Standard excludes leases (IFRS 16), insurance (IFRS 17), financial instruments (IFRS 9 and the investment standards), and non-monetary exchanges between companies in the same line of business.",
    "ref": "IFRS 15.5"
   },
   {
    "q": "A party that shares the risks and benefits of developing an asset with the company: is it a customer?",
    "opts": [
     "Yes, any party that contracts and receives money is a customer",
     "No, because it does not obtain the output of ordinary activities",
     "Yes, if the contract is in writing",
     "No, unless it paid a deposit"
    ],
    "a": 1,
    "why": "A customer contracts to obtain goods or services that are the output of ordinary activities. A party sharing risks and benefits is not a customer.",
    "ref": "IFRS 15.6"
   },
   {
    "q": "An oral contract with a customer created enforceable rights and obligations. How is it treated?",
    "opts": [
     "No revenue until it is written and signed",
     "It is treated as a contract and the Standard applies to it",
     "It is always recorded as deferred revenue",
     "It is recorded only if there is a deposit"
    ],
    "a": 1,
    "why": "Contracts may be written, oral, or implied by customary business practices, and what matters is legal enforceability.",
    "ref": "IFRS 15.10"
   }
  ],
  "practical": {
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
