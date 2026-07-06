import * as XLSX from "xlsx";
import type { InvoiceData, InvoiceTotals } from "./types";
import { formatCurrency } from "./calculations";

export function exportToExcel(
  data: InvoiceData,
  totals: InvoiceTotals,
  filename: string
) {
  const rows: (string | number)[][] = [];

  rows.push([data.companyName]);
  rows.push([data.companyAddress]);
  rows.push([data.companyGstin]);
  rows.push([data.companyMobile]);
  rows.push([]);
  rows.push(["INVOICE"]);
  rows.push([]);

  rows.push(["BILL TO", "", "Date:-", data.invoiceDate]);
  rows.push(["Name-", data.billToName, "Invoice No", data.invoiceNo]);
  rows.push(["Address-", data.billToAddress]);
  rows.push(["GSTIN", data.billToGstin]);
  rows.push(["Mobile No-", data.billToMobile]);
  rows.push([]);

  const headers = ["S.No.", "Description"];
  if (data.showHsnCode) headers.push("HSN Code");
  headers.push("Quantity", "Unit Price", "Amount");
  rows.push(headers);

  data.lineItems.forEach((item, index) => {
    const row: (string | number)[] = [
      index + 1,
      item.description,
    ];
    if (data.showHsnCode) row.push(item.hsnCode);
    row.push(item.quantity, formatCurrency(item.unitPrice), item.amount);
    rows.push(row);
  });

  rows.push([]);
  rows.push(["", "", "", "", "Total Amount", totals.totalAmount]);
  rows.push(["", "", "", "", "CGST @ 9%", totals.cgst]);
  rows.push(["", "", "", "", "SGST @ 9%", totals.sgst]);
  rows.push(["", "", "", "", "Grand Total", totals.grandTotal]);

  const worksheet = XLSX.utils.aoa_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Invoice");
  XLSX.writeFile(workbook, filename);
}
