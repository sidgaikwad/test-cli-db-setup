export interface InvoiceData {
  invoiceNumber: string;
  date: string;
  customerName: string;
  customerAddress: string;
  items: Array<{
    description: string;
    quantity: number;
    price: number;
    amount: number;
  }>;
  subtotal: number;
  tax: number;
  total: number;
}

export interface ReceiptData {
  receiptNumber: string;
  storeName: string;
  storeAddress: string;
  date: string;
  items: Array<{
    name: string;
    price: number;
  }>;
  total: number;
}

export interface CertificateData {
  participantName: string;
  courseName: string;
  completionDate: string;
  certificateNumber: string;
}

export interface ReportData {
  reportNumber: string;
  title: string;
  period: string;
  generatedDate: string;
  metrics: Array<{
    label: string;
    value: string | number;
  }>;
  summary: string;
}

export interface LetterData {
  letterNumber: string;
  date: string;
  recipientName: string;
  recipientAddress: string;
  subject: string;
  body: string;
  senderName: string;
  senderTitle: string;
}

export const templates = {
  invoice: (data: InvoiceData) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Arial', sans-serif;
      padding: 40px;
      color: #333;
    }
    .header {
      display: flex;
      justify-content: space-between;
      border-bottom: 3px solid #0066cc;
      padding-bottom: 20px;
      margin-bottom: 40px;
    }
    .header h1 {
      color: #0066cc;
      font-size: 36px;
    }
    .company-info {
      text-align: right;
      color: #666;
    }
    .customer-info {
      margin-bottom: 30px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
    }
    th {
      background: #f5f5f5;
      padding: 12px;
      text-align: left;
      border-bottom: 2px solid #ddd;
    }
    td {
      padding: 12px;
      border-bottom: 1px solid #eee;
    }
    .total-section {
      margin-top: 30px;
      text-align: right;
    }
    .total-row {
      display: flex;
      justify-content: flex-end;
      padding: 8px 0;
    }
    .total-label {
      width: 150px;
      text-align: right;
      padding-right: 20px;
    }
    .grand-total {
      font-size: 24px;
      color: #0066cc;
      font-weight: bold;
      border-top: 2px solid #0066cc;
      margin-top: 10px;
      padding-top: 10px;
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <h1>INVOICE</h1>
    </div>
    <div class="company-info">
      <p><strong>Invoice #${data.invoiceNumber}</strong></p>
      <p>Date: ${data.date}</p>
    </div>
  </div>

  <div class="customer-info">
    <p><strong>Bill To:</strong></p>
    <p>${data.customerName}</p>
    <p>${data.customerAddress}</p>
  </div>

  <table>
    <thead>
      <tr>
        <th>Description</th>
        <th style="text-align: center;">Quantity</th>
        <th style="text-align: right;">Price</th>
        <th style="text-align: right;">Amount</th>
      </tr>
    </thead>
    <tbody>
      ${data.items
        .map(
          (item) => `
        <tr>
          <td>${item.description}</td>
          <td style="text-align: center;">${item.quantity}</td>
          <td style="text-align: right;">$${item.price.toFixed(2)}</td>
          <td style="text-align: right;">$${item.amount.toFixed(2)}</td>
        </tr>
      `
        )
        .join("")}
    </tbody>
  </table>

  <div class="total-section">
    <div class="total-row">
      <div class="total-label">Subtotal:</div>
      <div style="width: 100px; text-align: right;">$${data.subtotal.toFixed(
        2
      )}</div>
    </div>
    <div class="total-row">
      <div class="total-label">Tax (${(
        (data.tax / data.subtotal) *
        100
      ).toFixed(0)}%):</div>
      <div style="width: 100px; text-align: right;">$${data.tax.toFixed(
        2
      )}</div>
    </div>
    <div class="total-row grand-total">
      <div class="total-label">Total:</div>
      <div style="width: 100px; text-align: right;">$${data.total.toFixed(
        2
      )}</div>
    </div>
  </div>

  <p style="margin-top: 40px; color: #666; font-size: 12px;">
    Thank you for your business!
  </p>
</body>
</html>
  `,

  receipt: (data: ReceiptData) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: 'Courier New', monospace;
      padding: 20px;
      max-width: 400px;
      margin: 0 auto;
    }
    .header {
      text-align: center;
      border-bottom: 2px dashed #000;
      padding-bottom: 10px;
      margin-bottom: 20px;
    }
    .receipt-number {
      font-size: 18px;
      font-weight: bold;
      margin: 10px 0;
    }
    .item-row {
      display: flex;
      justify-content: space-between;
      padding: 5px 0;
      border-bottom: 1px dotted #ccc;
    }
    .total-row {
      font-size: 20px;
      font-weight: bold;
      margin-top: 10px;
      padding-top: 10px;
      border-top: 2px solid #000;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="header">
    <h2>${data.storeName}</h2>
    <p>${data.storeAddress}</p>
  </div>

  <div class="receipt-number">Receipt #${data.receiptNumber}</div>
  <p>Date: ${data.date}</p>

  <div style="margin: 20px 0;">
    ${data.items
      .map(
        (item) => `
      <div class="item-row">
        <span>${item.name}</span>
        <span>$${item.price.toFixed(2)}</span>
      </div>
    `
      )
      .join("")}
  </div>

  <div class="total-row">
    <span>TOTAL:</span>
    <span>$${data.total.toFixed(2)}</span>
  </div>

  <p style="text-align: center; margin-top: 20px;">
    Thank you for your purchase!<br>
    Please come again!
  </p>
</body>
</html>
  `,

  certificate: (data: CertificateData) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: 'Georgia', serif;
      padding: 60px;
      text-align: center;
    }
    .border {
      border: 10px double #0066cc;
      padding: 40px;
      min-height: 600px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    h1 {
      font-size: 48px;
      color: #0066cc;
      margin-bottom: 30px;
      text-transform: uppercase;
      letter-spacing: 3px;
    }
    .subtitle {
      font-size: 24px;
      margin-bottom: 40px;
      color: #666;
    }
    .recipient {
      font-size: 36px;
      font-weight: bold;
      margin: 30px 0;
      color: #000;
      border-bottom: 2px solid #333;
      padding-bottom: 10px;
      display: inline-block;
    }
    .description {
      font-size: 18px;
      line-height: 1.8;
      margin: 30px 0;
    }
    .certificate-number {
      margin-top: 40px;
      font-size: 14px;
      color: #999;
    }
  </style>
</head>
<body>
  <div class="border">
    <h1>Certificate of Achievement</h1>
    <div class="subtitle">This is to certify that</div>
    <div class="recipient">${data.participantName}</div>
    <div class="description">
      Has successfully completed<br>
      <strong>${data.courseName}</strong><br>
      and demonstrated exceptional skills and dedication
    </div>
    <p style="margin-top: 40px; font-size: 16px;">
      <strong>Date of Completion:</strong> ${data.completionDate}
    </p>
    <div class="certificate-number">
      Certificate No: ${data.certificateNumber}
    </div>
  </div>
</body>
</html>
  `,

  report: (data: ReportData) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: 'Arial', sans-serif;
      padding: 40px;
      line-height: 1.6;
    }
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      margin: -40px -40px 30px -40px;
    }
    h1 {
      margin: 0 0 10px 0;
      font-size: 32px;
    }
    .metadata {
      display: flex;
      justify-content: space-between;
      margin-bottom: 20px;
      padding: 15px;
      background: #f5f5f5;
      border-radius: 5px;
    }
    .section {
      margin-bottom: 30px;
    }
    .section h2 {
      color: #667eea;
      border-bottom: 2px solid #667eea;
      padding-bottom: 10px;
      margin-bottom: 15px;
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
      margin: 20px 0;
    }
    .stat-box {
      background: #f8f8f8;
      padding: 20px;
      border-radius: 8px;
      text-align: center;
      border: 1px solid #e0e0e0;
    }
    .stat-value {
      font-size: 28px;
      font-weight: bold;
      color: #667eea;
      margin-bottom: 5px;
    }
    .stat-label {
      font-size: 14px;
      color: #666;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${data.title}</h1>
    <p style="margin: 0;">Report #${data.reportNumber}</p>
  </div>

  <div class="metadata">
    <div><strong>Period:</strong> ${data.period}</div>
    <div><strong>Generated:</strong> ${data.generatedDate}</div>
  </div>

  <div class="section">
    <h2>Executive Summary</h2>
    <p>${data.summary}</p>
  </div>

  <div class="section">
    <h2>Key Metrics</h2>
    <div class="stats">
      ${data.metrics
        .map(
          (metric) => `
        <div class="stat-box">
          <div class="stat-value">${metric.value}</div>
          <div class="stat-label">${metric.label}</div>
        </div>
      `
        )
        .join("")}
    </div>
  </div>
</body>
</html>
  `,

  letter: (data: LetterData) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: 'Times New Roman', serif;
      padding: 60px;
      line-height: 1.8;
    }
    .letterhead {
      text-align: center;
      border-bottom: 2px solid #333;
      padding-bottom: 20px;
      margin-bottom: 40px;
    }
    .date {
      text-align: right;
      margin-bottom: 30px;
    }
    .recipient {
      margin-bottom: 30px;
    }
    .subject {
      font-weight: bold;
      margin: 30px 0;
      text-decoration: underline;
    }
    .body {
      text-align: justify;
      margin-bottom: 40px;
      white-space: pre-line;
    }
    .signature {
      margin-top: 60px;
    }
    .reference {
      font-size: 12px;
      color: #666;
      margin-top: 40px;
      border-top: 1px solid #ddd;
      padding-top: 20px;
    }
  </style>
</head>
<body>
  <div class="letterhead">
    <h2>OFFICIAL CORRESPONDENCE</h2>
    <p>Corporate Headquarters</p>
  </div>

  <div class="date">${data.date}</div>

  <div class="recipient">
    ${data.recipientName}<br>
    ${data.recipientAddress}
  </div>

  <div class="subject">
    Re: ${data.subject}
  </div>

  <div class="body">
    ${data.body}
  </div>

  <div class="signature">
    <p>
      Sincerely,<br><br><br>
      <strong>${data.senderName}</strong><br>
      ${data.senderTitle}
    </p>
  </div>

  <div class="reference">
    Reference: ${data.letterNumber}
  </div>
</body>
</html>
  `,
};
