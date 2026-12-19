// ============================================================================
// MUPLTEC — Main Entry Point
// Initializes the UI components that are actually present on the pages
// ============================================================================

import { Nav } from './components/Nav.js';
import { ScrollReveal } from './components/ScrollReveal.js';
import { Lightbox } from './components/Lightbox.js';
import { PortfolioFilter } from './components/PortfolioFilter.js';
import { BeforeAfterSlider } from './components/BeforeAfterSlider.js';
import { ContactForm } from './components/ContactForm.js';
import { BookingForm } from './components/BookingForm.js';
import { WhatsAppButton } from './components/WhatsAppButton.js';
import { LangSwitcher } from './components/LangSwitcher.js';
import { HeroSlider } from './components/HeroSlider.js';
import { Tracking } from './components/Tracking.js';

document.addEventListener('DOMContentLoaded', () => {
  // Language switcher (EN / AR) — runs first so dir/lang are set
  new LangSwitcher();

  // Privacy-safe CTA click tracking (dataLayer / gtag / Meta pixel if present)
  new Tracking();

  // Hero slider (home page)
  new HeroSlider();

  // Navigation (sticky, mobile menu, active states)
  new Nav();

  // Scroll reveal animations
  new ScrollReveal();

  // Image lightbox (portfolio / case study)
  new Lightbox();

  // Portfolio category filter (portfolio page)
  new PortfolioFilter();

  // Before/After slider (case study page)
  new BeforeAfterSlider();

  // Contact form validation (contact page)
  new ContactForm();

  // Appointment booking form — sends the request via WhatsApp (booking page)
  new BookingForm();

  // Floating WhatsApp chat button (every page)
  new WhatsAppButton();
});
