import type { InvoiceTotals } from "./types";

export function parseQuantity(value: string): number {
  const match = value.match(/[\d.]+/);
  return match ? parseFloat(match[0]) : 0;
}

export function calculateUnitPrice(quantity: string, amount: number): number {
  const qty = parseQuantity(quantity);
  if (qty <= 0 || amount <= 0) return 0;
  return Math.round((amount / qty) * 100) / 100;
}

export function calculateTotals(totalAmount: number): InvoiceTotals {
  const cgst = Math.round(totalAmount * 0.09 * 100) / 100;
  const sgst = Math.round(totalAmount * 0.09 * 100) / 100;
  const grandTotal = Math.round((totalAmount + cgst + sgst) * 100) / 100;
  return { totalAmount, cgst, sgst, grandTotal };
}

export function formatCurrency(value: number): string {
  if (value === 0) return "";
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}
