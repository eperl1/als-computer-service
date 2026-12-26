export const IS_PREVIEW = false;

export const BUSINESS = {
  name: "ALS Computer Service",
  shortMark: "ALS",
  tagline: "Serving the greater Ottawa & Gatineau area for over 30 years",
  partnerBadge: "HP Canada Partner",
  phoneDisplay: "613-224-3591",
  phoneHref: "tel:6132243591",
  email: "info@alscomputerservice.ca",
  emailHref: "mailto:info@alscomputerservice.ca",
  address: "13 Whitehill Ave, Nepean, ON K2G 3A9",
  appointmentNote: "In-shop service is by appointment only — no retail storefront",
  hours: [
    { days: "Monday – Friday", time: "8:30 AM – 6:00 PM" },
    { days: "Saturday – Sunday", time: "10:00 AM – 6:00 PM" },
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
  { label: "Rates", href: "#rates" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_PROMISES = [
  {
    title: "Same or Next-Day Service",
    description: "Fast scheduling for homes and offices across Ottawa & Gatineau.",
  },
  {
    title: "Most Calls Under 1 Hour",
    description: "Experienced diagnostics that solve common issues on the first visit.",
  },
  {
    title: "HP Canada Partner",
    description: "Specialized expertise in HP and major-brand laser and inkjet printers.",
  },
  {
    title: "No Surprises / Upfront Estimates",
    description: "Clear communication before any extended repair work begins.",
  },
] as const;

export const TRUST_STATS = [
  { label: "30+ Years", sublabel: "Local Experience" },
  { label: "Same / Next-Day", sublabel: "Availability" },
  { label: "Ottawa & Gatineau", sublabel: "Coverage" },
  { label: "HP Canada", sublabel: "Partner" },
] as const;

export type ServiceIconKey =
  | "printer"
  | "laptop"
  | "refresh"
  | "package"
  | "mapPin"
  | "headphones";

export const SERVICES: ReadonlyArray<{
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  serviceOption: string;
}> = [
  {
    id: "printer-repair",
    title: "Laser & Inkjet Printer Repair",
    description:
      "Specialized troubleshooting for paper jams, worn rollers, printhead and fuser issues, and preventative home or office maintenance.",
    icon: "printer",
    serviceOption: "Printer Repair",
  },
  {
    id: "computer-repair",
    title: "Computer Repair & Diagnostics",
    description:
      "Thorough hardware and software diagnostics for slow startups, failing drives, crashes, and virus or malware removal — with honest advice before work begins.",
    icon: "laptop",
    serviceOption: "Computer Repair / Diagnostic",
  },
  {
    id: "windows-rebuilds",
    title: "Complete Windows Rebuilds",
    description:
      "Clean Windows operating system reinstalls with proper driver setup, security updates, data-care guidance, and system optimization.",
    icon: "refresh",
    serviceOption: "Windows Rebuild",
  },
  {
    id: "printer-supplies",
    title: "Printer Supplies & Toner",
    description:
      "Competitive pricing on genuine and reliable ink, toner cartridges, and replacement printer supplies. Call for a fast, no-obligation quote.",
    icon: "package",
    serviceOption: "Toner / Supplies Quote",
  },
  {
    id: "onsite-service",
    title: "On-Site Home & Office Service",
    description:
      "Convenient same or next-day on-site visits across the greater Ottawa and Gatineau area. Out-of-town calls are also available with a travel fee.",
    icon: "mapPin",
    serviceOption: "Computer Repair / Diagnostic",
  },
  {
    id: "online-inshop",
    title: "Online & In-Shop Support",
    description:
      "Save with reduced rates for remote online troubleshooting or scheduled drop-off repairs at our Nepean workshop (by appointment only).",
    icon: "headphones",
    serviceOption: "Other",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Call or Send a Request",
    description:
      "Call 613-224-3591 or send a quick request online. Tell us your computer or printer issue and whether you prefer on-site, remote, or in-shop service.",
  },
  {
    step: "02",
    title: "Honest Upfront Estimate",
    description:
      "We diagnose the problem clearly and let you know what it takes. Most calls finish within the first hour — and if extra time is needed, you are always informed upfront.",
  },
  {
    step: "03",
    title: "Fast On-Site, Online, or In-Shop Fix",
    description:
      "Get back up and running quickly with dependable repairs backed by over 30 years of local Ottawa & Gatineau experience.",
  },
] as const;

export const RATE_POINTS = [
  {
    title: "Hourly On-Site Rate (Monday to Friday)",
    detail: "Standard weekday on-site service with a 1-hour minimum.",
  },
  {
    title: "Evening & Weekend Appointments",
    detail: "Flexible evening and weekend availability (1-hour minimum).",
  },
  {
    title: "Most Calls Completed Within the First Hour",
    detail: "Over 30 years of hands-on experience means faster troubleshooting.",
  },
  {
    title: "Upfront Estimates for Longer Repairs",
    detail:
      "If a repair requires additional time, you are always notified upfront with an estimated repair time charge before proceeding.",
  },
  {
    title: "Reduced Rates for Online & In-Shop Support",
    detail:
      "Lower rates are available for remote online assistance and by-appointment Nepean drop-offs.",
  },
  {
    title: "Out-of-Town Travel Notice",
    detail:
      "Serving greater Ottawa & Gatineau; travel charges apply for out-of-town calls.",
  },
] as const;

export const FAQS = [
  {
    question: "Do you come to my home or office?",
    answer:
      "Yes. ALS Computer Service provides on-site computer and printer repair for both residential homes and commercial offices across the greater Ottawa and Gatineau area. Out-of-town visits can also be arranged with an applicable travel charge.",
  },
  {
    question: "How fast can you book a repair?",
    answer:
      "We offer same-day or next-day service in most cases, including evening and weekend appointments. Call 613-224-3591 for the fastest scheduling.",
  },
  {
    question: "Can I drop off my computer or printer without an appointment?",
    answer:
      "No — our Nepean location (13 Whitehill Ave) is not a walk-in retail storefront. In-shop service is strictly by appointment only so we can dedicate time to your equipment and offer reduced in-shop rates. Please call or message us first to book a drop-off time.",
  },
  {
    question: "Do you sell toner and printer supplies?",
    answer:
      "Yes. We supply ink, toner cartridges, and replacement printer parts at competitive prices. Give us a call with your printer model number for a fast quote.",
  },
  {
    question: "What happens if a repair takes longer than an hour?",
    answer:
      "Most service calls are resolved within the first hour. If your computer or printer requires additional diagnostic or repair time, we always notify you upfront with an estimated repair time charge so there are never any surprises.",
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
