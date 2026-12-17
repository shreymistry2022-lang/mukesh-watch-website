export const SITE_CONFIG = {
  name: "Mukesh Watch",
  subtitle: "WATCH REPAIR & SALES",
  category: "Watch Repairing & Watch Sales",
  phoneDisplay: "+91 9574563880",
  phoneHref: "tel:+919574563880",
  whatsappNumber: "919574563880",
  whatsappHref: "https://wa.me/919574563880",
  whatsappPhotoHref:
    "https://wa.me/919574563880?text=Hello%20Mukesh%20Watch%2C%20I%20would%20like%20to%20enquire%20about%20watch%20repair.%20I%20can%20share%20photos%20of%20my%20watch.",
  address: {
    line1: "Shop No.-5, Krishnadham Apartment,",
    line2: "Pratham Char-Rasta, Makrand Desai Road,",
    line3: "Gotri, Vadodara, Gujarat - 390007, India.",
    streetAddress:
      "Shop No.-5, Krishnadham Apartment, Pratham Char-Rasta, Makrand Desai Road, Gotri",
    city: "Vadodara",
    state: "Gujarat",
    postalCode: "390007",
    country: "IN",
    full: "Shop No.-5, Krishnadham Apartment, Pratham Char-Rasta, Makrand Desai Road, Gotri, Vadodara, Gujarat - 390007, India",
  },
  mapsQuery:
    "Mukesh Watch, Shop No.-5, Krishnadham Apartment, Pratham Char-Rasta, Makrand Desai Road, Gotri, Vadodara, Gujarat 390007",
  get mapsDirectionsUrl() {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.mapsQuery)}`;
  },
  get mapsEmbedUrl() {
    return `https://maps.google.com/maps?q=${encodeURIComponent(this.mapsQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  },
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.mukeshwatch.in"
  ).replace(/\/+$/, ""),
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Watch Repair", href: "/watch-repair-vadodara/" },
  { label: "Mechanical Repair", href: "/mechanical-watch-repair-vadodara/" },
  { label: "Servicing", href: "/watch-servicing-vadodara/" },
  { label: "Watch Sales", href: "/watch-shop-vadodara/" },
  { label: "Restorations", href: "/watch-restoration-vadodara/" },
  { label: "About", href: "/about-us/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Watch Repair", href: "/watch-repair-vadodara/" },
  { label: "Mechanical Watch Repair", href: "/mechanical-watch-repair-vadodara/" },
  { label: "Watch Servicing", href: "/watch-servicing-vadodara/" },
  { label: "Watch Sales", href: "/watch-shop-vadodara/" },
  { label: "Watch Restoration", href: "/watch-restoration-vadodara/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Contact", href: "/contact/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Blog", href: "/blog/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
] as const;
