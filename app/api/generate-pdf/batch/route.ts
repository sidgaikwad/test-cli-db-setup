// // app/api/generate-pdf/batch/route.ts
// import { getPDFGenerator } from "@/lib/pdf-generator";
// import { templates } from "@/lib/templates";
// import { NextRequest, NextResponse } from "next/server";
// import JSZip from "jszip";

// export const runtime = "nodejs";

// export async function POST(req: NextRequest) {
//   const { count = 100 } = await req.json();

//   const generator = await getPDFGenerator();
//   const zip = new JSZip();

//   for (let i = 0; i < count; i++) {
//     const invoiceData = {
//       invoiceNumber: `INV-${Date.now()}-${i}`,
//       date: new Date().toLocaleDateString(),
//       customerName: `Customer ${i + 1}`,
//       customerAddress: `${i + 1} Market Street`,
//       items: [
//         {
//           description: "Service",
//           quantity: Math.ceil(Math.random() * 5),
//           price: 100,
//           amount: 100,
//         },
//       ],
//       subtotal: 100,
//       tax: 10,
//       total: 110,
//     };

//     const pdf = await generator.generate({
//       html: templates.invoice(invoiceData),
//       format: "A4",
//       printBackground: true,
//     });

//     zip.file(`invoice-${i + 1}.pdf`, pdf);
//   }

//   const zipBuffer = await zip.generateAsync({ type: "nodebuffer" });

//   return new NextResponse(new Uint8Array(zipBuffer), {
//     headers: {
//       "Content-Type": "application/zip",
//       "Content-Disposition": 'attachment; filename="invoices.zip"',
//     },
//   });
// }

// app/api/generate-pdf/batch/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getPDFGenerator } from "@/lib/pdf-generator";
import { templates } from "@/lib/templates";
import JSZip from "jszip";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const { count = 100 } = await req.json();
  const generator = await getPDFGenerator();

  const zip = new JSZip();

  // 📁 root/output
  const outputDir = path.join(process.cwd(), "output");

  // create output folder if not present
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  for (let i = 0; i < count; i++) {
    const data = {
      invoiceNumber: `INV-${Date.now()}-${i}`,
      date: new Date().toLocaleDateString(),
      customerName: `Customer ${i + 1}`,
      customerAddress: "Test Address",
      items: [
        {
          description: "Service",
          quantity: 1,
          price: 100,
          amount: 100,
        },
      ],
      subtotal: 100,
      tax: 10,
      total: 110,
    };

    const pdf = await generator.generate({
      html: templates.invoice(data),
      format: "A4",
      printBackground: true,
    });

    const fileName = `invoice-${i + 1}.pdf`;
    const filePath = path.join(outputDir, fileName);

    // ✅ SAVE PDF TO DISK
    fs.writeFileSync(filePath, pdf);

    // ✅ ADD TO ZIP
    zip.file(fileName, pdf);
  }

  // generate zip
  const zipBuffer = await zip.generateAsync({ type: "nodebuffer" });

  // ✅ SAVE ZIP TO DISK
  fs.writeFileSync(path.join(outputDir, "invoices.zip"), zipBuffer);

  return new NextResponse(new Uint8Array(zipBuffer), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="invoices.zip"',
    },
  });
}
