"use client";

import { useMemo, useState } from "react";
import InvoiceForm from "@/components/InvoiceForm";
import InvoicePreview from "@/components/InvoicePreview";
import InvoicePreviewScaler from "@/components/InvoicePreviewScaler";
import { calculateTotals } from "@/lib/calculations";
import { exportToPdf } from "@/lib/exportPdf";
import { exportToExcel } from "@/lib/exportExcel";
import { defaultInvoiceData, type InvoiceData } from "@/lib/types";

export default function Home() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(defaultInvoiceData);
  const [totalsConfirmed, setTotalsConfirmed] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "preview">("form");
  const [isExporting, setIsExporting] = useState(false);

  const totals = useMemo(() => {
    const totalAmount = invoiceData.lineItems.reduce(
      (sum, item) => sum + (item.amount || 0),
      0
    );
    return calculateTotals(totalAmount);
  }, [invoiceData.lineItems]);

  const handleSubmit = () => {
    setTotalsConfirmed(true);
    setActiveTab("preview");
  };

  const handleDownloadPdf = async () => {
    const element = document.getElementById("invoice-preview");
    if (!element) return;

    setIsExporting(true);
    try {
      const filename = `Invoice-${invoiceData.invoiceNo || "draft"}.pdf`;
      await exportToPdf(element, filename);
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadExcel = () => {
    const filename = `Invoice-${invoiceData.invoiceNo || "draft"}.xlsx`;
    exportToExcel(invoiceData, totals, filename);
  };

  const previewTotals = totalsConfirmed
    ? totals
    : { totalAmount: 0, cgst: 0, sgst: 0, grandTotal: 0 };

  return (
    <div className="min-h-screen bg-gray-100 safe-area-bottom">
      <header className="bg-amber-700 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <h1 className="text-xl sm:text-2xl font-bold">Invoice Generator</h1>
          <p className="text-amber-100 text-xs sm:text-sm mt-1">
            Fill in the form, preview your invoice, and download as PDF or Excel
          </p>
        </div>
      </header>

      {/* Mobile tab bar — sticky */}
      <div className="xl:hidden sticky top-0 z-20 bg-gray-100 border-b border-gray-200 px-3 py-2">
        <div className="flex gap-2 max-w-7xl mx-auto">
          <button
            type="button"
            onClick={() => setActiveTab("form")}
            className={`touch-target flex-1 py-2.5 text-sm font-medium rounded-md transition ${
              activeTab === "form"
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-white text-gray-700 border border-gray-300"
            }`}
          >
            Fill Form
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`touch-target flex-1 py-2.5 text-sm font-medium rounded-md transition ${
              activeTab === "preview"
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-white text-gray-700 border border-gray-300"
            }`}
          >
            Preview
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 items-start">
          {/* Form Panel */}
          <div
            className={`min-w-0 ${
              activeTab === "preview" ? "hidden xl:block" : "block"
            }`}
          >
            <InvoiceForm
              data={invoiceData}
              onChange={setInvoiceData}
              onSubmit={handleSubmit}
            />
          </div>

          {/* Preview Panel */}
          <div
            className={`min-w-0 ${
              activeTab === "form" ? "hidden xl:block" : "block"
            } xl:sticky xl:top-6 xl:self-start`}
          >
            <div className="bg-white rounded-lg shadow p-3 sm:p-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 border-b pb-3">
                <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                  Invoice Preview
                </h2>
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={isExporting}
                    className="touch-target w-full sm:w-auto px-4 py-2.5 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 disabled:opacity-50 transition"
                  >
                    {isExporting ? "Exporting..." : "Download PDF"}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadExcel}
                    className="touch-target w-full sm:w-auto px-4 py-2.5 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 transition"
                  >
                    Download Excel
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded p-1 sm:p-2 -mx-1 sm:mx-0">
                <InvoicePreviewScaler
                  isVisible={activeTab === "preview"}
                >
                  <InvoicePreview data={invoiceData} totals={previewTotals} />
                </InvoicePreviewScaler>
              </div>

              {!totalsConfirmed && (
                <p className="text-xs text-gray-500 mt-3 text-center px-2">
                  Click &quot;OK — Calculate Totals&quot; in the form to show
                  calculated amounts
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
