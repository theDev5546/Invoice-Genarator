import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { INVOICE_WIDTH_PX } from "./invoiceStyles";

function waitForImages(element: HTMLElement): Promise<void> {
  const images = Array.from(element.querySelectorAll("img"));
  if (images.length === 0) return Promise.resolve();

  return Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) {
            resolve();
            return;
          }
          img.onload = () => resolve();
          img.onerror = () => resolve();
        })
    )
  ).then(() => undefined);
}

export async function exportToPdf(element: HTMLElement, filename: string) {
  const clone = element.cloneNode(true) as HTMLElement;

  clone.style.position = "fixed";
  clone.style.left = "-9999px";
  clone.style.top = "0";
  clone.style.width = `${INVOICE_WIDTH_PX}px`;
  clone.style.maxWidth = `${INVOICE_WIDTH_PX}px`;
  clone.style.minWidth = `${INVOICE_WIDTH_PX}px`;
  clone.style.margin = "0";
  clone.style.transform = "none";
  clone.style.boxShadow = "none";

  document.body.appendChild(clone);
  await waitForImages(clone);

  try {
    const canvas = await html2canvas(clone, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: "#ffffff",
      width: INVOICE_WIDTH_PX,
      windowWidth: INVOICE_WIDTH_PX,
      onclone: (_doc, clonedElement) => {
        clonedElement.style.width = `${INVOICE_WIDTH_PX}px`;
        clonedElement.style.maxWidth = `${INVOICE_WIDTH_PX}px`;
        clonedElement.style.minWidth = `${INVOICE_WIDTH_PX}px`;
        clonedElement.style.margin = "0";
        clonedElement.style.transform = "none";

        const bannerCells = clonedElement.querySelectorAll(
          '[data-invoice-banner="true"]'
        );
        bannerCells.forEach((cell) => {
          const td = cell as HTMLElement;
          td.style.verticalAlign = "middle";
          td.style.boxSizing = "border-box";
          td.style.padding = "0";

          const span = td.querySelector("span");
          if (span) {
            const el = span as HTMLElement;
            el.style.display = "inline-block";
            el.style.lineHeight = "1.2";
            el.style.paddingTop = "6px";
            el.style.paddingBottom = "8px";
            el.style.paddingLeft = "8px";
            el.style.paddingRight = "8px";
          }
        });
      },
    });

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 0;
    const imgWidth = pageWidth - margin * 2;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    const imgData = canvas.toDataURL("image/png", 1.0);

    let heightLeft = imgHeight;
    let position = margin;

    pdf.addImage(imgData, "PNG", margin, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      pdf.addPage();
      position = margin - (imgHeight - heightLeft);
      pdf.addImage(imgData, "PNG", margin, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
  } finally {
    document.body.removeChild(clone);
  }
}
