/* IFRS15 — English mirror of data-ifrs15-t3.js */
window.IFRS15_EN = window.IFRS15_EN || { topics: [], exam: null };

window.IFRS15_EN.topics[3] = {
 "id": "t4",
 "n": 4,
 "title": "Contract costs",
 "hook": "Is a sales commission an asset or an expense, and when do fulfilment costs get capitalised",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "Costs to obtain a contract are capitalised when recoverable, and amortised over the contract.",
   "Costs to fulfil a contract are capitalised when they relate to a specific contract and generate resources.",
   "Costs that would have been incurred anyway are expensed."
  ]
 },
 "paras": [
  "IFRS 15.91",
  "IFRS 15.92",
  "IFRS 15.95",
  "IFRS 15.99"
 ],
 "explain": [
  "Incremental costs of obtaining a contract are recognised as an asset if they are expected to be recovered. An incremental cost is one that would not have been incurred had the contract not been obtained, and the clearest example is a sales commission.",
  "A sales commission is an asset amortised over the life of the contract. But the fixed salaries of the sales team and office costs are an expense of the period, because they are incurred whether or not a contract is obtained.",
  "Costs of fulfilling a contract: where they are not within the scope of another standard such as inventory, property plant and equipment, or intangibles, they are recognised as an asset if three conditions hold together: they relate directly to a contract or to an anticipated contract that can be identified, they generate or enhance resources that will be used to satisfy performance obligations in the future, and they are expected to be recovered.",
  "The asset is amortised on a systematic basis consistent with the transfer of the goods or services to which it relates, and it can relate to an anticipated contract, not only an existing one."
 ],
 "explainHeads": [
  "Incremental costs of obtaining a contract",
  "What counts as incremental",
  "Costs of fulfilling a contract",
  "Amortisation"
 ],
 "calc": {
  "title": "Amortising the commission on a one year contract",
  "rows": [
   [
    "Commission on obtaining the contract",
    "120,000"
   ],
   [
    "Contract term in months",
    "12"
   ]
  ],
  "total": [
   "Monthly amortisation",
   "10,000"
  ]
 },
 "entries": [
  {
   "title": "Recording the commission on obtaining the contract",
   "rows": [
    {
     "side": "Dr",
     "acct": "Contract cost asset",
     "amt": "120,000"
    },
    {
     "side": "Cr",
     "acct": "Cash / payables",
     "amt": "120,000"
    }
   ]
  },
  {
   "title": "Monthly amortisation",
   "rows": [
    {
     "side": "Dr",
     "acct": "Cost of sales",
     "amt": "10,000"
    },
    {
     "side": "Cr",
     "acct": "Contract cost asset",
     "amt": "10,000"
    }
   ]
  }
 ],
 "reality": {
  "problems": [
   {
    "t": "The sales commission expensed immediately",
    "b": "A commission of 120,000 on a one year contract gets recorded as an expense in the month of signature. It should be an asset amortised over 12 months, unless the contract is a year or less and you have elected the practical expedient."
   },
   {
    "t": "Fixed sales salaries capitalised",
    "b": "Fixed salaries are incurred whether or not contracts are won. They are not an incremental cost of obtaining a contract, they are a period expense."
   },
   {
    "t": "Fulfilment costs with no conditions tested",
    "b": "General training costs or internal system development that is not tied to a specific contract are not capitalised under this Standard, they follow their own standard."
   }
  ],
  "judgements": [
   {
    "t": "The practical expedient",
    "b": "Where the contract is a year or less, you may expense the incremental cost immediately, provided you apply that consistently to contracts of a similar kind."
   },
   {
    "t": "Expected recovery",
    "b": "Before capitalising any cost you need reasonable evidence that you will recover it from the contract margin. A thin margin contract or a distressed customer weakens the recovery assumption."
   }
  ],
  "mismatches": [
   {
    "t": "The commission on the order",
    "b": "A commission may be calculated on the invoice, but for accounting it has to be recorded as an asset when the contract is signed and amortised with the revenue, not expensed with the invoice."
   }
  ]
 },
 "quiz": {
  "theory": [
   {
    "q": "A 5% sales commission payable only if the contract is won. When is it capitalised?",
    "opts": [
     "Never",
     "When recovery is expected, then amortised over the contract",
     "Always",
     "Only if longer than a year"
    ],
    "a": 1,
    "ref": "IFRS 15.91",
    "why": "Incremental costs of obtaining a contract are capitalised when expected to be recovered."
   },
   {
    "q": "A design cost specific to this contract that generates resources used in fulfilling it:",
    "opts": [
     "An expense",
     "Capitalised as a cost to fulfil the contract",
     "Billed to the customer immediately",
     "Deferred until invoicing"
    ],
    "a": 1,
    "ref": "IFRS 15.95",
    "why": "Costs to fulfil are capitalised when they relate to a specific contract and generate resources used to fulfil it."
   },
   {
    "q": "General administration costs incurred whether or not the contract is won:",
    "opts": [
     "Capitalised",
     "Expensed",
     "Charged to the contract",
     "Allocated to customers"
    ],
    "a": 1,
    "ref": "IFRS 15.93",
    "why": "A cost that would have been incurred regardless is not incremental to obtaining the contract, so it is expensed."
   },
   {
    "q": "The contract cost asset is amortised:",
    "opts": [
     "At once",
     "Over the period the related goods or services transfer",
     "As depreciation",
     "At year end"
    ],
    "a": 1,
    "ref": "IFRS 15.99",
    "why": "Amortisation follows the pattern of transfer of the goods or services to which the asset relates."
   },
   {
    "q": "There is evidence the contract cost asset will not be recovered. Required:",
    "opts": [
     "Defer the loss",
     "Recognise an impairment loss in the period",
     "Reclassify to inventory",
     "Revalue it"
    ],
    "a": 1,
    "ref": "IFRS 15.101",
    "why": "Where recovery is not expected the asset is impaired and the loss goes to profit or loss."
   }
  ],
  "practical": {
   "q": "A commission of 360,000 on a two year contract was paid at signature. How is it recorded, and how is it amortised?",
   "steps": [
    "The commission of 360,000 is a cost of obtaining the contract, recorded as an asset and not an expense.",
    "Monthly amortisation = 360,000 / 24 = 15,000.",
    "Amortisation for the first year = 15,000 × 12 = 180,000.",
    "Asset balance at the end of the first year = 360,000 - 180,000 = 180,000."
   ],
   "entries": [
    {
     "title": "Recording the commission on obtaining the contract",
     "rows": [
      {
       "side": "Dr",
       "acct": "Contract cost asset",
       "amt": "360,000"
      },
      {
       "side": "Cr",
       "acct": "Cash",
       "amt": "360,000"
      }
     ]
    },
    {
     "title": "Monthly amortisation",
     "rows": [
      {
       "side": "Dr",
       "acct": "Cost of sales",
       "amt": "15,000"
      },
      {
       "side": "Cr",
       "acct": "Contract cost asset",
       "amt": "15,000"
      }
     ]
    }
   ],
   "note": "Where the contract is a year or less, an expedient lets you expense it immediately, provided you apply that consistently to similar contracts."
  }
 }
};

window.IFRS15_EN.topics[4] = {
 "id": "t5",
 "n": 5,
 "title": "Presentation",
 "hook": "Is it a contract asset or a receivable, and when does a contract liability appear",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "A contract asset is what you have earned before billing.",
   "A contract liability is what you collected before working.",
   "Both are presented separately from trade receivables."
  ]
 },
 "paras": [
  "IFRS 15.105",
  "IFRS 15.106",
  "IFRS 15.107",
  "IFRS 15.109"
 ],
 "explain": [
  "When either party to a contract has performed, the contract is presented in the statement of financial position as a contract asset or a contract liability, depending on the relationship between your performance and the customer's payment. An unconditional right is presented separately as a receivable.",
  "If the customer pays, or the consideration becomes due, before you transfer the goods or services, a contract liability is presented from the date of payment or the date the consideration is due, whichever is earlier. A contract liability is your obligation to transfer goods or services for consideration you have already received.",
  "If you have performed before the customer pays, a contract asset is presented. A contract asset is your right to consideration for goods or services you have transferred, where that right is not yet unconditional because the passage of time alone is not enough to make it due.",
  "The difference between a contract asset and a receivable is that a receivable is an unconditional right, meaning nothing is needed but the passage of time. A contract asset is assessed for impairment under IFRS 9, and the allowance is presented and disclosed on the same basis as a financial asset."
 ],
 "explainHeads": [
  "Contract asset or contract liability",
  "The contract liability",
  "The contract asset",
  "Contract assets and receivables"
 ],
 "entries": [
  {
   "title": "A deposit received from a customer",
   "rows": [
    {
     "side": "Dr",
     "acct": "Cash",
     "amt": "300,000"
    },
    {
     "side": "Cr",
     "acct": "Contract liability",
     "amt": "300,000"
    }
   ]
  },
  {
   "title": "When the service is performed",
   "rows": [
    {
     "side": "Dr",
     "acct": "Contract liability",
     "amt": "300,000"
    },
    {
     "side": "Cr",
     "acct": "Contract revenue",
     "amt": "300,000"
    }
   ]
  },
  {
   "title": "Performing before invoicing",
   "rows": [
    {
     "side": "Dr",
     "acct": "Contract asset",
     "amt": "150,000"
    },
    {
     "side": "Cr",
     "acct": "Contract revenue",
     "amt": "150,000"
    }
   ]
  }
 ],
 "reality": {
  "problems": [
   {
    "t": "A deposit sitting in a revenue account",
    "b": "A deposit of 300,000 recorded as revenue. It should be a contract liability that turns into revenue as performance occurs."
   },
   {
    "t": "A contract asset presented as a receivable",
    "b": "Work done but not yet invoiced presented within trade receivables. It should be a contract asset, and receivables are for invoices that are due."
   },
   {
    "t": "No impairment assessment on a contract asset",
    "b": "A contract asset with a customer in distress and no allowance. A contract asset is assessed for impairment like any financial asset under IFRS 9."
   }
  ],
  "judgements": [
   {
    "t": "When the right becomes unconditional",
    "b": "If the invoice is conditional on something other than the passage of time, such as the customer accepting the specification, the right is still not unconditional, so it stays a contract asset and not a receivable."
   },
   {
    "t": "An alternative label",
    "b": "The Standard does not prohibit a different label in the statement of financial position, provided you disclose enough to distinguish receivables from contract assets."
   }
  ],
  "mismatches": []
 },
 "quiz": {
  "theory": [
   {
    "q": "Work done, not yet invoiced, and the customer is obliged to pay. That is:",
    "opts": [
     "A receivable",
     "A contract asset",
     "A contract liability",
     "Inventory"
    ],
    "a": 1,
    "ref": "IFRS 15.105",
    "why": "A contract asset is a right to consideration for performance completed before billing; a receivable is unconditional."
   },
   {
    "q": "A deposit received before work starts:",
    "opts": [
     "A contract asset",
     "A contract liability",
     "Revenue",
     "A receivable"
    ],
    "a": 1,
    "ref": "IFRS 15.106",
    "why": "Collecting before performance is a contract liability, an obligation to transfer goods or services."
   },
   {
    "q": "The difference between a contract asset and a receivable:",
    "opts": [
     "None",
     "A contract asset is conditional on further performance; a receivable is unconditional",
     "Contract assets are for suppliers",
     "Receivables are for long contracts"
    ],
    "a": 1,
    "ref": "IFRS 15.105",
    "why": "A receivable is an unconditional right to payment; a contract asset depends on further performance or acceptance."
   },
   {
    "q": "A contract expected to be loss-making, with work started:",
    "opts": [
     "Defer the loss",
     "A provision for the onerous contract in the period",
     "Reclassify to inventory",
     "No treatment"
    ],
    "a": 1,
    "ref": "IAS 37.66",
    "why": "Expected contract losses are treated as an onerous contract provision under IAS 37."
   },
   {
    "q": "Contract balances are presented:",
    "opts": [
     "Merged with trade receivables",
     "Separately, or with enough disclosure to distinguish them",
     "In equity",
     "In the notes only"
    ],
    "a": 1,
    "ref": "IFRS 15.105",
    "why": "The standard requires receivables and contract assets and liabilities to be distinguishable."
   }
  ],
  "practical": {
   "q": "A contract of 900,000: an advance of 200,000 was received, and 40% of the work was performed before the year end. What is recorded in the statements?",
   "steps": [
    "The advance of 200,000 is a contract liability until the service is performed.",
    "Revenue recognised = 900,000 × 40% = 360,000.",
    "After offsetting the liability = 360,000 - 200,000 = 160,000 contract asset.",
    "The liability clears, and the remainder is presented as a contract asset, not as a receivable."
   ],
   "entries": [
    {
     "title": "Recording the advance received",
     "rows": [
      {
       "side": "Dr",
       "acct": "Cash",
       "amt": "200,000"
      },
      {
       "side": "Cr",
       "acct": "Contract liability",
       "amt": "200,000"
      }
     ]
    },
    {
     "title": "Recording the revenue",
     "rows": [
      {
       "side": "Dr",
       "acct": "Contract liability",
       "amt": "200,000"
      },
      {
       "side": "Dr",
       "acct": "Contract asset",
       "amt": "160,000"
      },
      {
       "side": "Cr",
       "acct": "Revenue",
       "amt": "360,000"
      }
     ]
    }
   ],
   "note": "A contract asset is not a receivable: the conditions for invoicing are not yet met. Once the invoice is issued it becomes a receivable."
  }
 },
 "calc": {
  "title": "Contract balances in the example",
  "rows": [
   [
    "1) Deposit collected before performance",
    "300,000"
   ],
   [
    "2) Contract liability after collection = 300,000",
    "300,000"
   ],
   [
    "3) Work performed before invoicing",
    "150,000"
   ],
   [
    "4) Contract asset = 150,000",
    "150,000"
   ],
   [
    "5) Net contract balance = 300,000 − 150,000",
    "150,000"
   ]
  ],
  "total": [
   "Total contract balances (300,000 + 150,000)",
   "450,000"
  ]
 }
};

window.IFRS15_EN.topics[5] = {
 "id": "t6",
 "n": 6,
 "title": "Disclosure",
 "hook": "How revenue is disclosed: figures, breakdown, judgements, and remaining obligations",
 "answer": {
  "title": "The answer in short",
  "lines": [
   "Revenue split by how, when and what was transferred.",
   "Contract balances, remaining obligations and significant judgements.",
   "Above all: the movement in contract balances between periods."
  ]
 },
 "paras": [
  "IFRS 15.110",
  "IFRS 15.113",
  "IFRS 15.114",
  "IFRS 15.119",
  "IFRS 15.120",
  "IFRS 15.126",
  "IFRS 15.128"
 ],
 "explain": [
  "The objective of the disclosure is that the reader understands the nature, amount, timing and uncertainty of revenue and cash flows. To that end the Standard requires quantitative and qualitative information about three groups: contracts with customers, the significant judgements made and changes in them, and the assets recognised from the costs of obtaining or fulfilling a contract.",
  "Revenue from contracts with customers is disclosed separately from any other source of revenue, and impairment losses on receivables and contract assets are disclosed separately from impairment losses on other contracts.",
  "You have to break revenue down into categories that reflect the nature, amount, timing and uncertainty of revenue and cash flows, together with the balances of receivables and contract assets and liabilities, an explanation of the relationship between the timing of performance and the timing of payment, and an explanation of remaining obligations, warranties and returns.",
  "Remaining obligations: you disclose the aggregate transaction price allocated to obligations not yet performed, or partially performed, and an explanation of when that amount is expected to be recognised, either in quantitative time bands or in qualitative information."
 ],
 "explainHeads": [
  "The objective of disclosure",
  "The figures for the period",
  "The breakdown and the balances",
  "Remaining obligations"
 ],
 "reality": {
  "problems": [
   {
    "t": "Revenue merged with other sources",
    "b": "Revenue is presented as one figure together with other income such as asset disposals. The Standard requires revenue from contracts with customers to be separated from any other source."
   },
   {
    "t": "No breakdown into categories",
    "b": "A single revenue figure with no breakdown. There have to be categories that show nature, amount, timing and uncertainty, such as product lines, regions or contract type."
   },
   {
    "t": "Remaining obligations not disclosed",
    "b": "Long maintenance contracts with large amounts and nothing disclosed about what remains. That disclosure is required and it affects the reader's view of future revenue."
   }
  ],
  "judgements": [
   {
    "t": "Choosing the breakdown categories",
    "b": "The Standard does not fix the categories. Choose the ones that let the reader see how the nature, timing and uncertainty of revenue change."
   },
   {
    "t": "The practical expedient",
    "b": "Where the remaining obligation is for a year or less, you may use the disclosure expedient, stating that you have done so."
   }
  ],
  "mismatches": []
 },
 "quiz": {
  "theory": [
   {
    "q": "Performance obligations not yet satisfied:",
    "opts": [
     "Not disclosed",
     "Disclose the transaction price allocated to them",
     "Disclose only when satisfied",
     "Disclose in equity"
    ],
    "a": 1,
    "ref": "IFRS 15.120",
    "why": "The standard requires disclosure of the transaction price allocated to remaining performance obligations, with a practical expedient for a year or less."
   },
   {
    "q": "Revenue must be disaggregated by:",
    "opts": [
     "Branches only",
     "How, when and what was transferred",
     "Contract size",
     "Customer type only"
    ],
    "a": 1,
    "ref": "IFRS 15.114",
    "why": "Disaggregation shows how the nature, timing and amount of revenue are affected by economic factors."
   },
   {
    "q": "A company uses the practical expedient for remaining obligations of a year or less. It must:",
    "opts": [
     "Say that it used it",
     "Say nothing",
     "Disclose the full amount",
     "Obtain auditor consent"
    ],
    "a": 0,
    "ref": "IFRS 15.122",
    "why": "The expedient is available, but its use must be stated."
   },
   {
    "q": "Significant judgements in applying the standard, such as the timing of satisfaction:",
    "opts": [
     "Not disclosed",
     "Disclosed with the amounts involved",
     "Disclosed only if large",
     "Disclosed to the board"
    ],
    "a": 1,
    "ref": "IFRS 15.123",
    "why": "Significant judgements and the amounts involved are disclosed in the notes."
   },
   {
    "q": "The movement in contract balances between periods shows:",
    "opts": [
     "Nothing useful",
     "The relationship between recognition and collection, and the quality of earnings",
     "Liquidity only",
     "Company size"
    ],
    "a": 1,
    "ref": "IFRS 15.118",
    "why": "The movement reveals the gap between revenue recognised and cash collected, a key quality-of-earnings signal."
   }
  ],
  "practical": {
   "q": "A contract of 1,500,000: 600,000 of it was performed before the year end, invoices of 450,000 were issued against it, and there is a contract liability of 250,000 from advances. What do you disclose, and for how much?",
   "steps": [
    "Revenue recognised = 600,000, and what has not been invoiced yet = 600,000 - 450,000 = 150,000 contract asset.",
    "Remaining performance obligation = 1,500,000 - 600,000 = 900,000.",
    "The contract is presented net at contract level: a contract asset of 150,000 against a liability of 250,000 on the same contract.",
    "Net contract position = 250,000 - 150,000 = 100,000 liability."
   ],
   "entries": [
    {
     "title": "Recording revenue before the invoice is issued",
     "rows": [
      {
       "side": "Dr",
       "acct": "Receivable",
       "amt": "450,000"
      },
      {
       "side": "Dr",
       "acct": "Contract asset",
       "amt": "150,000"
      },
      {
       "side": "Cr",
       "acct": "Revenue",
       "amt": "600,000"
      }
     ]
    }
   ],
   "note": "The disclosure covers the revenue breakdown, the contract balances and their movement, the remaining obligation of 900,000 with when it is expected to be recognised, and the judgements that involve estimates. In the statement of financial position it is presented net for each contract: a liability of 100,000."
  }
 }
};
