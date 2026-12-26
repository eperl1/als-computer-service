import {
  Award,
  ArrowRight,
  CalendarClock,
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
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PreviewBanner } from "@/components/PreviewBanner";
import { Navbar } from "@/components/Navbar";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import {
  BUSINESS,
  HERO_PROMISES,
  HOW_IT_WORKS_STEPS,
  RATE_POINTS,
  SERVICES,
  TRUST_STATS,
  type ServiceIconKey,
} from "@/lib/site-config";

function ServiceIcon({ name }: { name: ServiceIconKey }) {
  const iconClass = "h-5 w-5 text-blue-700";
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

const PROMISE_ICONS = [CalendarClock, Clock, Award, ShieldCheck] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* 1. Top Preview Banner */}
      <PreviewBanner />

      {/* 2. Sticky Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 3. Hero Section */}
        <section className="relative border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Copy & CTAs */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-800 sm:text-sm">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>30+ Years in Ottawa/Gatineau • HP Canada Partner</span>
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.1]">
                  Fast, Honest Computer &amp; Printer Repair in Ottawa.
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  Same or next-day on-site, online, and by-appointment Nepean service.
                  Specializing in laser &amp; inkjet printer repairs, thorough computer
                  diagnostics, and complete Windows rebuilds for homes and offices.
                </p>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 sm:text-base"
                  >
                    Book a Service Call
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-xs transition-colors hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 sm:text-base"
                  >
                    <Phone className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    Call {BUSINESS.phoneDisplay}
                  </a>
                </div>

                <p className="text-xs text-slate-500 sm:text-sm">
                  Serving homes &amp; offices across Ottawa, Nepean, and Gatineau •
                  Open 7 days a week
                </p>
              </div>

              {/* Right Column: Visual Trust Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm sm:p-7">
                  <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                        The ALS Standard
                      </p>
                      <h2 className="mt-0.5 text-lg font-bold text-slate-900">
                        Dependable Local Service
                      </h2>
                    </div>
                    <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      Est. 30+ Yrs
                    </span>
                  </div>

                  <ul className="space-y-4">
                    {HERO_PROMISES.map((promise, idx) => {
                      const Icon = PROMISE_ICONS[idx];
                      return (
                        <li key={promise.title} className="flex items-start gap-3.5">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-blue-700 shadow-2xs">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              {promise.title}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                              {promise.description}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Trust Strip / Stats Bar */}
        <section
          id="why-us"
          aria-label="Key credentials"
          className="scroll-mt-20 border-b border-slate-200 bg-slate-900 text-white"
        >
          <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:divide-x lg:divide-slate-800">
              {TRUST_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center lg:px-4"
                >
                  <span className="text-lg font-bold tracking-tight text-white sm:text-xl">
                    {stat.label}
                  </span>
                  <span className="mt-0.5 text-xs font-medium text-slate-400 sm:text-sm">
                    {stat.sublabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Services Grid (6 Cards) */}
        <section id="services" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 sm:text-sm">
                Core Services
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Computer &amp; Printer Repair Done Right
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                From stubborn office laser printers to slow Windows PCs, we provide
                straightforward diagnostics and lasting repairs without upselling.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 transition-colors group-hover:bg-blue-100">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800"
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
        <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 sm:text-sm">
                Simple Process
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                How It Works
              </h2>
              <p className="mt-3 text-base text-slate-600">
                No call centres, no confusing tiers — just direct service with an
                experienced local technician.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-sm font-bold text-white shadow-2xs">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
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
        <section id="rates" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 sm:text-sm">
                Rates &amp; Service Area
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Transparent Rates, Local Ottawa Coverage
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Clear, honest pricing policies with upfront communication before any
                extra work begins.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left: Rate Structure */}
              <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-900">
                    How Our Rates Work
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Call{" "}
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-semibold text-blue-700 hover:underline"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>{" "}
                    for current hourly rates or a quick toner &amp; parts quote.
                  </p>

                  <ul className="mt-6 space-y-4">
                    {RATE_POINTS.map((point) => (
                      <li key={point.title} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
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

                <div className="mt-7 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                  <p className="text-sm font-medium text-slate-800">
                    Need a quick quote for your repair or printer supplies?{" "}
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-bold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-800"
                    >
                      Call {BUSINESS.phoneDisplay}
                    </a>{" "}
                    or{" "}
                    <a
                      href="#contact"
                      className="font-bold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-800"
                    >
                      send a request below
                    </a>
                    .
                  </p>
                </div>
              </div>

              {/* Right: Hours, Nepean Location & Map */}
              <div className="lg:col-span-6 flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-900">
                    Hours &amp; Nepean Location
                  </h3>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Hours */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <Clock className="h-4 w-4 text-blue-700" aria-hidden="true" />
                        Service Hours
                      </div>
                      <dl className="mt-2.5 space-y-2 text-sm">
                        {BUSINESS.hours.map((row) => (
                          <div key={row.days}>
                            <dt className="font-semibold text-slate-900">{row.days}</dt>
                            <dd className="text-slate-600">{row.time}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Direct Contact */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <Phone className="h-4 w-4 text-blue-700" aria-hidden="true" />
                        Direct Contact
                      </div>
                      <div className="mt-2.5 space-y-2 text-sm">
                        <p>
                          <a
                            href={BUSINESS.phoneHref}
                            className="font-bold text-blue-700 hover:underline"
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
                            className="break-all text-slate-700 hover:text-blue-700 hover:underline"
                          >
                            {BUSINESS.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Address & Appointment-only Warning */}
                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/80 p-4">
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-semibold text-slate-900">
                          {BUSINESS.address}
                        </p>
                        <p className="mt-0.5 font-medium text-amber-900">
                          {BUSINESS.appointmentNote}.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Embedded Google Map */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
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
        <section className="border-y border-slate-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified Local Reputation
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Read Our Verified Google Reviews
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  We have served Ottawa, Nepean, and Gatineau homes and businesses for
                  over 30 years. View real, unedited feedback directly from our
                  customers on Google.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={BUSINESS.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-800"
                >
                  View Google Reviews
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                >
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Interactive FAQ Accordion */}
        <section id="faq" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 sm:text-sm">
                Common Questions
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Quick answers about scheduling, on-site visits, Nepean drop-offs, and
                printer supplies.
              </p>
            </div>

            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* 10. Service Request Form (#contact) */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-slate-200 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left Info Column */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 sm:text-sm">
                    Book a Service Call
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Request Service or a Fast Quote
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    Tell us what is going on with your computer or printer. For urgent
                    same-day availability, calling us directly is always fastest.
                  </p>
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <a
                    href={BUSINESS.phoneHref}
                    className="flex items-center gap-3.5 rounded-xl border border-blue-200 bg-white p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Call Direct
                      </span>
                      <span className="text-lg font-extrabold text-slate-900">
                        {BUSINESS.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={BUSINESS.emailHref}
                    className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-blue-700">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Email
                      </span>
                      <span className="block truncate text-sm font-semibold text-slate-900">
                        {BUSINESS.email}
                      </span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 px-1 pt-1 text-sm text-slate-600">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-slate-900">
                        {BUSINESS.address}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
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
