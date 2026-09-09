export const EMAIL = "leon.wenke@lyniqmedia.com";
export const PHONE_DISPLAY = "+49 (0) 1517 5007219";
export const PHONE_HREF = "tel:+4915175007219";
export const LOCATION = "Holtland, Ostfriesland";
export const WHATSAPP_HREF = "https://wa.me/4915175007219";

export const BOOKING_EMAIL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Fachgespräch mit LYNIQ",
)}&body=${encodeURIComponent(
  "Hallo Leon,\n\nich würde gerne ein Fachgespräch mit LYNIQ vereinbaren.\n\nBeste Grüße\n",
)}`;

export const BOOKING_WHATSAPP_HREF = `${WHATSAPP_HREF}?text=${encodeURIComponent(
  "Hallo Leon, ich würde gerne ein Fachgespräch mit LYNIQ vereinbaren.",
)}`;
