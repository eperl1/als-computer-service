import { Navbar } from "@/components/Navbar";
import { WorkbenchPhoto } from "@/components/WorkbenchPhoto";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { BUSINESS, RATE_POINTS, SERVICES } from "@/lib/site-config";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#141413]">
      {/* 1. Flat Sticky Header */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero — Asymmetric 60/40 Split */}
        <section className="bg-[#FAF9F6]">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left 60% (7 cols) */}
              <div className="lg:col-span-7">
                <h1 className="font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#141413] sm:text-4xl lg:text-[42px]">
                  Printer and computer repair in Ottawa &amp; Gatineau.
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#57534E] sm:text-[17px]">
                  Same or next-day on-site visits, remote troubleshooting, and
                  by-appointment repairs in Nepean. HP Canada Partner with over 30
                  years of hands-on work on laser printers, inkjets, and Windows PCs.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-none bg-[#0F2942] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#173A5C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2"
                  >
                    Request Service
                  </a>

                  <a
                    href={BUSINESS.phoneHref}
                    className="text-sm font-semibold tabular-nums text-[#141413] underline decoration-[#141413]/45 underline-offset-4 transition-colors hover:text-[#0F2942] hover:decoration-[#0F2942] sm:text-[15px]"
                  >
                    Call {BUSINESS.phoneDisplay}
                  </a>
                </div>

                {/* Single Hairline Divider + Hours & Shop Columns */}
                <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#D6D3CD] pt-4 text-sm sm:grid-cols-2 sm:gap-6">
                  <div>
                    <p className="font-semibold text-[#141413]">Hours</p>
                    <p className="mt-1 tabular-nums text-[#57534E]">
                      Mon–Fri 8:30 AM – 6:00 PM
                    </p>
                    <p className="tabular-nums text-[#57534E]">
                      Sat–Sun 10:00 AM – 6:00 PM
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold text-[#141413]">Shop</p>
                    <p className="mt-1 text-[#57534E]">
                      13 Whitehill Ave, Nepean — appointment only
                    </p>
                    <p className="text-xs text-[#57534E]">
                      No walk-in retail storefront
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 40% (5 cols) */}
              <div className="lg:col-span-5">
                <WorkbenchPhoto />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Services — 2-Column Ruled List */}
        <section
          id="services"
          className="scroll-mt-20 border-t-2 border-[#141413] bg-[#FAF9F6] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-2 pb-6 md:flex-row md:items-baseline">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl">
                Services
              </h2>
              <p className="text-sm text-[#57534E] sm:text-base">
                On-site, online, or by appointment in Nepean.
              </p>
            </div>

            <div className="grid grid-cols-1 border-t border-[#D6D3CD] md:grid-cols-2 md:gap-x-12">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col justify-between border-b border-[#D6D3CD] py-6"
                >
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#141413] sm:text-[19px]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-3">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2942] hover:underline"
                    >
                      <span>Book or inquire</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Rates & Service Area — Warm Stone 50/50 Band */}
        <section
          id="rates"
          className="scroll-mt-20 border-t-2 border-[#141413] bg-[#F1EFEA] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-14">
              {/* Left: Plain Ruled Rate Breakdown */}
              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl">
                  Rates &amp; Billing
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                  Call{" "}
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold tabular-nums text-[#141413] underline decoration-[#141413]/40 underline-offset-4 hover:decoration-[#141413]"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>{" "}
                  for current hourly rates or a quote on toner and replacement parts.
                </p>

                <dl className="mt-6 divide-y divide-[#D6D3CD] border-y border-[#D6D3CD]">
                  {RATE_POINTS.map((point) => (
                    <div key={point.title} className="py-4">
                      <dt className="font-serif text-base font-semibold text-[#141413]">
                        {point.title}
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[#57534E]">
                        {point.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Right: Hours, Address & Map */}
              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl">
                  Hours, Address &amp; Map
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                  Service area covers Ottawa, Nepean, and Gatineau, with out-of-town
                  calls available.
                </p>

                <div className="mt-6 rounded-none border border-[#D6D3CD] bg-[#E5E2DC]">
                  <iframe
                    title="ALS Computer Service — 13 Whitehill Ave, Nepean, ON K2G 3A9"
                    src={BUSINESS.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-64 w-full border-0"
                  />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 border-t border-[#D6D3CD] pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-[#141413]">Service Hours</p>
                    <dl className="mt-1.5 space-y-1 tabular-nums text-[#57534E]">
                      {BUSINESS.hours.map((row) => (
                        <div key={row.days}>
                          <dt className="inline font-medium text-[#141413]">
                            {row.days}:
                          </dt>{" "}
                          <dd className="inline">{row.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="space-y-1">
                    <p className="font-semibold text-[#141413]">Nepean Address</p>
                    <p className="text-[#57534E]">{BUSINESS.address}</p>
                    <p className="pt-1">
                      <a
                        href={BUSINESS.phoneHref}
                        className="font-semibold tabular-nums text-[#141413] underline decoration-[#141413]/40 underline-offset-4 hover:decoration-[#141413]"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </p>
                    <p>
                      <a
                        href={BUSINESS.emailHref}
                        className="break-all text-[#57534E] underline decoration-[#D6D3CD] underline-offset-4 hover:text-[#141413] hover:decoration-[#141413]"
                      >
                        {BUSINESS.email}
                      </a>
                    </p>
                  </div>
                </div>

                <p className="mt-5 border-t border-[#D6D3CD] pt-3.5 text-sm font-semibold text-[#141413]">
                  {BUSINESS.appointmentNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Google Reviews & FAQ — Asymmetric 35/65 Split */}
        <section
          id="faq"
          className="scroll-mt-20 border-t-2 border-[#141413] bg-[#FAF9F6] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left ~35% (4 cols): Honest Google Reviews Block */}
              <div className="lg:col-span-4">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl">
                  Google Reviews
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                  ALS Computer Service has repaired printers and PCs for Ottawa,
                  Nepean, and Gatineau homes and offices for more than 30 years.
                  Read verified customer reviews directly on Google.
                </p>

                <div className="mt-5 flex flex-col items-start gap-2.5 text-sm font-semibold">
                  <a
                    href={BUSINESS.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0F2942] underline decoration-[#0F2942]/40 underline-offset-4 hover:decoration-[#0F2942]"
                  >
                    View reviews on Google →
                  </a>
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#141413] underline decoration-[#141413]/40 underline-offset-4 hover:decoration-[#141413]"
                  >
                    Open 13 Whitehill Ave in Google Maps →
                  </a>
                </div>
              </div>

              {/* Right ~65% (8 cols): Minimal Ruled FAQ Accordion */}
              <div className="lg:col-span-8">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6">
                  <FaqAccordion />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Contact / Service Request — Asymmetric 35/65 Split */}
        <section
          id="contact"
          className="scroll-mt-20 border-t-2 border-[#141413] bg-[#FAF9F6] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left ~35% (4 cols) */}
              <div className="space-y-6 lg:col-span-4">
                <div>
                  <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl">
                    Contact
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                    Calling is fastest if you need a same-day visit. You can also
                    send your printer or computer details using this form.
                  </p>
                </div>

                <div className="divide-y divide-[#D6D3CD] border-y border-[#D6D3CD] text-sm">
                  <div className="py-4">
                    <p className="text-xs font-medium text-[#57534E]">Phone</p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="mt-1 inline-block font-serif text-2xl font-semibold tabular-nums text-[#141413] underline decoration-[#D6D3CD] underline-offset-4 hover:text-[#0F2942] hover:decoration-[#0F2942] sm:text-[28px]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>

                  <div className="py-4">
                    <p className="text-xs font-medium text-[#57534E]">Email</p>
                    <a
                      href={BUSINESS.emailHref}
                      className="mt-1 inline-block break-all font-medium text-[#141413] underline decoration-[#D6D3CD] underline-offset-4 hover:text-[#0F2942] hover:decoration-[#0F2942]"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>

                  <div className="py-4">
                    <p className="text-xs font-medium text-[#57534E]">
                      Nepean Workshop
                    </p>
                    <p className="mt-1 font-medium text-[#141413]">
                      {BUSINESS.address}
                    </p>
                    <p className="mt-1 text-xs text-[#57534E]">
                      {BUSINESS.appointmentNote}
                    </p>
                  </div>

                  <div className="py-4 tabular-nums">
                    <p className="text-xs font-medium text-[#57534E]">Hours</p>
                    {BUSINESS.hours.map((row) => (
                      <p key={row.days} className="mt-1 text-[#141413]">
                        <span className="font-medium">{row.shortDays}:</span>{" "}
                        <span className="text-[#57534E]">{row.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right ~65% (8 cols): Flat Form Directly on #FAF9F6 */}
              <div className="lg:col-span-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <Footer />

      {/* 8. Mobile Sticky Bottom Bar */}
      <MobileActionBar />
    </div>
  );
}
