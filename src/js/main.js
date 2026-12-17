// ============================================================================
// ATELIER NOUR — Main Entry Point
// Initializes all UI components
// ============================================================================

import { Nav } from './components/Nav.js';
import { ScrollReveal } from './components/ScrollReveal.js';
import { Carousel } from './components/Carousel.js';
import { Lightbox } from './components/Lightbox.js';
import { PortfolioFilter } from './components/PortfolioFilter.js';
import { BeforeAfterSlider } from './components/BeforeAfterSlider.js';
import { PriceEstimator } from './components/PriceEstimator.js';
import { BookingCalendar } from './components/BookingCalendar.js';
import { ContactForm } from './components/ContactForm.js';

document.addEventListener('DOMContentLoaded', () => {
  // Navigation (sticky, mobile menu, active states)
  new Nav();

  // Scroll reveal animations
  new ScrollReveal();

  // Testimonial carousel (home page)
  new Carousel();

  // Image lightbox (portfolio / case study)
  new Lightbox();

  // Portfolio category filter (portfolio page)
  new PortfolioFilter();

  // Before/After slider (case study page)
  new BeforeAfterSlider();

  // Price estimator (services page)
  new PriceEstimator();

  // Booking calendar & flow (booking page)
  new BookingCalendar();

  // Contact form validation (contact page)
  new ContactForm();
});
