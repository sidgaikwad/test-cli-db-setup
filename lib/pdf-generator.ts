import { PDFGenerator } from "papercraft-js";

let pdfGenerator: PDFGenerator | null = null;

export async function getPDFGenerator() {
  if (!pdfGenerator) {
    pdfGenerator = new PDFGenerator({
      maxBrowsers: 5,
      maxPagesPerBrowser: 10,
    });

    await pdfGenerator.initialize();
    console.log("✅ PDF Generator pool initialized");

    // Graceful shutdown
    if (typeof process !== "undefined") {
      process.on("SIGTERM", async () => {
        if (pdfGenerator) {
          await pdfGenerator.close();
          console.log("✅ PDF Generator pool closed");
        }
      });
    }
  }

  return pdfGenerator;
}
