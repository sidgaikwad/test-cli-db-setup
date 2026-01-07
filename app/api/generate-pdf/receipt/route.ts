import { getPDFGenerator } from "@/lib/pdf-generator";
import { templates, ReceiptData } from "@/lib/templates";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const data: ReceiptData = await request.json();
    const generator = await getPDFGenerator();
    const pdf = await generator.generate({
      html: templates.receipt(data),
      format: "A4",
    });

    const body =
      pdf instanceof Buffer ? new Uint8Array(pdf) : new Uint8Array(pdf);

    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="receipt-${data.receiptNumber}.pdf"`,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to generate receipt" },
      { status: 500 }
    );
  }
}
