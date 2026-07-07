// Services organised as "Sections" — mirroring how tax law itself is indexed.
// Each section groups related filings/services under one ledger heading.

export const serviceSections = [
  {
    section: '01',
    title: 'GST Services',
    items: [
      'GST Registration',
      'GST Return Filing (GSTR-1, 3B, 9)',
      'GST Audit & Reconciliation',
      'GST Refund Processing',
      'GST Notice & Litigation Support',
      'E-Way Bill Assistance',
    ],
  },
  {
    section: '02',
    title: 'Income Tax Services',
    items: [
      'ITR Filing — Individuals',
      'ITR Filing — Firms & Companies',
      'TDS/TCS Return Filing',
      'Income Tax Notice Response',
      'Tax Planning & Advisory',
      'Advance Tax Computation',
      'PAN & TAN Application',
    ],
  },
  {
    section: '03',
    title: 'Audit & Assurance',
    items: [
      'Statutory Audit',
      'Internal Audit',
      'Tax Audit (Section 44AB)',
      'Stock Audit',
      'GST Audit',
      'Concurrent Audit',
    ],
  },
  {
    section: '04',
    title: 'Accounting & Bookkeeping',
    items: [
      'Monthly Bookkeeping',
      'Payroll Processing',
      'Financial Statement Preparation',
      'Ledger Reconciliation',
      'Virtual CFO Services',
    ],
  },
  {
    section: '05',
    title: 'Company & Compliance',
    items: [
      'Private Limited Company Registration',
      'LLP Registration',
      'Partnership Firm Registration',
      'MSME/Udyam Registration',
      'ROC Annual Filing',
      'Trademark Registration',
      'Shop & Establishment License',
    ],
  },
  {
    section: '06',
    title: 'Project Finance & Loans',
    items: [
      'Project Report Preparation',
      'CMA Data Preparation',
      'Bank Loan Documentation',
      'Mudra & MSME Loan Support',
      'Working Capital Assessment',
    ],
  },
  {
    section: '07',
    title: 'Insurance Advisory',
    items: [
      'Life Insurance Planning',
      'Health Insurance Advisory',
      'Business Insurance Consultation',
    ],
  },
  {
    section: '08',
    title: 'Other Advisory',
    items: [
      'Succession & Will Planning',
      'NRI Taxation Advisory',
      'Import-Export Code (IEC) Registration',
      'Digital Signature Certificate (DSC)',
    ],
  },
]

export const flatServiceCount = serviceSections.reduce(
  (sum, s) => sum + s.items.length,
  0
)
