import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';
import type { TicketData } from '../types';

/**
 * Downloads the ticket element as a PNG image
 */
export async function downloadTicketAsPNG(
  element: HTMLElement,
  fileName: string = 'GarbaVerse-Pass'
): Promise<void> {
  const dataUrl = await toPng(element, {
    quality: 1,
    pixelRatio: 3,
    backgroundColor: '#060B18', // Garba dark bg
    style: {
      transform: 'none',
      borderRadius: '16px',
    },
  });

  const link = document.createElement('a');
  link.download = `${fileName}.png`;
  link.href = dataUrl;
  link.click();
}

/**
 * Downloads the ticket element as a PDF
 */
export async function downloadTicketAsPDF(
  element: HTMLElement,
  ticket: TicketData
): Promise<void> {
  const dataUrl = await toPng(element, {
    quality: 1,
    pixelRatio: 3,
    backgroundColor: '#060B18',
    style: {
      transform: 'none',
      borderRadius: '16px',
    },
  });

  const img = new Image();
  img.src = dataUrl;

  await new Promise<void>((resolve) => {
    img.onload = () => resolve();
  });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // Ticket dimensions (keep aspect ratio)
  // Our new vertical badge is taller
  const ticketWidth = 100; // slightly narrower on PDF
  const ticketHeight = (img.height / img.width) * ticketWidth;
  const x = (pageWidth - ticketWidth) / 2;
  const y = (pageHeight - ticketHeight) / 2;

  // Background
  pdf.setFillColor(6, 11, 24); // #060B18
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');

  // Ticket image
  pdf.addImage(dataUrl, 'PNG', x, y, ticketWidth, ticketHeight, undefined, 'FAST');

  // Footer
  pdf.setFontSize(8);
  pdf.setTextColor(150, 150, 150);
  pdf.text(
    `GarbaVerse 2026 · Pass ID: ${ticket.passId} · ${ticket.paymentStatus}`,
    pageWidth / 2,
    pageHeight - 10,
    { align: 'center' }
  );

  pdf.save(`GarbaVerse-Pass-${ticket.passId}.pdf`);
}
