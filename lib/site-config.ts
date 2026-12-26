export const IS_PREVIEW = false;

export const BUSINESS = {
  name: "ALS Computer Service",
  credentials:
    "Serving the Ottawa & Gatineau area for over 30 years • HP Canada Partner",
  partnerBadge: "HP Canada Partner",
  phoneDisplay: "613-224-3591",
  phoneHref: "tel:6132243591",
  email: "info@alscomputerservice.ca",
  emailHref: "mailto:info@alscomputerservice.ca",
  address: "13 Whitehill Ave, Nepean, ON K2G 3A9",
  shortAddress: "13 Whitehill Ave, Nepean",
  appointmentNote:
    "In-shop service is by appointment only — no retail storefront.",
  heroImageUrl:
    "https://images.unsplash.com/photo-1721333090143-8bfc7007ed97?auto=format&fit=crop&w=1200&q=85",
  heroImageAlt:
    "Technician installing an internal solid-state drive on a computer workbench with a precision screwdriver",
  heroCaption: "Nepean, ON — Serving Ottawa & Gatineau for 30+ years.",
  hours: [
    { days: "Monday – Friday", shortDays: "Mon–Fri", time: "8:30 AM – 6:00 PM" },
    { days: "Saturday – Sunday", shortDays: "Sat–Sun", time: "10:00 AM – 6:00 PM" },
  ],
  googleReviewsUrl:
    "https://www.google.com/search?q=ALS+Computer+Service+Nepean+Ottawa+reviews",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=13+Whitehill+Ave,+Nepean,+ON+K2G+3A9",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=13%20Whitehill%20Ave,%20Nepean,%20ON%20K2G%203A9&t=&z=14&ie=UTF8&iwloc=&output=embed",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Rates & Area", href: "#rates" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICES = [
  {
    id: "printer-repair",
    title: "Laser & Inkjet Printer Repair",
    description:
      "Paper jams, worn pickup rollers, fuser assemblies, printhead faults, and routine maintenance for home and office printers.",
  },
  {
    id: "computer-repair",
    title: "Computer Repair & Diagnostics",
    description:
      "Troubleshooting hardware failures, slow boot times, failing drives, crashes, and virus or malware cleanup. You get a clear diagnosis before repair work starts.",
  },
  {
    id: "windows-rebuilds",
    title: "Complete Windows Rebuilds",
    description:
      "Clean Windows installations with proper hardware drivers, system updates, practical data-backup advice, and startup cleanup.",
  },
  {
    id: "printer-supplies",
    title: "Printer Supplies & Toner",
    description:
      "Competitive pricing on ink, toner cartridges, and replacement printer parts. Call with your printer model number for a quick quote.",
  },
  {
    id: "onsite-service",
    title: "On-Site Home & Office Service",
    description:
      "Same or next-day service calls across Ottawa, Nepean, and Gatineau. Out-of-town calls are also available with a travel charge.",
  },
  {
    id: "online-inshop",
    title: "Online & In-Shop Support",
    description:
      "Reduced rates for remote troubleshooting sessions and scheduled drop-off repairs at 13 Whitehill Ave in Nepean (appointment only).",
  },
] as const;

export const RATE_POINTS = [
  {
    title: "Weekday on-site rate (Monday – Friday)",
    detail: "Hourly on-site rate with a 1-hour minimum.",
  },
  {
    title: "Evening & weekend appointments",
    detail: "Available Saturday, Sunday, and weekday evenings with a 1-hour minimum.",
  },
  {
    title: "Most calls finished within the first hour",
    detail: "The majority of on-site printer and computer calls take an hour or less.",
  },
  {
    title: "Upfront estimate if extra time is needed",
    detail:
      "If a job will take longer than an hour, you are notified upfront with an estimated repair charge before work continues.",
  },
  {
    title: "Reduced rates for online & in-shop work",
    detail:
      "Lower rates apply to remote online support and by-appointment drop-offs at our Nepean shop.",
  },
  {
    title: "Out-of-town travel",
    detail:
      "Standard service covers greater Ottawa and Gatineau. Travel charges apply to out-of-town calls.",
  },
] as const;

export const FAQS = [
  {
    question: "Do you come to my home or office?",
    answer:
      "Yes. We make on-site service calls to homes and offices across Ottawa, Nepean, and Gatineau. Out-of-town visits can also be booked with a travel charge.",
  },
  {
    question: "How fast can I book a repair?",
    answer:
      "Same-day or next-day appointments are available in most cases, including evenings and weekends. Calling 613-224-3591 is the quickest way to book.",
  },
  {
    question: "Can I drop off my computer or printer without an appointment?",
    answer:
      "No. 13 Whitehill Ave in Nepean is a working repair shop, not a walk-in retail storefront. All drop-offs are by appointment only — please call or send a request first to set a time.",
  },
  {
    question: "Do you sell toner and printer supplies?",
    answer:
      "Yes. We supply ink, toner cartridges, and replacement printer parts at competitive prices. Call 613-224-3591 with your printer model for a quote.",
  },
  {
    question: "What happens if a repair takes longer than an hour?",
    answer:
      "Most calls are wrapped up within the first hour. If a repair needs more bench or on-site time, you are told upfront and given an estimated repair time charge before we continue.",
  },
] as const;

export const SERVICE_TYPES = [
  "Printer Repair",
  "Computer Repair / Diagnostic",
  "Windows Rebuild",
  "Toner / Supplies Quote",
  "Other",
] as const;

export const PREFERRED_OPTIONS = [
  "On-Site",
  "Online Support",
  "In-Shop by Appointment",
] as const;
