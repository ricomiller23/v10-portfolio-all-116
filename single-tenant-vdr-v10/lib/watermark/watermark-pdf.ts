import { PDFDocument, rgb, degrees, StandardFonts } from 'pdf-lib';

export interface WatermarkOptions {
  userEmail: string;
  ipAddress: string;
  timestamp?: string;
  customTemplate?: string;
}

/**
 * Creates a clean placeholder PDF document with institutional deal styling
 * if no raw PDF bytes exist for a mock/demo document.
 */
export async function createInstitutionalDemoPdf(title: string, subtitle: string, contentLines: string[]): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  
  const page = pdfDoc.addPage([612, 792]); // Standard US Letter
  const { width, height } = page.getSize();

  // Draw Header Bar
  page.drawRectangle({
    x: 40,
    y: height - 60,
    width: width - 80,
    height: 3,
    color: rgb(0.08, 0.16, 0.32), // Navy institutional
  });

  page.drawText(title.toUpperCase(), {
    x: 40,
    y: height - 50,
    size: 14,
    font: boldFont,
    color: rgb(0.08, 0.16, 0.32),
  });

  page.drawText(subtitle, {
    x: 40,
    y: height - 75,
    size: 10,
    font: font,
    color: rgb(0.4, 0.45, 0.5),
  });

  let currentY = height - 120;

  for (const line of contentLines) {
    if (line.startsWith('## ')) {
      currentY -= 15;
      page.drawText(line.replace('## ', ''), {
        x: 40,
        y: currentY,
        size: 12,
        font: boldFont,
        color: rgb(0.12, 0.2, 0.35),
      });
      currentY -= 18;
    } else if (line.startsWith('- ')) {
      page.drawText('•', {
        x: 50,
        y: currentY,
        size: 10,
        font: boldFont,
        color: rgb(0.2, 0.2, 0.2),
      });
      page.drawText(line.replace('- ', ''), {
        x: 65,
        y: currentY,
        size: 10,
        font: font,
        color: rgb(0.2, 0.2, 0.2),
      });
      currentY -= 15;
    } else if (line.trim() === '') {
      currentY -= 10;
    } else {
      page.drawText(line, {
        x: 40,
        y: currentY,
        size: 10,
        font: font,
        color: rgb(0.25, 0.25, 0.25),
      });
      currentY -= 14;
    }
  }

  // Draw Footer Bar
  page.drawRectangle({
    x: 40,
    y: 50,
    width: width - 80,
    height: 1,
    color: rgb(0.8, 0.85, 0.9),
  });

  page.drawText('CONFIDENTIAL • PROJECT CLIFF VDR • STRICTLY PRIVATE & PRIVILEGED', {
    x: 40,
    y: 38,
    size: 8,
    font: font,
    color: rgb(0.5, 0.55, 0.6),
  });

  return await pdfDoc.save();
}

/**
 * Server-burns dynamic watermarks directly into the PDF byte stream.
 * Prevents client-side CSS inspection bypasses.
 */
export async function burnWatermark(
  pdfBytes: Uint8Array | ArrayBuffer,
  options: WatermarkOptions
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.load(pdfBytes);
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const pages = pdfDoc.getPages();
  const timestamp = options.timestamp || new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
  
  const watermarkText = (options.customTemplate || 'CONFIDENTIAL • {email} • {timestamp} • {ip}')
    .replace('{email}', options.userEmail)
    .replace('{timestamp}', timestamp)
    .replace('{ip}', options.ipAddress);

  const headerNotice = `AUTHORIZED REVIEW COPY: ${options.userEmail} (${options.ipAddress}) • ${timestamp}`;

  for (const page of pages) {
    const { width, height } = page.getSize();

    // 1. Top and Bottom Security Notice Bands
    page.drawText(headerNotice, {
      x: 30,
      y: height - 20,
      size: 7,
      font: regularFont,
      color: rgb(0.65, 0.2, 0.2), // Alert Crimson
      opacity: 0.75,
    });

    page.drawText(headerNotice, {
      x: 30,
      y: 15,
      size: 7,
      font: regularFont,
      color: rgb(0.65, 0.2, 0.2),
      opacity: 0.75,
    });

    // 2. Large Diagonal Center Watermark
    const textSize = Math.min(width, height) / 22;
    page.drawText(watermarkText, {
      x: width * 0.12,
      y: height * 0.35,
      size: textSize,
      font: font,
      color: rgb(0.72, 0.12, 0.12), // Red tinted for deterrence
      rotate: degrees(45),
      opacity: 0.22, // Visible on dark & light text without obscuring legibility
    });

    // 3. Second Offset Diagonal Watermark for full coverage
    page.drawText(watermarkText, {
      x: width * 0.12,
      y: height * 0.65,
      size: textSize,
      font: font,
      color: rgb(0.5, 0.5, 0.5),
      rotate: degrees(45),
      opacity: 0.18,
    });
  }

  return await pdfDoc.save();
}
