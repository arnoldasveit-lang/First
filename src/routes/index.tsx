import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    title: "Basic Info Site",
    description:
      "A clean, responsive single-page website perfect for small businesses that need an online presence fast. Includes contact form, Google Maps integration, and business hours.",
    price: "From $499",
    features: ["Single-page design", "Mobile responsive", "Contact form", "SEO basics", "1 revision round"],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    title: "Multi-Page Business Site",
    description:
      "A full multi-page website for businesses that want to showcase multiple services, team profiles, galleries, and more. Content management ready.",
    price: "From $999",
    features: ["Up to 5 pages", "Custom branding", "Blog/News section", "Image gallery", "Analytics integration", "3 revision rounds"],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
  },
  {
    title: "E-Commerce & Booking",
    description:
      "A full-featured online store or booking platform with payment processing, appointment scheduling, inventory management, and customer accounts.",
    price: "From $1,999",
    features: ["Online store / booking system", "Payment integration", "Customer accounts", "Inventory management", "Email notifications", "Unlimited revisions"],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
    ),
  },
];

const pricingTiers = [
  {
    name: "Basic",
    price: "$499",
    description: "Perfect for getting started online",
    features: ["Single-page website", "Mobile responsive design", "Contact form", "Social media links", "Basic SEO setup", "1 revision round", "1 month hosting included"],
    highlighted: false,
  },
  {
    name: "Business",
    price: "$999",
    description: "For growing businesses",
    features: ["Up to 5 pages", "Custom branding & design", "Image galleries", "Blog/News section", "Google Maps integration", "Analytics setup", "3 revision rounds", "3 months hosting included"],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "$1,999",
    description: "Full-featured online presence",
    features: ["E-commerce or booking system", "Payment gateway integration", "Customer accounts", "Inventory management", "Email notifications", "Unlimited revisions", "Priority support", "12 months hosting included"],
    highlighted: false,
  },
];

const portfolioItems = [
  {
    title: "Bella Napoli Ristorante",
    category: "Restaurant",
    description: "A warm, inviting website with online reservations, menu display, and photo gallery.",
    image: "/images/portfolio-1.jpg",
    link: "/portfolio/bella-napoli",
  },
  {
    title: "GreenScape PDX",
    category: "Landscaping",
    description: "A professional landscaping company site with services, gallery, and consultation booking.",
    image: "/images/portfolio-2.jpg",
    link: "/portfolio/greenscape",
  },
  {
    title: "BrightSmile Dental",
    category: "Healthcare",
    description: "A professional booking platform with appointment scheduling and patient portal.",
    image: "/images/portfolio-3.jpg",
    link: "#contact",
  },
];

function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* ─── Navigation ─── */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/80 bg-white/90 backdrop-blur-md dark:border-gray-800/80 dark:bg-gray-950/90">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
              A
            </span>
            Arnold's Sites
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 transition-colors hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-200 bg-white px-6 pb-4 pt-2 dark:border-gray-800 dark:bg-gray-950 md:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-gray-600 transition-colors hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Get a Quote
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ─── Hero Section ─── */}
      <section
        id="hero"
        className="relative flex min-h-dvh items-center justify-center overflow-hidden pt-16"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/85 via-gray-900/70 to-indigo-950/80 dark:from-gray-950/90 dark:via-gray-950/80 dark:to-indigo-950/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
            AI-Powered Web Development
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Modern Websites for{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Local Businesses
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 sm:text-xl">
            We build fast, beautiful, responsive websites using cutting-edge AI tools — 
            at a fraction of the cost and time of traditional agencies. Your brand, 
            your vision, delivered in days, not months.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-600/30"
            >
              Start Your Project
            </a>
            <a
              href="#portfolio"
              className="rounded-xl border border-white/20 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              View Our Work
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400">
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Delivery in days
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Affordable pricing
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Custom-tailored design
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="h-6 w-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </section>

      {/* ─── Services Section ─── */}
      <section id="services" className="bg-gray-50 px-6 py-24 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              What We Offer
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              From simple info pages to full e-commerce platforms — we've got you covered.
              Every site is mobile-first, SEO-optimized, and built with modern tech.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg hover:shadow-indigo-600/5 dark:border-gray-800 dark:bg-gray-950"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                  {service.icon}
                </div>
                <h3 className="mt-6 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 text-gray-600 dark:text-gray-400">{service.description}</p>
                <p className="mt-4 text-lg font-semibold text-indigo-600 dark:text-indigo-400">
                  {service.price}
                </p>
                <ul className="mt-6 space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <svg className="h-4 w-4 flex-shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Pricing Section ─── */}
      <section id="pricing" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              Pricing
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Transparent Pricing
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              No hidden fees, no surprises. Choose the plan that fits your business, 
              with optional monthly maintenance retainers available.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl border p-8 transition-all ${
                  tier.highlighted
                    ? "border-indigo-500 bg-indigo-50 shadow-xl shadow-indigo-600/10 dark:border-indigo-500 dark:bg-indigo-950/50"
                    : "border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold">{tier.name}</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{tier.description}</p>
                <p className="mt-6">
                  <span className="text-4xl font-extrabold">{tier.price}</span>
                  <span className="ml-1 text-sm text-gray-500">one-time</span>
                </p>
                <ul className="mt-8 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <svg className="h-4 w-4 flex-shrink-0 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 flex w-full items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
                    tier.highlighted
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-700"
                      : "border border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-950"
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-500">
            All plans include free hosting for the first month. Monthly maintenance retainers 
            starting at $29/month. Need something custom?{" "}
            <a href="#contact" className="text-indigo-600 hover:underline dark:text-indigo-400">
              Let's talk
            </a>
            .
          </p>
        </div>
      </section>

      {/* ─── Portfolio Section ─── */}
      <section id="portfolio" className="bg-gray-50 px-6 py-24 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              Our Work
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Recent Projects
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              We've helped local businesses across industries establish a stunning online 
              presence. Here are a few of our favorite projects.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {portfolioItems.map((item) => (
              <a
                key={item.title}
                href={item.link}
                className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-xl dark:border-gray-800 dark:bg-gray-950"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── About Section ─── */}
      <section id="about" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                About Us
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Why Arnold's Sites?
              </h2>
              <div className="mt-6 space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  We believe every local business deserves a professional online presence — 
                  without the $5,000 agency price tag or the three-month waiting period.
                </p>
                <p>
                  <strong className="font-semibold text-gray-900 dark:text-white">How we do it:</strong>{" "}
                  We combine cutting-edge AI tools with expert design to build stunning, 
                  responsive websites in a fraction of the traditional time. This lets us 
                  deliver high-quality results at prices small businesses can actually afford.
                </p>
                <p>
                  <strong className="font-semibold text-gray-900 dark:text-white">What makes us different:</strong>{" "}
                  We're not a template mill. Every site is custom-tailored to your brand, 
                  your industry, and your goals. We take the time to understand your 
                  business before we write a single line of code.
                </p>
                <p>
                  Our process is transparent, our pricing is upfront, and our work is 
                  backed by a satisfaction guarantee. Your website launches when we say 
                  it will — no excuses, no delays.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gray-200 pt-8 dark:border-gray-800">
                <div className="text-center">
                  <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">48h</p>
                  <p className="text-sm text-gray-500">Avg. delivery time</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">100%</p>
                  <p className="text-sm text-gray-500">Client satisfaction</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">15+</p>
                  <p className="text-sm text-gray-500">Sites delivered</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl bg-gradient-to-br from-indigo-100 to-cyan-100 p-8 dark:from-indigo-950 dark:to-cyan-950">
                <h3 className="text-lg font-bold">Our Tech Stack</h3>
                <div className="mt-4 space-y-3">
                  {[
                    { label: "React + TanStack Start", desc: "Modern, fast frontend framework" },
                    { label: "Tailwind CSS", desc: "Beautiful, responsive designs out of the box" },
                    { label: "AI-Assisted Development", desc: "Faster builds without sacrificing quality" },
                    { label: "Mobile-First Approach", desc: "Every site looks great on any device" },
                    { label: "SEO Optimized", desc: "Built to rank well from day one" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3 rounded-xl bg-white/70 p-4 dark:bg-gray-900/70">
                      <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.label}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Contact Section ─── */}
      <section id="contact" className="bg-gray-50 px-6 py-24 dark:bg-gray-900/50">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              Get in Touch
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              Tell us about your project and we'll get back to you within 24 hours 
              with a custom proposal. No commitment, no pressure.
            </p>
          </div>

          {formSubmitted ? (
            <div className="mx-auto mt-12 max-w-lg rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center dark:border-emerald-900 dark:bg-emerald-950/50">
              <svg className="mx-auto h-12 w-12 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">Thank You!</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                We've received your message and will be in touch within 24 hours. 
                We can't wait to hear about your project!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto mt-12 max-w-lg space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Business Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="Your business name"
                  className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:placeholder-gray-500"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="you@business.com"
                  className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:placeholder-gray-500"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Service Interested In
                </label>
                <select
                  id="service"
                  required
                  className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                >
                  <option value="">Select a service</option>
                  <option value="basic">Basic Info Site</option>
                  <option value="business">Multi-Page Business Site</option>
                  <option value="premium">E-Commerce / Booking</option>
                  <option value="other">Something else</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Tell Us About Your Project
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Tell us about your business, what you're looking for, and any specific features you need..."
                  className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:placeholder-gray-500"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700 hover:shadow-xl"
              >
                Send Message
                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.75 12.75 12 21 20.25 12.75 18 12M12 3v15" />
                </svg>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section className="bg-indigo-600 px-6 py-16 dark:bg-indigo-800">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your Website Is Just a Conversation Away
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">
            No templates, no cookie-cutter solutions. Just a beautiful, custom website 
            built for your business at a price you'll love.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-700 shadow-lg transition-all hover:bg-indigo-50 hover:shadow-xl"
          >
            Get Your Free Quote
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-gray-200 bg-white px-6 py-12 dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div>
              <a href="#" className="flex items-center gap-2 text-lg font-bold">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                  A
                </span>
                Arnold's Sites
              </a>
              <p className="mt-2 max-w-xs text-sm text-gray-500">
                Modern websites for local businesses. Fast, affordable, AI-powered.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-gray-500">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-400 dark:border-gray-800">
            <p>&copy; {new Date().getFullYear()} Arnold's Sites. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}