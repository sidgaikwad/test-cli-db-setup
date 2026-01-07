// app/components/pdf-tests/SinglePDFTest.tsx
"use client";

import TestCard from "./TestCard";

export default function SinglePDFTest() {
  const generate = async () => {
    const res = await fetch("/api/generate-pdf/invoice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        invoiceNumber: `INV-${Date.now()}`,
        date: new Date().toLocaleDateString(),
        customerName: `Customer ${Math.random().toFixed(4)}`,
        customerAddress: "Random Address",
        items: Array.from({ length: 15 }, (_, i) => ({
          description: `Item ${i + 1}`,
          quantity: i + 1,
          price: 50,
          amount: 50 * (i + 1),
        })),
        subtotal: 1000,
        tax: 100,
        total: 1100,
      }),
    });

    const blob = await res.blob();
    download(blob, "single-invoice.pdf");
  };

  return (
    <TestCard title="Single PDF (Dynamic)">
      <button onClick={generate}>Generate PDF</button>
    </TestCard>
  );
}

function download(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
}
