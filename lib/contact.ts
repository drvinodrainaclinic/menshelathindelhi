// Client-safe contact constants (no DB imports) used by CTAs across the site.
export const PHONE_DISPLAY = "+91 98716 05858";
export const PHONE_TEL = "tel:+919871605858";
export const PHONE_ALT_DISPLAY = "+91 76878 78787";
export const PHONE_ALT_TEL = "tel:+917687878787";
export const WHATSAPP_NUMBER = "919871605858";

export function whatsappLink(message = "Hello Doctor, I would like to book a confidential consultation.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Dr. Vinod Raina Clinic, E-34 Ekta Apartment, Saket, New Delhi 110017");

export const ADDRESS_SHORT = "E-34, Ekta Apartment, Saket, near Malviya Nagar Metro, New Delhi 110017";
export const HOURS_SHORT = "Mon–Sat 10 AM–7 PM · Sun 12–3 PM";

// Official social profiles — used in footer, menus and schema.org sameAs
export const INSTAGRAM_URL = "https://www.instagram.com/rainadrvinod/";
export const YOUTUBE_URL = "https://www.youtube.com/@drvinodbhartiraina";
export const SOCIAL_PROFILES = [YOUTUBE_URL, INSTAGRAM_URL];
