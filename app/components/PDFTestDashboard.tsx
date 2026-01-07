// app/components/PDFTestDashboard.tsx
"use client";

import SinglePDFTest from "./pdf-tests/SinglePDFTest";
import BatchPDFTest from "./pdf-tests/BatchPDFTest";
import StressPDFTest from "./pdf-tests/StressPDFTest";

export default function PDFTestDashboard() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">📄 PDF Generator Test Lab</h1>

      <SinglePDFTest />
      <BatchPDFTest />
      <StressPDFTest />
    </div>
  );
}
