// app/api/generate-pdf/stress/route.ts
import { NextResponse } from "next/server";
import { getPDFGenerator } from "@/lib/pdf-generator";
import { templates } from "@/lib/templates";

export const runtime = "nodejs";

export async function POST() {
  const generator = await getPDFGenerator();

  // 🔥 adjust this number to stress test
  const PARALLEL_PDFS = 50;

  const jobs = Array.from({ length: PARALLEL_PDFS }, (_, i) => {
    const data = {
      invoiceNumber: `STRESS-${Date.now()}-${i}`,
      date: new Date().toLocaleDateString(),
      customerName: `Stress User ${i}`,
      customerAddress: "Load Test Address",
      items: Array.from({ length: 20 }, (_, j) => ({
        description: `Item ${j + 1}`,
        quantity: 1,
        price: 100,
        amount: 100,
      })),
      subtotal: 2000,
      tax: 200,
      total: 2200,
    };

    return generator.generate({
      html: templates.invoice(data),
      format: "A4",
      printBackground: true,
    });
  });

  try {
    console.time("stress-test");
    await Promise.all(jobs);
    console.timeEnd("stress-test");

    return NextResponse.json({
      ok: true,
      message: `Generated ${PARALLEL_PDFS} PDFs in parallel`,
    });
  } catch (err) {
    console.error("Stress test failed", err);
    return NextResponse.json({ error: "Stress test failed" }, { status: 500 });
  }
}
