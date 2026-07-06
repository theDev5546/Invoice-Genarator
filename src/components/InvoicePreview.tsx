"use client";

import type { InvoiceData, InvoiceTotals } from "@/lib/types";
import { formatCurrency } from "@/lib/calculations";
import {
  INVOICE_COLORS,
  INVOICE_FONT,
  cellBorder,
  emptyCellStyle,
  invoiceRootStyle,
  itemCellBase,
  totalsCellStyle,
} from "@/lib/invoiceStyles";
import { InvoiceBanner, createBannerCellStyle } from "@/components/InvoiceBanner";
import { getContrastingTextColor } from "@/lib/colorUtils";

interface InvoicePreviewProps {
  data: InvoiceData;
  totals: InvoiceTotals;
  id?: string;
}

export default function InvoicePreview({
  data,
  totals,
  id = "invoice-preview",
}: InvoicePreviewProps) {
  const colCount = data.showHsnCode ? 6 : 5;

  const companyBannerStyle = createBannerCellStyle(
    "16px",
    data.headingBgColor
  );
  const invoiceBannerStyle = createBannerCellStyle(
    "16px",
    data.invoiceBgColor
  );
  const billToBannerStyle = createBannerCellStyle(
    "12px",
    data.sectionHeaderBgColor
  );
  const tableHeaderStyle = {
    ...cellBorder,
    padding: "8px 6px",
    fontSize: "12px",
    fontFamily: INVOICE_FONT,
    fontWeight: 700,
    textAlign: "center" as const,
    backgroundColor: data.sectionHeaderBgColor,
    color: getContrastingTextColor(data.sectionHeaderBgColor),
  };

  return (
    <div id={id} style={invoiceRootStyle}>
      {/* Company Header */}
      <InvoiceBanner cellStyle={companyBannerStyle}>
        {data.companyName || "COMPANY NAME"}
      </InvoiceBanner>

      <div
        style={{
          textAlign: "center",
          padding: "8px 12px",
          fontSize: "12px",
          lineHeight: "1.6",
          fontFamily: INVOICE_FONT,
          borderBottom: `1px solid ${INVOICE_COLORS.border}`,
        }}
      >
        <div>{data.companyAddress}</div>
        <div>{data.companyGstin}</div>
        <div>{data.companyMobile}</div>
      </div>

      {/* INVOICE Title */}
      <InvoiceBanner cellStyle={invoiceBannerStyle}>INVOICE</InvoiceBanner>

      {/* Bill To + Invoice Meta — table layout for consistent PDF rendering */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
          borderBottom: `1px solid ${INVOICE_COLORS.border}`,
        }}
      >
        <tbody>
          <tr>
            <td
              style={{
                width: "65%",
                verticalAlign: "top",
                borderRight: `1px solid ${INVOICE_COLORS.border}`,
                padding: 0,
              }}
            >
              <InvoiceBanner cellStyle={billToBannerStyle}>BILL TO</InvoiceBanner>
              <div
                style={{
                  padding: "8px",
                  fontSize: "12px",
                  fontFamily: INVOICE_FONT,
                  minHeight: "90px",
                  lineHeight: "1.6",
                }}
              >
                <div style={{ marginBottom: "4px" }}>
                  <span style={{ fontWeight: 600 }}>Name-</span> {data.billToName}
                </div>
                <div style={{ marginBottom: "4px" }}>
                  <span style={{ fontWeight: 600 }}>Address-</span>{" "}
                  {data.billToAddress}
                </div>
                <div style={{ marginBottom: "4px" }}>
                  <span style={{ fontWeight: 600 }}>GSTIN</span> {data.billToGstin}
                </div>
                <div>
                  <span style={{ fontWeight: 600 }}>Mobile No-</span>{" "}
                  {data.billToMobile}
                </div>
              </div>
            </td>
            <td style={{ width: "35%", verticalAlign: "top", padding: 0 }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "12px",
                  fontFamily: INVOICE_FONT,
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        ...cellBorder,
                        padding: "8px 10px",
                        fontWeight: 600,
                        borderTop: "none",
                        borderRight: "none",
                      }}
                    >
                      Date:-
                    </td>
                    <td
                      style={{
                        ...cellBorder,
                        padding: "8px 10px",
                        textAlign: "right",
                        borderTop: "none",
                      }}
                    >
                      {data.invoiceDate}
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        ...cellBorder,
                        padding: "8px 10px",
                        fontWeight: 600,
                        borderRight: "none",
                      }}
                    >
                      Invoice No
                    </td>
                    <td
                      style={{
                        ...cellBorder,
                        padding: "8px 10px",
                        textAlign: "right",
                      }}
                    >
                      {data.invoiceNo}
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Line Items Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
          fontSize: "12px",
          fontFamily: INVOICE_FONT,
        }}
      >
        <thead>
          <tr>
            <th style={{ ...tableHeaderStyle, width: "8%" }}>S.No.</th>
            <th style={tableHeaderStyle}>Description</th>
            {data.showHsnCode && (
              <th style={{ ...tableHeaderStyle, width: "12%" }}>HSN Code</th>
            )}
            <th style={{ ...tableHeaderStyle, width: "12%" }}>Quantity</th>
            <th style={{ ...tableHeaderStyle, width: "14%" }}>Unit Price</th>
            <th style={{ ...tableHeaderStyle, width: "14%" }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {data.lineItems.map((item, index) => (
            <tr key={item.id}>
              <td style={{ ...itemCellBase, textAlign: "center" }}>
                {index + 1}
              </td>
              <td style={{ ...itemCellBase, textAlign: "center" }}>
                {item.description}
              </td>
              {data.showHsnCode && (
                <td style={{ ...itemCellBase, textAlign: "center" }}>
                  {item.hsnCode}
                </td>
              )}
              <td style={{ ...itemCellBase, textAlign: "center" }}>
                {item.quantity}
              </td>
              <td style={{ ...itemCellBase, textAlign: "right" }}>
                {formatCurrency(item.unitPrice)}
              </td>
              <td style={{ ...itemCellBase, textAlign: "right" }}>
                {item.amount > 0 ? item.amount : ""}
              </td>
            </tr>
          ))}
          {Array.from({ length: Math.max(0, 8 - data.lineItems.length) }).map(
            (_, i) => (
              <tr key={`empty-${i}`}>
                {Array.from({ length: colCount }).map((_, j) => (
                  <td key={j} style={emptyCellStyle}>
                    &nbsp;
                  </td>
                ))}
              </tr>
            )
          )}
        </tbody>
      </table>

      {/* Totals + Signature — table layout */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
          borderTop: `1px solid ${INVOICE_COLORS.border}`,
        }}
      >
        <tbody>
          <tr>
            <td
              style={{
                width: "65%",
                verticalAlign: "top",
                borderRight: `1px solid ${INVOICE_COLORS.border}`,
                height: "180px",
              }}
            />
            <td style={{ width: "35%", verticalAlign: "top", padding: 0 }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "12px",
                  fontFamily: INVOICE_FONT,
                }}
              >
                <tbody>
                  <tr>
                    <td style={{ ...totalsCellStyle, fontWeight: 600 }}>
                      Total Amount
                    </td>
                    <td style={{ ...totalsCellStyle, textAlign: "right" }}>
                      {totals.totalAmount > 0 ? totals.totalAmount : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ ...totalsCellStyle, fontWeight: 600 }}>
                      CGST @ 9%
                    </td>
                    <td style={{ ...totalsCellStyle, textAlign: "right" }}>
                      {totals.cgst > 0 ? totals.cgst : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ ...totalsCellStyle, fontWeight: 600 }}>
                      SGST @ 9%
                    </td>
                    <td style={{ ...totalsCellStyle, textAlign: "right" }}>
                      {totals.sgst > 0 ? totals.sgst : ""}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ ...totalsCellStyle, fontWeight: 700 }}>
                      Grand Total
                    </td>
                    <td
                      style={{
                        ...totalsCellStyle,
                        textAlign: "right",
                        fontWeight: 700,
                      }}
                    >
                      {totals.grandTotal > 0 ? totals.grandTotal : ""}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div
                style={{
                  border: `1px solid ${INVOICE_COLORS.border}`,
                  borderTop: "none",
                  height: "100px",
                  textAlign: "center",
                  padding: "8px",
                  boxSizing: "border-box",
                  position: "relative",
                }}
              >
                {data.signatureImage && (
                  <img
                    src={data.signatureImage}
                    alt="Signature"
                    style={{
                      maxHeight: "60px",
                      maxWidth: "200px",
                      objectFit: "contain",
                      display: "block",
                      margin: "0 auto 4px",
                    }}
                  />
                )}
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    fontFamily: INVOICE_FONT,
                    position: "absolute",
                    bottom: "8px",
                    left: 0,
                    right: 0,
                  }}
                >
                  Authorised Signature
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
