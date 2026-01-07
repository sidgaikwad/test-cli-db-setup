// app/components/pdf-tests/StressPDFTest.tsx
"use client";

import TestCard from "./TestCard";

export default function StressPDFTest() {
  const stressTest = async () => {
    await fetch("/api/generate-pdf/stress", { method: "POST" });
    alert("Stress test triggered. Check logs.");
  };

  return (
    <TestCard title="Stress Test (Parallel Generation)">
      <button onClick={stressTest}>Run Stress Test</button>
    </TestCard>
  );
}
