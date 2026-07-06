import type { CSSProperties, ReactNode } from "react";
import { INVOICE_COLORS, INVOICE_FONT } from "@/lib/invoiceStyles";
import { getContrastingTextColor } from "@/lib/colorUtils";

export const bannerTableStyle: CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  borderSpacing: 0,
  tableLayout: "fixed",
};

export const bannerTextStyle: CSSProperties = {
  display: "inline-block",
  lineHeight: "1.2",
  paddingTop: "6px",
  paddingBottom: "8px",
  paddingLeft: "8px",
  paddingRight: "8px",
  fontFamily: INVOICE_FONT,
  fontWeight: 700,
};

export function createBannerCellStyle(
  fontSize: string,
  backgroundColor: string
): CSSProperties {
  return {
    textAlign: "center",
    fontSize,
    fontFamily: INVOICE_FONT,
    color: getContrastingTextColor(backgroundColor),
    backgroundColor,
    borderBottom: `1px solid ${INVOICE_COLORS.border}`,
    verticalAlign: "middle",
    boxSizing: "border-box",
    padding: "0",
    margin: "0",
  };
}

interface InvoiceBannerProps {
  children: ReactNode;
  cellStyle: CSSProperties;
  textStyle?: CSSProperties;
}

export function InvoiceBanner({
  children,
  cellStyle,
  textStyle,
}: InvoiceBannerProps) {
  return (
    <table style={bannerTableStyle}>
      <tbody>
        <tr>
          <td style={cellStyle} data-invoice-banner="true">
            <span style={{ ...bannerTextStyle, ...textStyle }}>{children}</span>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
