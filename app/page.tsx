import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Headphones,
  Laptop,
  Mail,
  MapPin,
  Package,
  Phone,
  Printer,
  RefreshCw,
} from "lucide-react";
import { PreviewBanner } from "@/components/PreviewBanner";
import { Navbar } from "@/components/Navbar";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import {
  BUSINESS,
  HOW_IT_WORKS_STEPS,
  RATE_POINTS,
  SERVICES,
  TRUST_STATS,
  type ServiceIconKey,
} from "@/lib/site-config";

function ServiceIcon({ name }: { name: ServiceIconKey }) {
  const iconClass = "h-5 w-5 shrink-0 text-[#1E4068]";
  switch (name) {
    case "printer":
      return <Printer className={iconClass} aria-hidden="true" />;
    case "laptop":
      return <Laptop className={iconClass} aria-hidden="true" />;
    case "refresh":
      return <RefreshCw className={iconClass} aria-hidden="true" />;
    case "package":
      return <Package className={iconClass} aria-hidden="true" />;
    case "mapPin":
      return <MapPin className={iconClass} aria-hidden="true" />;
    case "headphones":
      return <Headphones className={iconClass} aria-hidden="true" />;
  }
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-[#0B1F3A]">
      {/* 1. Top Preview Banner */}
      <PreviewBanner />

      {/* 2. Sticky Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 3. Hero Section */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-11 lg:py-12">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Left Column: Direct & Grounded */}
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E4068]">
                  Ottawa &amp; Gatineau • Over 30 Years • {BUSINESS.partnerBadge}
                </p>

                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                  Computer &amp; Printer Repair in Ottawa
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
                  Same or next-day on-site, online, and by-appointment Nepean service.
                  Laser &amp; inkjet printer specialists, honest diagnostics, and
                  complete Windows rebuilds.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163257] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2 sm:text-[15px]"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Call {BUSINESS.phoneDisplay}
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-slate-400 hover:bg-[#F4F5F7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2 sm:text-[15px]"
                  >
                    Book a Service Call
                    <ArrowRight className="h-4 w-4 text-[#1E4068]" aria-hidden="true" />
                  </a>
                </div>

                {/* Inline Hours & Location Strip */}
                <div className="mt-6 flex flex-col gap-2 border-t border-slate-200 pt-4 text-xs text-slate-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-1.5 sm:text-[13px]">
                  <div className="flex items-center gap-2">
                    <Clock
                      className="h-3.5 w-3.5 shrink-0 text-[#1E4068]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[#0B1F3A]">Hours:</strong>{" "}
                      Mon–Fri 8:30–6 • Sat–Sun 10–6
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[#1E4068]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[#0B1F3A]">
                        13 Whitehill Ave, Nepean
                      </strong>{" "}
                      — by appointment
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Grounded Navy Dispatch Panel */}
              <div className="lg:col-span-5">
                <div className="dispatch-grid overflow-hidden rounded-lg border border-[#1A355B] bg-[#0B1F3A] text-white">
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                          Quick Service Info
                        </p>
                        <h2 className="mt-0.5 text-base font-bold text-white">
                          Ottawa &amp; Nepean Dispatch
                        </h2>
                      </div>
                      <span className="rounded-sm border border-white/20 bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-200">
                        {BUSINESS.partnerBadge}
                      </span>
                    </div>

                    <dl className="mt-1 divide-y divide-white/10 text-sm">
                      <div className="py-1">
                        <a
                          href={BUSINESS.phoneHref}
                          className="group -mx-2 flex items-center justify-between gap-4 rounded-sm px-2 py-1.5 transition-colors hover:bg-white/[0.07]"
                        >
                          <dt className="flex items-center gap-2 text-slate-300 group-hover:text-white">
                            <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-white" aria-hidden="true" />
                            Direct Phone
                          </dt>
                          <dd className="font-bold text-white underline decoration-white/30 underline-offset-4 group-hover:decoration-white">
                            {BUSINESS.phoneDisplay}
                          </dd>
                        </a>
                      </div>

                      <div className="flex items-center justify-between gap-4 py-2.5">
                        <dt className="text-slate-300">Service Area</dt>
                        <dd className="text-right font-medium text-white">
                          Ottawa, Nepean &amp; Gatineau
                        </dd>
                      </div>

                      <div className="flex items-center justify-between gap-4 py-2.5">
                        <dt className="text-slate-300">Booking</dt>
                        <dd className="text-right font-medium text-white">
                          Same or Next-Day
                        </dd>
                      </div>

                      <div className="flex items-center justify-between gap-4 py-2.5">
                        <dt className="text-slate-300">On-Site Calls</dt>
                        <dd className="text-right font-medium text-white">
                          1-Hr Min • Most Under 1 Hr
                        </dd>
                      </div>

                      <div className="flex items-center justify-between gap-4 py-2.5">
                        <dt className="text-slate-300">In-Shop Drop-Off</dt>
                        <dd className="text-right font-medium text-white">
                          By Appointment Only
                        </dd>
                      </div>

                      <div className="pt-1">
                        <a
                          href={BUSINESS.emailHref}
                          className="group -mx-2 flex items-center justify-between gap-4 rounded-sm px-2 py-1.5 transition-colors hover:bg-white/[0.07]"
                        >
                          <dt className="flex shrink-0 items-center gap-2 text-slate-300 group-hover:text-white">
                            <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-white" aria-hidden="true" />
                            Email
                          </dt>
                          <dd className="min-w-0 text-right">
                            <span className="block truncate font-medium text-slate-200 underline decoration-white/25 underline-offset-4 group-hover:text-white group-hover:decoration-white">
                              {BUSINESS.email}
                            </span>
                          </dd>
                        </a>
                      </div>
                    </dl>
                  </div>

                  {/* Clean Bottom Strip */}
                  <div className="flex items-center justify-between border-t border-white/15 bg-black/20 px-5 py-2.5 text-xs font-medium text-slate-300 sm:px-6">
                    <span>Open 7 Days • Serving Ottawa Since 1995+</span>
                    <span className="hidden text-[11px] text-slate-400 sm:inline">
                      Nepean, ON
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Editorial Trust Strip */}
        <section
          id="why-us"
          aria-label="Key credentials"
          className="scroll-mt-20 border-b border-slate-200 bg-[#F4F5F7]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-2 divide-y divide-slate-200 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {TRUST_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="px-3 py-4 text-center sm:px-5 sm:py-5 lg:text-left"
                >
                  <p className="text-sm font-bold tracking-tight text-[#0B1F3A] sm:text-[15px]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">{stat.sublabel}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Services Grid (6 Cards) */}
        <section id="services" className="scroll-mt-20 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E4068]">
                  Core Services
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                  Computer &amp; Printer Repair Done Right
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-slate-600">
                Straightforward diagnostics and lasting repairs for home and office
                equipment — without upselling.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-[#0B1F3A]/40 sm:p-6"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <h3 className="text-base font-bold tracking-tight text-[#0B1F3A] sm:text-[17px]">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <div className="mt-5 border-t border-slate-100 pt-3.5">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4068] transition-colors hover:text-[#0B1F3A]"
                    >
                      Request this service
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. How It Works (3 Steps) */}
        <section className="border-y border-slate-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E4068]">
                Simple Process
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                How It Works
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                No call centres or confusing service tiers — just direct service with
                an experienced local technician.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-lg border border-slate-200 bg-[#F4F5F7]/70 p-5 sm:p-6"
                >
                  <span className="text-xs font-bold tracking-[0.14em] text-[#1E4068]">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-2 text-base font-bold tracking-tight text-[#0B1F3A] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Transparent Rates & Service Area (2-Column Split) */}
        <section id="rates" className="scroll-mt-20 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E4068]">
                Rates &amp; Service Area
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                Transparent Rates, Local Ottawa Coverage
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Clear, honest pricing policies with upfront communication before any
                extra work begins.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left: Rate Structure */}
              <div className="lg:col-span-6 flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 sm:p-7">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-[#0B1F3A]">
                    How Our Rates Work
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Call{" "}
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-semibold text-[#0B1F3A] underline decoration-slate-300 underline-offset-2 hover:text-[#1E4068]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>{" "}
                    for current hourly rates or a quick toner &amp; parts quote.
                  </p>

                  <ul className="mt-5 space-y-3.5">
                    {RATE_POINTS.map((point) => (
                      <li key={point.title} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#0B1F3A]">
                            {point.title}
                          </p>
                          <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                            {point.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-md border border-slate-200 bg-[#F4F5F7] p-4">
                  <p className="text-sm text-slate-700">
                    Need a quick quote for a repair or printer supplies?{" "}
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-semibold text-[#0B1F3A] underline decoration-slate-400 underline-offset-2 hover:text-[#1E4068]"
                    >
                      Call {BUSINESS.phoneDisplay}
                    </a>{" "}
                    or{" "}
                    <a
                      href="#contact"
                      className="font-semibold text-[#0B1F3A] underline decoration-slate-400 underline-offset-2 hover:text-[#1E4068]"
                    >
                      send a request below
                    </a>
                    .
                  </p>
                </div>
              </div>

              {/* Right: Hours, Nepean Location & Map */}
              <div className="lg:col-span-6 flex flex-col gap-5 rounded-lg border border-slate-200 bg-white p-6 sm:p-7">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-[#0B1F3A]">
                    Hours &amp; Nepean Location
                  </h3>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Hours */}
                    <div className="rounded-md border border-slate-200 bg-[#F4F5F7] p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <Clock className="h-3.5 w-3.5 text-[#1E4068]" aria-hidden="true" />
                        Service Hours
                      </div>
                      <dl className="mt-2.5 space-y-2 text-sm">
                        {BUSINESS.hours.map((row) => (
                          <div key={row.days}>
                            <dt className="font-semibold text-[#0B1F3A]">{row.days}</dt>
                            <dd className="text-slate-600">{row.time}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Direct Contact */}
                    <div className="rounded-md border border-slate-200 bg-[#F4F5F7] p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <Phone className="h-3.5 w-3.5 text-[#1E4068]" aria-hidden="true" />
                        Direct Contact
                      </div>
                      <div className="mt-2.5 space-y-2 text-sm">
                        <p>
                          <a
                            href={BUSINESS.phoneHref}
                            className="font-bold text-[#0B1F3A] hover:underline"
                          >
                            {BUSINESS.phoneDisplay}
                          </a>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Mail
                            className="h-3.5 w-3.5 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                          <a
                            href={BUSINESS.emailHref}
                            className="break-all text-slate-700 hover:text-[#0B1F3A] hover:underline"
                          >
                            {BUSINESS.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Address & Appointment-only Warning */}
                  <div className="mt-4 rounded-md border border-amber-200 bg-amber-50/80 p-4">
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-800"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-semibold text-[#0B1F3A]">
                          {BUSINESS.address}
                        </p>
                        <p className="mt-0.5 font-medium text-amber-950">
                          {BUSINESS.appointmentNote}.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Embedded Google Map */}
                <div className="overflow-hidden rounded-md border border-slate-200 bg-slate-100">
                  <iframe
                    title="ALS Computer Service Nepean Location Map"
                    src={BUSINESS.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-56 w-full border-0 sm:h-64"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Customer Reviews Section (Honest, no fabricated quotes/stars) */}
        <section className="border-y border-slate-200 bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-slate-200 bg-[#F4F5F7] p-6 sm:p-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E4068]">
                  Verified Local Reputation
                </p>
                <h2 className="text-xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-2xl">
                  Read Our Verified Google Reviews
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  Serving Ottawa, Nepean, and Gatineau homes and businesses for over
                  30 years. View real, unedited feedback directly from our customers
                  on Google.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={BUSINESS.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163257]"
                >
                  View Google Reviews
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50"
                >
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Interactive FAQ Accordion */}
        <section id="faq" className="scroll-mt-20 py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E4068]">
                Common Questions
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Quick answers about scheduling, on-site visits, Nepean drop-offs, and
                printer supplies.
              </p>
            </div>

            <div className="mt-7">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* 10. Service Request Form (#contact) */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-slate-200 bg-white py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Info Column */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E4068]">
                    Book a Service Call
                  </p>
                  <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                    Request Service or a Fast Quote
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Tell us what is going on with your computer or printer. For urgent
                    same-day availability, calling us directly is always fastest.
                  </p>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  <a
                    href={BUSINESS.phoneHref}
                    className="group flex items-center gap-3.5 py-4 transition-colors hover:text-[#1E4068]"
                  >
                    <Phone
                      className="h-4.5 w-4.5 shrink-0 text-[#1E4068]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Call Direct
                      </span>
                      <span className="text-lg font-extrabold text-[#0B1F3A] group-hover:underline">
                        {BUSINESS.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={BUSINESS.emailHref}
                    className="group flex items-center gap-3.5 py-4 transition-colors hover:text-[#1E4068]"
                  >
                    <Mail
                      className="h-4.5 w-4.5 shrink-0 text-[#1E4068]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Email
                      </span>
                      <span className="block truncate text-sm font-semibold text-[#0B1F3A] group-hover:underline">
                        {BUSINESS.email}
                      </span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 py-4 text-sm text-slate-600">
                    <MapPin
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1E4068]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Nepean Workshop
                      </span>
                      <p className="mt-0.5 font-semibold text-[#0B1F3A]">
                        {BUSINESS.address}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {BUSINESS.appointmentNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Form Column */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Clean Footer */}
      <Footer />

      {/* Mobile Sticky Bottom Action Bar */}
      <MobileActionBar />
    </div>
  );
}
