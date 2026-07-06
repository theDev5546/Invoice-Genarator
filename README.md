# Invoice Generator

A dynamic invoice generator built with Next.js. Fill in a form and the data is automatically structured into a professional invoice matching your template layout.

## Features

- **Dynamic company header** — Company name, address, GSTIN, and mobile number
- **Static labels** — "INVOICE" and "BILL TO" remain fixed on every invoice
- **Dynamic billing details** — Date, Invoice No, Name, Address, GSTIN, Mobile No
- **Line items table** — S.No, Description, Quantity, Unit Price, Amount
- **Optional HSN Code column** — Toggle via checkbox (between Description and Quantity)
- **Auto unit price** — Calculated from Quantity and Amount (`Unit Price = Amount / Quantity`)
- **Auto totals** — Total Amount, CGST @ 9%, SGST @ 9%, Grand Total (after clicking OK)
- **Signature upload** — Auto-resized and placed above "Authorised Signature"
- **Live preview** — See changes in real time
- **Export** — Download as PDF or Excel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Fill in company details and bill-to information
2. Add line items with Description, Quantity, and Amount
3. Optionally enable the HSN Code column
4. Click **OK — Calculate Totals** to compute GST and grand total
5. Upload a signature image if needed
6. Preview the invoice on the right panel
7. Download as **PDF** or **Excel**

## Tech Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- jsPDF + html2canvas (PDF export)
- SheetJS / xlsx (Excel export)
