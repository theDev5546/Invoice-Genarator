"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { INVOICE_WIDTH_PX } from "@/lib/invoiceStyles";

interface InvoicePreviewScalerProps {
  children: ReactNode;
  isVisible?: boolean;
}

export default function InvoicePreviewScaler({
  children,
  isVisible = true,
}: InvoicePreviewScalerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState(0);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current || !contentRef.current) return;

      const availableWidth = containerRef.current.clientWidth;
      if (availableWidth <= 0) return;

      const newScale = Math.min(1, availableWidth / INVOICE_WIDTH_PX);
      const contentHeight = contentRef.current.offsetHeight;

      setScale(newScale);
      setScaledHeight(contentHeight * newScale);
    };

    updateScale();

    const frame = requestAnimationFrame(updateScale);
    const timeout = setTimeout(updateScale, 100);

    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(updateScale);
    });

    if (containerRef.current) resizeObserver.observe(containerRef.current);
    if (contentRef.current) resizeObserver.observe(contentRef.current);

    window.addEventListener("resize", updateScale);
    window.addEventListener("orientationchange", updateScale);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateScale);
      window.removeEventListener("orientationchange", updateScale);
    };
  }, [isVisible, children]);

  return (
    <div ref={containerRef} className="w-full overflow-hidden">
      <div
        style={{
          width: INVOICE_WIDTH_PX * scale,
          height: scaledHeight || "auto",
          margin: "0 auto",
        }}
      >
        <div
          ref={contentRef}
          style={{
            width: INVOICE_WIDTH_PX,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
