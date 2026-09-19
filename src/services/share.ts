/**
 * Share ticket on WhatsApp
 */
export function shareOnWhatsApp(passId: string, name: string, category: string): void {
  const text = encodeURIComponent(
    `🪔 I just reserved my pass for GarbaVerse 2026!\n\n` +
    `Name: ${name}\n` +
    `Pass Type: ${category}\n` +
    `Pass ID: ${passId}\n` +
    `Date: October 2, 2026 · 6:00 PM\n` +
    `Venue: Festival Grounds, City Centre\n\n` +
    `Dance • Celebrate • Shine\n\n` +
    `Get your pass now: ${window.location.href}`
  );
  window.open(`https://wa.me/?text=${text}`, '_blank');
}

/**
 * Copy registration link to clipboard
 */
export async function copyLink(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(window.location.href);
    return true;
  } catch {
    // Fallback
    const input = document.createElement('input');
    input.value = window.location.href;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    return true;
  }
}

/**
 * Native Web Share API (mobile)
 */
export async function nativeShare(passId: string): Promise<boolean> {
  if (!navigator.share) return false;
  try {
    await navigator.share({
      title: 'GarbaVerse — My Pass',
      text: `I just reserved my Garba pass! Pass ID: ${passId} · October 2, 2026`,
      url: window.location.href,
    });
    return true;
  } catch {
    return false;
  }
}
