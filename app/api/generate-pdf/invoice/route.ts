import { getPDFGenerator } from "@/lib/pdf-generator";
import { templates, InvoiceData } from "@/lib/templates";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const data: InvoiceData = await request.json();

    const generator = await getPDFGenerator();
    const html = templates.invoice(data);

    const pdf = await generator.generate({
      html,
      format: "A4",
      printBackground: true,
    });

    // ✅ Convert Buffer → Uint8Array
    const body =
      pdf instanceof Buffer ? new Uint8Array(pdf) : new Uint8Array(pdf);

    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="invoice-${data.invoiceNumber}.pdf"`,
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate invoice PDF" },
      { status: 500 }
    );
  }
}
