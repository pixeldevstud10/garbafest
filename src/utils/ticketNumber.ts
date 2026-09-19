// =====================================================
// GarbaVerse 2026 — Ticket/Pass Number Generator
// =====================================================

/**
 * Generates a unique Pass ID in format: DV-GARBA-XXXX
 * where XXXX is a 4-digit zero-padded number
 */
export function generatePassId(): string {
  const num = Math.floor(1000 + Math.random() * 8999);
  return `DV-GARBA-${num}`;
}

/**
 * Generates a unique Cash Token in format: GARBA-2026-XXXX
 * This is shown to the user to use at the cash desk
 */
export function generateCashToken(): string {
  const num = Math.floor(1000 + Math.random() * 8999);
  return `GARBA-2026-${num}`;
}

/**
 * Legacy alias — kept for any components still using ticketNumber
 */
export function generateTicketNumber(): string {
  return generatePassId();
}
