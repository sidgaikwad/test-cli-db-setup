"use client";

import { useState } from "react";

export default function PDFGeneratorDemo() {
  const [loading, setLoading] = useState(false);

  const generateInvoice = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/generate-pdf/invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invoiceNumber: "INV-" + Date.now(),
          date: new Date().toLocaleDateString(),
          customerName: "John Doe",
          customerAddress: "123 Main St, City, ST 12345",
          items: [
            {
              description: "Web Development Services",
              quantity: 10,
              price: 150,
              amount: 1500,
            },
            {
              description: "Consulting Hours",
              quantity: 5,
              price: 200,
              amount: 1000,
            },
          ],
          subtotal: 2500,
          tax: 250,
          total: 2750,
        }),
      });

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `invoice-${Date.now()}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to generate PDF");
    } finally {
      setLoading(false);
    }
  };

  const generateCertificate = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/generate-pdf/certificate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          participantName: "Jane Smith",
          courseName: "Advanced Next.js Development",
          completionDate: new Date().toLocaleDateString(),
          certificateNumber: "CERT-" + Date.now(),
        }),
      });

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `certificate-${Date.now()}.pdf`;
      a.click();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">PDF Generator Demo</h1>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={generateInvoice}
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Invoice"}
        </button>

        <button
          onClick={generateCertificate}
          disabled={loading}
          className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Certificate"}
        </button>
      </div>

      <div className="mt-8 p-4 bg-gray-100 rounded">
        <h3 className="font-bold mb-2">Features:</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>⚡ Fast generation (~200ms per PDF)</li>
          <li>🎨 5 beautiful templates</li>
          <li>📊 Dynamic data binding</li>
          <li>🔧 Production-ready with browser pooling</li>
        </ul>
      </div>
    </div>
  );
}
