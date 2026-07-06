export interface LineItem {
  id: string;
  description: string;
  hsnCode: string;
  quantity: string;
  unitPrice: number;
  amount: number;
}

export interface InvoiceData {
  companyName: string;
  companyAddress: string;
  companyGstin: string;
  companyMobile: string;
  invoiceDate: string;
  invoiceNo: string;
  billToName: string;
  billToAddress: string;
  billToGstin: string;
  billToMobile: string;
  showHsnCode: boolean;
  lineItems: LineItem[];
  signatureImage: string | null;
  headingBgColor: string;
  invoiceBgColor: string;
  sectionHeaderBgColor: string;
}

export interface InvoiceTotals {
  totalAmount: number;
  cgst: number;
  sgst: number;
  grandTotal: number;
}

export const defaultInvoiceData: InvoiceData = {
  companyName: "MAA TARA HARDWARE",
  companyAddress:
    "New Road, Near Royal Enfield Showroom, Phusro, Jharkhand-829114",
  companyGstin: "GSTIN-20GXRPD8326J1Z8",
  companyMobile: "Mobile No-9123195226, 6200749809",
  invoiceDate: new Date().toLocaleDateString("en-GB").replace(/\//g, "-"),
  invoiceNo: "",
  billToName: "",
  billToAddress: "",
  billToGstin: "",
  billToMobile: "",
  showHsnCode: false,
  lineItems: [
    {
      id: "1",
      description: "",
      hsnCode: "",
      quantity: "",
      unitPrice: 0,
      amount: 0,
    },
  ],
  signatureImage: null,
  headingBgColor: "#C4A574",
  invoiceBgColor: "#C4A574",
  sectionHeaderBgColor: "#C4A574",
};

export function createEmptyLineItem(id: string): LineItem {
  return {
    id,
    description: "",
    hsnCode: "",
    quantity: "",
    unitPrice: 0,
    amount: 0,
  };
}
