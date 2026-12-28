// Primary navigation, shared by Navbar and Footer.
//
// Every href below resolves to a real page. Nothing points at "#": a link
// that goes nowhere reads as carelessness, and four of them in a footer
// undermines a site whose entire argument is about standards.

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Ventures", href: "/ventures" },
  { label: "Words on Marble", href: "/words-on-marble" },
  { label: "Insights", href: "/insights" },
  { label: "Media", href: "/media" },
  { label: "Contact", href: "/contact" },
];

// Footer link columns. Every destination appears once.
export const footerColumns = [
  {
    heading: "Explore",
    links: [
      { label: "About", href: "/about" },
      { label: "Insights", href: "/insights" },
      { label: "Words on Marble", href: "/words-on-marble" },
      { label: "Now", href: "/now" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Work",
    links: [
      { label: "Ventures", href: "/ventures" },
      { label: "BitLayerX Technologies", href: "/ventures/bitlayerx" },
      { label: "Engineering Practice", href: "/ventures#practice" },
      { label: "Speaking", href: "/speaking" },
      { label: "Press & Media", href: "/media" },
    ],
  },
];

// Bottom legal strip. All three are real pages; the sitemap is generated.
export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Legal Disclaimer", href: "/legal" },
  { label: "Cookies", href: "/cookies" },
  { label: "Sitemap", href: "/sitemap.xml" },
];
