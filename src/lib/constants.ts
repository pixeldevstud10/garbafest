import type { FAQItem, GalleryItem, NavLink, PassTier, TimelineEvent } from '../types';

// =====================================================
// GarbaVerse 2026 — Event Constants
// =====================================================

// Core event details
export const EVENT = {
  name: 'GarbaVerse',
  fullName: 'GarbaVerse 2026',
  tagline: 'Dance • Celebrate • Shine',
  subtitle: 'The Grandest Garba & Dandiya Night of 2026',
  organizedBy: 'Garba Fest 2026',
  hostedBy: ['Garba Fest 2026'],
  date: 'Friday, October 2, 2026',
  dateISO: '2026-10-02T18:00:00+05:30',
  endDateISO: '2026-10-02T23:59:00+05:30',
  time: '6:00 PM',
  endTime: '11:59 PM',
  venue: 'Festival Grounds',
  venueFull: 'Main Festival Grounds, City Centre',
  address: 'Open Air Venue, City Centre',
  totalCapacity: 500,
} as const;

// Navigation links
export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home', id: 'nav-home' },
  { label: 'About', href: '#about', id: 'nav-about' },
  { label: 'Pass Types', href: '#passes', id: 'nav-passes' },
  { label: 'Gallery', href: '#gallery', id: 'nav-gallery' },
  { label: 'Schedule', href: '#schedule', id: 'nav-schedule' },
  { label: 'Venue', href: '#venue', id: 'nav-venue' },
  { label: 'FAQ', href: '#faq', id: 'nav-faq' },
];

// FAQ items
export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Who can attend GarbaVerse 2026?',
    answer:
      'GarbaVerse 2026 is open to everyone! Whether you are a seasoned Garba dancer or a first-timer, all ages and skill levels are welcome. Come celebrate the spirit of Navratri!',
  },
  {
    question: 'What are the pass types and prices?',
    answer:
      'We offer three pass types: Solo Dancer Pass (₹199), Dandiya Couple Pass (₹349 for 2 people), and Group Raas Pass (₹799 for up to 5 people). Students may enjoy special discounts at the registration desk.',
  },
  {
    question: 'How does the Cash-at-Desk payment work?',
    answer:
      'After registering online, you will receive a unique Cash Token (e.g., GARBA-2026-8492). Visit the registration desk before or on the event day with your Cash Token, pay in cash, and receive your verified Garba ID Pass.',
  },
  {
    question: 'Will Dandiya sticks be provided?',
    answer:
      'Yes! Complimentary Dandiya sticks are available for rent at Counter B for ₹50 deposit (refundable upon return). LED Dandiya sticks are also available for purchase at the merchandise counter.',
  },
  {
    question: 'What should I wear?',
    answer:
      'Traditional Indian festive attire is encouraged and celebrated! Chaniya Choli, Lehenga, Kurta-Pyjama, or any traditional Navratri outfit is perfect. The Best Dressed competition will reward the most stunning outfits!',
  },
  {
    question: 'Can I transfer my pass to someone else?',
    answer:
      'No. Passes are non-transferable and linked to the registered attendee\'s name and contact. Your QR code will be verified at the gate against your ID.',
  },
  {
    question: 'Is there food available at the event?',
    answer:
      'Absolutely! A Traditional Food Court will serve authentic Gujarati and Indian festive snacks and meals including Dhokla, Fafda, Thepla, Undhiyu, and more. Vegetarian options available.',
  },
  {
    question: 'What time should I arrive?',
    answer:
      'Gates open at 5:30 PM. We recommend arriving by 6:00 PM for the grand Aarti ceremony that kicks off the evening. The main Garba and Dandiya rounds begin at 7:00 PM.',
  },
];

// Schedule / Timeline
export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    time: '5:30 PM',
    title: 'Gates Open',
    description: 'Registration desk active. Collect your Dandiya sticks from Counter B.',
    icon: '🚪',
  },
  {
    time: '6:00 PM',
    title: 'Grand Aarti Ceremony',
    description: 'Maha Aarti begins. Join together in devotion as we invoke the blessings of Maa Durga.',
    icon: '🪔',
  },
  {
    time: '7:00 PM',
    title: 'Garba Round 1',
    description: 'Traditional Garba circles begin! Live Dhol beats set the festive mood.',
    icon: '💃',
  },
  {
    time: '8:30 PM',
    title: 'Dandiya Raas',
    description: 'The iconic Dandiya Raas competition begins. Showcase your footwork and energy!',
    icon: '🥢',
  },
  {
    time: '9:30 PM',
    title: 'Best Dressed Contest',
    description: 'Judges announce shortlisted contestants. Audience voting opens for Garba King & Queen.',
    icon: '👑',
  },
  {
    time: '10:00 PM',
    title: 'DJ Raas Night',
    description: 'High-energy fusion DJ set blending traditional Garba beats with modern remixes.',
    icon: '🎧',
  },
  {
    time: '11:00 PM',
    title: 'Grand Finale',
    description: 'Winners announced, prize distribution, and the grand closing ceremony.',
    icon: '🎊',
  },
];

// Pass Tiers / Pricing
export const PASS_TIERS: PassTier[] = [
  {
    id: 'Solo Dancer Pass',
    name: 'Solo Dancer Pass',
    price: 199,
    priceLabel: '₹199',
    description: 'Perfect for individual attendees ready to dance the night away.',
    features: [
      'Full night entry (6 PM – Midnight)',
      'Garba & Dandiya participation',
      'Best Dressed contest entry',
      'Traditional Food Court access',
      'Complimentary Dandiya stick rental',
    ],
    color: 'saffron',
    badge: 'Popular',
  },
  {
    id: 'Dandiya Couple Pass',
    name: 'Dandiya Couple Pass',
    price: 349,
    priceLabel: '₹349',
    description: 'For two dancers — celebrate together and compete in the couple events!',
    features: [
      'Full night entry for 2 people',
      'Couple Dandiya competition eligibility',
      'Best Dressed (Couple) contest entry',
      'Priority seating near the dance floor',
      'Traditional Food Court access for 2',
      'Complimentary Dandiya sticks (pair)',
    ],
    color: 'rani',
    badge: 'Best Value',
  },
  {
    id: 'Group Raas Pass',
    name: 'Group Raas Pass',
    price: 799,
    priceLabel: '₹799',
    description: 'Celebrate with your squad! Up to 5 people, with exclusive group perks.',
    features: [
      'Full night entry for up to 5 people',
      'Group Raas competition eligibility',
      'Reserved table for the group',
      'Traditional Food Court access for 5',
      'Complimentary Dandiya sticks (set of 5)',
      'Group photo with the event banner',
    ],
    color: 'teal',
    maxGroup: 5,
  },
];

// Gallery items (using Unsplash festive/Indian festival images)
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1604537372136-89b3dae196e3?w=800&q=80',
    alt: 'Garba dancers in circle',
    category: 'garba-2025',
    year: '2025',
    caption: 'Garba Raas Night 2025 — A thousand feet moving as one',
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80',
    alt: 'Dandiya sticks performance',
    category: 'dj-night',
    year: '2025',
    caption: 'DJ Fusion Night — Traditional meets modern',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1583195764036-46f71b5e1ab5?w=800&q=80',
    alt: 'Traditional Chaniya Choli',
    category: 'best-dressed',
    year: '2024',
    caption: 'Best Dressed 2024 Winner — Stunning traditional Chaniya Choli',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=800&q=80',
    alt: 'Aarti ceremony with diyas',
    category: 'aarti',
    year: '2025',
    caption: 'Maha Aarti — A moment of collective devotion',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1613578723025-5c16873a3d5f?w=800&q=80',
    alt: 'Festival lights and decorations',
    category: 'garba-2025',
    year: '2025',
    caption: 'Festive setup — Marigold decorations in full glory',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1564806751399-d8d6b6e4a2a3?w=800&q=80',
    alt: 'Colorful Garba outfits',
    category: 'best-dressed',
    year: '2024',
    caption: 'Best Traditional Outfit 2024 — A riot of colors',
  },
  {
    id: 'g7',
    src: 'https://images.unsplash.com/photo-1599484929478-5cbba7bec79f?w=800&q=80',
    alt: 'DJ performance at night',
    category: 'dj-night',
    year: '2024',
    caption: 'DJ Raas Night 2024 — The crowd was electric',
  },
  {
    id: 'g8',
    src: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
    alt: 'Diya decorations at Navratri',
    category: 'aarti',
    year: '2024',
    caption: 'Diya ceremony — Hundreds of lights illuminating the evening',
  },
  {
    id: 'g9',
    src: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=800&q=80',
    alt: 'Group Garba dance performance',
    category: 'garba-2025',
    year: '2025',
    caption: 'The grand Garba circle — Over 300 dancers in sync',
  },
];

// Color palette (for JS use)
export const COLORS = {
  saffron: '#FF7A00',
  orange: '#FFA500',
  rani: '#E11D48',
  raniLight: '#FF2E93',
  teal: '#0E7490',
  gold: '#F59E0B',
  goldLight: '#FBBF24',
  dark: '#060B18',
  cream: '#FFF8F0',
} as const;

// Mock participants for admin demo
export const MOCK_PARTICIPANTS = [
  {
    id: '1',
    passId: 'DV-GARBA-0921',
    cashToken: 'GARBA-2026-0921',
    name: 'Priya Sharma',
    contact: '9876543210',
    college: 'Delhi University',
    passCategory: 'Solo Dancer Pass' as const,
    paymentStatus: 'VERIFIED' as const,
    attendance: 'NOT_ARRIVED' as const,
    checkedInAt: null,
    checkedOutAt: null,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: '2',
    passId: 'DV-GARBA-0347',
    cashToken: 'GARBA-2026-0347',
    name: 'Rahul & Neha Gupta',
    contact: '9988776655',
    college: 'IIT Bombay',
    passCategory: 'Dandiya Couple Pass' as const,
    paymentStatus: 'PENDING_CASH' as const,
    attendance: 'NOT_ARRIVED' as const,
    checkedInAt: null,
    checkedOutAt: null,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '3',
    passId: 'DV-GARBA-0512',
    cashToken: 'GARBA-2026-0512',
    name: 'Anjali Patel',
    contact: '8877665544',
    college: 'NMIMS Mumbai',
    passCategory: 'Solo Dancer Pass' as const,
    paymentStatus: 'VERIFIED' as const,
    attendance: 'CHECKED_IN' as const,
    checkedInAt: new Date().toISOString(),
    checkedOutAt: null,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: '4',
    passId: 'DV-GARBA-0789',
    cashToken: 'GARBA-2026-0789',
    name: 'Raj & Friends Group',
    contact: '7766554433',
    college: 'Symbiosis Pune',
    passCategory: 'Group Raas Pass' as const,
    paymentStatus: 'PENDING_CASH' as const,
    attendance: 'NOT_ARRIVED' as const,
    checkedInAt: null,
    checkedOutAt: null,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '5',
    passId: 'DV-GARBA-1024',
    cashToken: 'GARBA-2026-1024',
    name: 'Divya Mehta',
    contact: '6655443322',
    college: 'Kirori Mal College',
    passCategory: 'Solo Dancer Pass' as const,
    paymentStatus: 'VERIFIED' as const,
    attendance: 'CHECKED_OUT' as const,
    checkedInAt: new Date(Date.now() - 7200000).toISOString(),
    checkedOutAt: new Date(Date.now() - 3600000).toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
];
