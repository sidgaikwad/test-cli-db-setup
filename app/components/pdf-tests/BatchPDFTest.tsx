// app/components/pdf-tests/BatchPDFTest.tsx
"use client";

import TestCard from "./TestCard";

export default function BatchPDFTest() {
  const download = (blob: Blob, filename: string) => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const generate = async () => {
    const res = await fetch("/api/generate-pdf/batch", {
      method: "POST",
      body: JSON.stringify({ count: 100 }),
      headers: { "Content-Type": "application/json" },
    });

    const blob = await res.blob();
    download(blob, "100-invoices.zip");
  };

  return (
    <TestCard title="Batch PDF (100 Files)">
      <button onClick={generate}>Generate 100 PDFs</button>
    </TestCard>
  );
}
