"use client";

import { useRef, useState } from "react";
import type { InvoiceData, LineItem } from "@/lib/types";
import { createEmptyLineItem } from "@/lib/types";
import { calculateUnitPrice } from "@/lib/calculations";
import { normalizeHexColor } from "@/lib/colorUtils";

interface InvoiceFormProps {
  data: InvoiceData;
  onChange: (data: InvoiceData) => void;
  onSubmit: () => void;
}

export default function InvoiceForm({
  data,
  onChange,
  onSubmit,
}: InvoiceFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [itemsConfirmed, setItemsConfirmed] = useState(false);

  const updateField = <K extends keyof InvoiceData>(
    field: K,
    value: InvoiceData[K]
  ) => {
    onChange({ ...data, [field]: value });
  };

  const updateLineItem = (
    id: string,
    field: keyof LineItem,
    value: string | number
  ) => {
    const lineItems = data.lineItems.map((item) => {
      if (item.id !== id) return item;

      const updated = { ...item, [field]: value };

      if (field === "quantity" || field === "amount") {
        const qty = field === "quantity" ? (value as string) : item.quantity;
        const amt =
          field === "amount" ? (value as number) : item.amount;
        updated.unitPrice = calculateUnitPrice(qty, amt);
      }

      return updated;
    });

    onChange({ ...data, lineItems });
    setItemsConfirmed(false);
  };

  const addLineItem = () => {
    const newId = String(Date.now());
    onChange({
      ...data,
      lineItems: [...data.lineItems, createEmptyLineItem(newId)],
    });
    setItemsConfirmed(false);
  };

  const removeLineItem = (id: string) => {
    if (data.lineItems.length <= 1) return;
    onChange({
      ...data,
      lineItems: data.lineItems.filter((item) => item.id !== id),
    });
    setItemsConfirmed(false);
  };

  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 300;
        const maxHeight = 100;
        let { width, height } = img;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        updateField("signatureImage", canvas.toDataURL("image/png"));
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmItems = () => {
    setItemsConfirmed(true);
    onSubmit();
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Theme Colors */}
      <section className="bg-white rounded-lg shadow p-4 sm:p-5">
        <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
          Invoice Theme Colors
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Heading Background
            </label>
            <p className="text-xs text-gray-500 mb-2">Company name bar at top</p>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={data.headingBgColor}
                onChange={(e) =>
                  updateField("headingBgColor", e.target.value.toUpperCase())
                }
                className="w-11 h-11 shrink-0 rounded border border-gray-300 cursor-pointer p-0.5 touch-target"
              />
              <input
                type="text"
                value={data.headingBgColor}
                onChange={(e) =>
                  updateField(
                    "headingBgColor",
                    normalizeHexColor(e.target.value)
                  )
                }
                className="flex-1 min-w-0 border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm uppercase focus:ring-2 focus:ring-amber-500 outline-none"
                placeholder="#C4A574"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              INVOICE Background
            </label>
            <p className="text-xs text-gray-500 mb-2">INVOICE title bar</p>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={data.invoiceBgColor}
                onChange={(e) =>
                  updateField("invoiceBgColor", e.target.value.toUpperCase())
                }
                className="w-11 h-11 shrink-0 rounded border border-gray-300 cursor-pointer p-0.5 touch-target"
              />
              <input
                type="text"
                value={data.invoiceBgColor}
                onChange={(e) =>
                  updateField(
                    "invoiceBgColor",
                    normalizeHexColor(e.target.value)
                  )
                }
                className="flex-1 min-w-0 border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm uppercase focus:ring-2 focus:ring-amber-500 outline-none"
                placeholder="#C4A574"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Section Header Background
            </label>
            <p className="text-xs text-gray-500 mb-2">
              BILL TO and table column headers
            </p>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={data.sectionHeaderBgColor}
                onChange={(e) =>
                  updateField(
                    "sectionHeaderBgColor",
                    e.target.value.toUpperCase()
                  )
                }
                className="w-11 h-11 shrink-0 rounded border border-gray-300 cursor-pointer p-0.5 touch-target"
              />
              <input
                type="text"
                value={data.sectionHeaderBgColor}
                onChange={(e) =>
                  updateField(
                    "sectionHeaderBgColor",
                    normalizeHexColor(e.target.value)
                  )
                }
                className="flex-1 min-w-0 border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm uppercase focus:ring-2 focus:ring-amber-500 outline-none"
                placeholder="#C4A574"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
          <span className="text-xs text-gray-500 col-span-2 sm:w-full mb-1">Quick presets:</span>
          {[
            { name: "Classic Tan", heading: "#C4A574", invoice: "#C4A574", section: "#C4A574" },
            { name: "Navy Blue", heading: "#1E3A5F", invoice: "#2C5282", section: "#4A6FA5" },
            { name: "Forest Green", heading: "#2D5016", invoice: "#3D6B1E", section: "#5A8F3A" },
            { name: "Burgundy", heading: "#6B1C3A", invoice: "#8B2E4A", section: "#A8435F" },
          ].map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  headingBgColor: preset.heading,
                  invoiceBgColor: preset.invoice,
                  sectionHeaderBgColor: preset.section,
                })
              }
              className="touch-target px-3 py-2.5 text-xs font-medium border border-gray-300 rounded-md hover:bg-gray-50 active:bg-gray-100 transition"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </section>

      {/* Company Details */}
      <section className="bg-white rounded-lg shadow p-4 sm:p-5">
        <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
          Company Details
        </h2>
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Company Name
            </label>
            <input
              type="text"
              value={data.companyName}
              onChange={(e) => updateField("companyName", e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
              placeholder="MAA TARA HARDWARE"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <textarea
              value={data.companyAddress}
              onChange={(e) => updateField("companyAddress", e.target.value)}
              rows={2}
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                GSTIN
              </label>
              <input
                type="text"
                value={data.companyGstin}
                onChange={(e) => updateField("companyGstin", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mobile No
              </label>
              <input
                type="text"
                value={data.companyMobile}
                onChange={(e) => updateField("companyMobile", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Invoice & Bill To */}
      <section className="bg-white rounded-lg shadow p-4 sm:p-5">
        <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
          Invoice & Bill To Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="text"
              value={data.invoiceDate}
              onChange={(e) => updateField("invoiceDate", e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
              placeholder="DD-MM-YYYY"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Invoice No
            </label>
            <input
              type="text"
              value={data.invoiceNo}
              onChange={(e) => updateField("invoiceNo", e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
            />
          </div>
        </div>
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={data.billToName}
              onChange={(e) => updateField("billToName", e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <textarea
              value={data.billToAddress}
              onChange={(e) => updateField("billToAddress", e.target.value)}
              rows={2}
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                GSTIN
              </label>
              <input
                type="text"
                value={data.billToGstin}
                onChange={(e) => updateField("billToGstin", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mobile No
              </label>
              <input
                type="text"
                value={data.billToMobile}
                onChange={(e) => updateField("billToMobile", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Line Items */}
      <section className="bg-white rounded-lg shadow p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4 border-b pb-2">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800">Line Items</h2>
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer touch-target py-1">
            <input
              type="checkbox"
              checked={data.showHsnCode}
              onChange={(e) => {
                updateField("showHsnCode", e.target.checked);
                setItemsConfirmed(false);
              }}
              className="w-4 h-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
            />
            Include HSN Code column
          </label>
        </div>

        <div className="space-y-3">
          {data.lineItems.map((item, index) => (
            <div
              key={item.id}
              className="p-3 bg-gray-50 rounded-md border border-gray-200"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-500">
                  Item {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeLineItem(item.id)}
                  disabled={data.lineItems.length <= 1}
                  className="touch-target px-2 text-red-500 hover:text-red-700 disabled:text-gray-300 text-sm"
                >
                  Remove
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) =>
                    updateLineItem(item.id, "description", e.target.value)
                  }
                  placeholder="Description"
                  className="sm:col-span-2 border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                />
                {data.showHsnCode && (
                  <input
                    type="text"
                    value={item.hsnCode}
                    onChange={(e) =>
                      updateLineItem(item.id, "hsnCode", e.target.value)
                    }
                    placeholder="HSN Code"
                    className="border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                )}
                <input
                  type="text"
                  value={item.quantity}
                  onChange={(e) =>
                    updateLineItem(item.id, "quantity", e.target.value)
                  }
                  placeholder="Quantity (e.g. 27pcs)"
                  className="border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                />
                <input
                  type="number"
                  value={item.amount || ""}
                  onChange={(e) =>
                    updateLineItem(
                      item.id,
                      "amount",
                      parseFloat(e.target.value) || 0
                    )
                  }
                  placeholder="Amount"
                  className="border border-gray-300 rounded-md px-3 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                />
                <input
                  type="text"
                  value={item.unitPrice > 0 ? item.unitPrice : ""}
                  readOnly
                  placeholder="Unit Price (auto-calculated)"
                  className="sm:col-span-2 border border-gray-200 rounded-md px-3 py-2.5 text-base sm:text-sm bg-gray-100 text-gray-600"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <button
            type="button"
            onClick={addLineItem}
            className="touch-target w-full sm:w-auto px-4 py-2.5 text-sm font-medium text-amber-700 bg-amber-50 border border-amber-300 rounded-md hover:bg-amber-100 active:bg-amber-200 transition"
          >
            + Add Item
          </button>
          <button
            type="button"
            onClick={handleConfirmItems}
            className="touch-target w-full sm:w-auto px-4 py-2.5 text-sm font-medium text-white bg-amber-600 rounded-md hover:bg-amber-700 active:bg-amber-800 transition"
          >
            OK — Calculate Totals
          </button>
        </div>

        {itemsConfirmed && (
          <p className="mt-2 text-sm text-green-600 font-medium">
            Totals calculated. Check the preview panel.
          </p>
        )}
      </section>

      {/* Signature */}
      <section className="bg-white rounded-lg shadow p-4 sm:p-5">
        <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
          Signature
        </h2>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleSignatureUpload}
          className="hidden"
        />
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="touch-target w-full sm:w-auto px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 active:bg-gray-300 transition"
          >
            Upload Signature
          </button>
          {data.signatureImage && (
            <div className="flex items-center gap-3">
              <img
                src={data.signatureImage}
                alt="Signature preview"
                className="h-12 max-w-[200px] object-contain border rounded"
              />
              <button
                type="button"
                onClick={() => updateField("signatureImage", null)}
                className="touch-target px-3 py-2 text-sm text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Image will be auto-resized and placed above &quot;Authorised
          Signature&quot; on the invoice.
        </p>
      </section>
    </div>
  );
}
