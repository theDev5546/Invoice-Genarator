import type { CSSProperties } from "react";

export const INVOICE_WIDTH_PX = 794;

export const INVOICE_COLORS = {
  header: "#C4A574",
  text: "#000000",
  white: "#FFFFFF",
  border: "#000000",
};

export const INVOICE_FONT =
  'Arial, Helvetica, "Segoe UI", sans-serif';

export const cellBorder: CSSProperties = {
  border: `1px solid ${INVOICE_COLORS.border}`,
};

export const itemCellBorder: CSSProperties = {
  borderLeft: `1px solid ${INVOICE_COLORS.border}`,
  borderRight: `1px solid ${INVOICE_COLORS.border}`,
  borderTop: "none",
  borderBottom: "none",
};

export const itemCellBase: CSSProperties = {
  ...itemCellBorder,
  padding: "10px 8px",
  fontSize: "12px",
  fontFamily: INVOICE_FONT,
  color: INVOICE_COLORS.text,
  lineHeight: "1.5",
};

export const emptyCellStyle: CSSProperties = {
  ...itemCellBorder,
  padding: "10px 8px",
  height: "36px",
  fontSize: "12px",
  fontFamily: INVOICE_FONT,
};

export const headerCellStyle: CSSProperties = {
  ...cellBorder,
  padding: "8px 6px",
  fontSize: "12px",
  fontFamily: INVOICE_FONT,
  fontWeight: 700,
  textAlign: "center",
  backgroundColor: INVOICE_COLORS.header,
  color: INVOICE_COLORS.text,
};

export const totalsCellStyle: CSSProperties = {
  ...cellBorder,
  padding: "10px 8px",
  fontSize: "12px",
  fontFamily: INVOICE_FONT,
  color: INVOICE_COLORS.text,
};

export const invoiceRootStyle: CSSProperties = {
  width: `${INVOICE_WIDTH_PX}px`,
  maxWidth: `${INVOICE_WIDTH_PX}px`,
  minWidth: `${INVOICE_WIDTH_PX}px`,
  margin: "0 auto",
  backgroundColor: INVOICE_COLORS.white,
  color: INVOICE_COLORS.text,
  fontFamily: INVOICE_FONT,
  fontSize: "14px",
  border: `1px solid ${INVOICE_COLORS.border}`,
  boxSizing: "border-box",
};
