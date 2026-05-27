import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import VoiceWidget from "@/components/VoiceWidget";

const SERVICES = [
  {
    title: "General Plumbing",
    description:
      "Leaks, repairs, and installations — from a dripping faucet to a full re-pipe. Fixed right the first time, every time.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "Bathroom & Kitchen Remodels",
    description:
      "Plumbing rough-in, fixture installation, and drain work for your renovation. We coordinate with your contractor so nothing slows the job.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
        <path d="M18 14h-8" /><path d="M15 18h-5" /><path d="M10 6h8v4h-8V6Z" />
      </svg>
    ),
  },
  {
    title: "Water Heaters",
    description:
      "Tank and tankless installation, repair, and replacement. No hot water? We can usually get there same-day.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 12c-2-2.67-4-4-4-5.5a4 4 0 0 1 8 0c0 1.5-2 2.83-4 5.5Z" />
        <path d="M12 22v-7" /><path d="M8 22h8" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    ),
  },
  {
    title: "Sewer & Drain",
    description:
      "Sewer cleaning, repair, and replacement. Drain clearing and camera inspections. We handle the tough stuff underground.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
        <path d="M12.56 14.69c1.1 0 2-.92 2-2.02 0-.58-.28-1.13-.85-1.6C13.14 10.6 12.65 10 12.5 9.3c-.14.73-.63 1.42-1.14 1.92-.5.5-.87 1.03-.87 1.45 0 1.1.9 2.02 2.07 2.02z" />
        <path d="M18 22v-8" /><path d="M22 18h-8" />
      </svg>
    ),
  },
  {
    title: "Septic & Drain Fields",
    description:
      "Drain field installation, septic system service, and yard drainage solutions for Jacksonville&apos;s sandy soil.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 22 16 8" /><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" />
        <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" />
        <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" />
        <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z" />
      </svg>
    ),
  },
  {
    title: "Backflow & Inspections",
    description:
      "Certified backflow testing and prevention. Full plumbing inspections for home purchases and insurance.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Woody is very knowledgeable and shared a lot of helpful information to assist us with our home in the future.",
    theme: "Expertise & Education",
    source: "Yelp",
  },
  {
    quote:
      "The workers were so nice and worked super fast and left my place clean when they were done.",
    theme: "Speed & Professionalism",
    source: "Yelp",
  },
  {
    quote: "Honest, decent, and reliable guy.",
    theme: "Trust & Reliability",
    source: "Yelp",
  },
];

function PhoneIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" opacity="0.15">
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section className="hero-heritage grain relative min-h-[90vh] flex flex-col">
        <div className="relative z-10 flex-1 flex flex-col">
          {/* Nav */}
          <nav className="mx-auto w-full max-w-6xl px-6 pt-6 sm:pt-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="year-stamp text-amber-300">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70">Est.</span>
                  <span className="font-display text-xl font-bold">1964</span>
                </div>
                <div>
                  <span className="block font-display text-lg text-white sm:text-xl">
                    Mike Wood Plumbing
                  </span>
                  <span className="block text-xs tracking-[0.15em] text-amber-300/60 uppercase">
                    Jacksonville, Florida
                  </span>
                </div>
              </div>
              <a
                href="tel:9047256367"
                className="group flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/5 px-4 py-2.5 text-sm text-amber-200 transition-all hover:border-amber-300/40 hover:bg-amber-300/10"
              >
                <PhoneIcon size={14} />
                <span className="hidden sm:inline">(904) 725-6367</span>
              </a>
            </div>
          </nav>

          {/* Hero content */}
          <div className="flex-1 flex items-center">
            <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
              <div className="max-w-3xl">
                <div className="animate-fade-up mb-6 flex items-center gap-3">
                  <span className="h-px w-12 bg-amber-400/50" />
                  <span className="text-xs font-medium uppercase tracking-[0.25em] text-amber-300/80">
                    Three generations of master plumbers
                  </span>
                </div>

                <h1 className="animate-fade-up animate-delay-1 font-display text-[2.75rem] leading-[1.1] text-white sm:text-6xl lg:text-7xl">
                  Your Arlington
                  <br />
                  neighbors since
                  <br />
                  <span className="relative inline-block text-amber-300">
                    nineteen sixty-four
                    <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400/60 to-transparent" />
                  </span>
                </h1>

                <p className="animate-fade-up animate-delay-2 mt-8 max-w-xl text-lg leading-relaxed text-navy-200/90 sm:text-xl">
                  Mike, Woody, and Chip Wood — three generations of licensed
                  plumbers who answer their own phone, show up on time, and
                  charge a fair price. No call center. No subcontractors.
                  Just the family that&apos;s been fixing Jacksonville&apos;s
                  pipes for over sixty years.
                </p>

                <div className="animate-fade-up animate-delay-3 mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a
                    href="tel:9047256367"
                    className="group inline-flex items-center justify-center gap-3 rounded-xl bg-amber-500 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-amber-500/20 transition-all hover:bg-amber-600 hover:shadow-amber-500/30 hover:translate-y-[-1px]"
                  >
                    <PhoneIcon />
                    Call (904) 725-6367
                  </a>
                  <span className="text-sm text-navy-300/70">
                    or talk to our AI assistant &darr;
                  </span>
                </div>
              </div>

              {/* Trust strip */}
              <div className="animate-fade-up animate-delay-4 mt-16 sm:mt-20">
                <div className="heritage-divider mb-8">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-amber-400/50">
                    Why Jacksonville trusts the Wood family
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                  {[
                    { value: "62+", label: "Years serving Jax", accent: true },
                    { value: "3", label: "Generations strong", accent: false },
                    { value: "2", label: "Master plumbers on staff", accent: false },
                    { value: "$$", label: "Fair, honest pricing", accent: true },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="trust-glow rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-4 text-center"
                    >
                      <div className={`font-display text-3xl sm:text-4xl ${stat.accent ? "text-amber-300" : "text-white"}`}>
                        {stat.value}
                      </div>
                      <div className="mt-1.5 text-xs text-navy-200/60">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ SERVICES ═══════════════════════ */}
      <section className="relative bg-warmwhite py-20 sm:py-28" id="services">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-amber" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-amber">
                  Our Services
                </span>
              </div>
              <h2 className="font-display text-3xl text-navy-900 sm:text-4xl lg:text-[2.75rem]">
                Plumbing done right — from faucets to sewer lines
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-navy-400">
              Every job gets a licensed master plumber, not a subcontractor.
              Woody and Chip handle your project personally.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Card
                key={service.title}
                className="service-card border-navy-50/80 bg-white p-7"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950/[0.04] text-navy-700">
                  {service.icon}
                </div>
                <h3 className="mb-2.5 font-display text-xl text-navy-900">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-navy-400">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ TRUST / PROOF ═══════════════════════ */}
      <section className="relative bg-parchment py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          {/* Section header */}
          <div className="mb-14 text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-amber" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-amber">
                What Neighbors Say
              </span>
              <span className="h-px w-8 bg-amber" />
            </div>
            <h2 className="font-display text-3xl text-navy-900 sm:text-4xl">
              Honest work speaks for itself
            </h2>
          </div>

          {/* Testimonials */}
          <div className="grid gap-5 sm:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="group relative rounded-2xl border border-navy-100/60 bg-white p-7 transition-all duration-300 hover:border-amber/20 hover:shadow-lg hover:shadow-navy-900/[0.04]"
              >
                <div className="text-amber-500">
                  <QuoteIcon />
                </div>
                <p className="mt-3 mb-5 font-display text-base leading-relaxed text-navy-800 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between border-t border-navy-50 pt-4">
                  <span className="text-xs text-navy-400">{t.source}</span>
                  <Badge
                    variant="secondary"
                    className="border-0 bg-amber-50 text-[11px] font-medium text-amber-700"
                  >
                    {t.theme}
                  </Badge>
                </div>
              </div>
            ))}
          </div>

          {/* Why Choose Us - Heritage Card */}
          <div className="mt-16 overflow-hidden rounded-2xl border border-navy-100/60 bg-white">
            <div className="grid sm:grid-cols-5">
              {/* Left visual panel */}
              <div className="relative flex flex-col items-center justify-center bg-navy-950 p-8 sm:col-span-2 sm:p-10">
                <div className="absolute inset-0 bg-gradient-to-br from-navy-900/50 to-navy-950" />
                <div className="relative text-center">
                  <div className="year-stamp mx-auto mb-4 h-24 w-24 border-amber-400/40 text-amber-300">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70">Since</span>
                    <span className="font-display text-2xl font-bold">1964</span>
                  </div>
                  <h3 className="font-display text-2xl text-white">
                    The Wood Family
                  </h3>
                  <p className="mt-2 text-sm text-navy-200/70">
                    Mike &middot; Jackie &middot; Woody &middot; Chip
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-navy-300/60">
                    Three generations serving Arlington
                    and greater Jacksonville
                  </p>
                </div>
              </div>

              {/* Right content */}
              <div className="p-8 sm:col-span-3 sm:p-10">
                <h3 className="mb-6 font-display text-2xl text-navy-900">
                  Why families choose the Wood family
                </h3>
                <div className="space-y-5">
                  {[
                    {
                      title: "62+ Years, Same Family",
                      text: "Founded in 1964, still run by the Woods. Real people who answer their own phone — not a franchise.",
                    },
                    {
                      title: "Master Plumbers on Every Job",
                      text: "Woody and Chip Wood are both licensed master plumbers. Your home gets their decades of hands-on experience.",
                    },
                    {
                      title: "Fair Pricing, No Surprises",
                      text: "We quote honestly and stick to it. No hidden charges, no upsells, no pressure. The price we say is the price you pay.",
                    },
                    {
                      title: "Clean Work, Every Time",
                      text: "We clean up after ourselves. Your home looks the same as when we arrived — except the plumbing works.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-display text-base text-navy-900">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-sm leading-relaxed text-navy-400">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ AI RECEPTIONIST ═══════════════════════ */}
      <section className="dark-section relative py-20 sm:py-28">
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-amber-400/40" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-amber-300/70">
                Always Available
              </span>
              <span className="h-px w-8 bg-amber-400/40" />
            </div>
            <h2 className="font-display text-3xl text-white sm:text-4xl lg:text-[2.75rem]">
              Talk to a Wood family plumber
              <span className="text-amber-300"> — anytime</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-navy-200/80">
              Our AI receptionist knows our services inside-out, understands
              your plumbing issue, and connects you with Woody or Chip.
              No hold music. No phone tree. Just a straight answer.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Describe the issue",
                desc: "Tell our AI what's happening — leaky faucet, no hot water, backed-up drain, renovation needs.",
              },
              {
                step: "02",
                title: "We capture details",
                desc: "Name, phone, address, and job specifics so we can give you a straight, honest answer.",
              },
              {
                step: "03",
                title: "A Wood plumber calls",
                desc: "Woody or Chip reviews your request and calls you directly. No middleman, no runaround.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="step-card rounded-xl border border-white/[0.07] bg-white/[0.04] p-6 text-center"
              >
                <span className="mb-3 inline-block font-display text-3xl text-amber-400/40">
                  {s.step}
                </span>
                <h4 className="mb-2 font-display text-lg text-white">
                  {s.title}
                </h4>
                <p className="text-sm leading-relaxed text-navy-200/70">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ CTA / BOOKING ═══════════════════════ */}
      <section className="relative bg-warmwhite py-20 sm:py-28" id="contact">
        <div className="mx-auto max-w-6xl px-6">
          <div className="overflow-hidden rounded-2xl border border-navy-100/60 bg-white shadow-xl shadow-navy-900/[0.04]">
            <div className="grid sm:grid-cols-2">
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-px w-8 bg-amber" />
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-amber">
                    Get in Touch
                  </span>
                </div>
                <h2 className="font-display text-3xl text-navy-900 sm:text-4xl">
                  Need a plumber you can trust?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-navy-400">
                  Call the Wood family directly. Same honest service since
                  1964, same fair prices, same family. We&apos;re right here
                  in Arlington — your neighbors.
                </p>
                <a
                  href="tel:9047256367"
                  className="mt-8 inline-flex w-fit items-center gap-3 rounded-xl bg-amber-500 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-amber-500/15 transition-all hover:bg-amber-600 hover:shadow-amber-500/25 hover:translate-y-[-1px]"
                >
                  <PhoneIcon />
                  Call (904) 725-6367
                </a>
                <p className="mt-4 text-xs text-navy-300">
                  mikewoodplumbing@gmail.com
                </p>
              </div>

              <div className="border-t border-navy-100/60 bg-parchment/50 p-8 sm:border-l sm:border-t-0 sm:p-12">
                <Accordion className="w-full">
                  <AccordionItem value="hours" className="border-navy-100/60">
                    <AccordionTrigger className="font-display text-navy-900 hover:text-amber hover:no-underline">
                      Service Hours
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-navy-400">
                      Monday – Friday: 8 AM – 5 PM
                      <br />
                      Emergency calls answered after hours.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="areas" className="border-navy-100/60">
                    <AccordionTrigger className="font-display text-navy-900 hover:text-amber hover:no-underline">
                      Service Areas
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-navy-400">
                      Greater Arlington (32211), Jacksonville metro, and
                      surrounding communities. Call us — if we can get there,
                      we will.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="emergency" className="border-navy-100/60">
                    <AccordionTrigger className="font-display text-navy-900 hover:text-amber hover:no-underline">
                      Emergency Plumbing
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-navy-400">
                      Burst pipe? Flooding? Sewer backup? Call us right away
                      at (904) 725-6367. We prioritize emergencies and will
                      get a plumber to you as fast as possible.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="licensing" className="border-0">
                    <AccordionTrigger className="font-display text-navy-900 hover:text-amber hover:no-underline">
                      Licensing & Experience
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-navy-400">
                      Walter &quot;Woody&quot; Wood and Chip Wood are both
                      licensed master plumbers with decades of hands-on
                      experience. Family-owned since 1964.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ FOOTER ═══════════════════════ */}
      <footer className="bg-navy-950 py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="year-stamp h-14 w-14 border-amber-400/25 text-amber-300/80">
                <span className="text-[8px] uppercase tracking-[0.15em] text-amber-400/50">Est.</span>
                <span className="font-display text-sm font-bold">1964</span>
              </div>
              <div>
                <span className="block font-display text-base text-white">
                  Mike Wood Plumbing Co.
                </span>
                <span className="block text-xs text-navy-300/60">
                  Arlington, Jacksonville, FL
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 sm:items-end">
              <a
                href="tel:9047256367"
                className="font-display text-base text-amber-300/90 transition-colors hover:text-amber-200"
              >
                (904) 725-6367
              </a>
              <a
                href="mailto:mikewoodplumbing@gmail.com"
                className="text-xs text-navy-300/50 transition-colors hover:text-navy-200"
              >
                mikewoodplumbing@gmail.com
              </a>
            </div>
          </div>

          <div className="my-8 h-px bg-gradient-to-r from-transparent via-amber-400/15 to-transparent" />

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-navy-400/50">
              &copy; {new Date().getFullYear()} Mike Wood Plumbing Co. All rights
              reserved.
            </p>
            <a
              href="https://www.facebook.com/mikewoodplumbing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-navy-400/50 transition-colors hover:text-amber-300/70"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Follow us on Facebook
            </a>
          </div>
        </div>
      </footer>

      <VoiceWidget />
    </main>
  );
}
