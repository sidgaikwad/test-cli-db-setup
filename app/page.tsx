// app/page.tsx
import PDFGeneratorDemo from "./components/PDFGenerator";
import PDFTestDashboard from "./components/PDFTestDashboard";

export default function Home() {
  return (
    <main className="p-10">
      <PDFTestDashboard />
      <PDFGeneratorDemo />
    </main>
  );
}
