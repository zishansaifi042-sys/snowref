/**
 * Snow Ref — Central Business & Integration Configuration
 * Edit these sample values with your actual phone, WhatsApp, email, address,
 * and optional Formspree / Google Apps Script webhook endpoint.
 */
export const BUSINESS_CONFIG = {
  brand: {
    name: "Snow Ref",
    tagline: "Aapke AC ka Dost!",
    establishedYear: "1995",
    phoneDisplay: "+91 9828086693",
    phoneHref: "+919828086693",
    whatsappNumber: "919828086693", // Country code + digits only, no '+'
    email: "snow.ref07@gmail.com",
    city: "Jaipur",
    address: "489, Kishan Pol Bazar, Jaipur",
    serviceHours: "Mon – Sun: 8:00 AM – 10:00 PM",
    emergencyBadge: "24×7 Night & Weekend Emergency Support",
    ratingText: "4.9",
    reviewCount: "520+ Verified Customers",
    warrantyNote: "Serving Since 1995 • Up to 90-Day Service Warranty"
  },
  webhook: {
    /**
     * Optional remote endpoint (Formspree, Web3Forms, or Google Apps Script URL)
     * so submitted queries sync to email/spreadsheets in addition to browser storage.
     */
    endpointUrl: "",
    method: "POST"
  },
  storageKeys: {
    cart: "snowref_cart_v1",
    leads: "snowref_leads_v1",
    usedAcOverrides: "snowref_used_ac_overrides_v1"
  }
};
