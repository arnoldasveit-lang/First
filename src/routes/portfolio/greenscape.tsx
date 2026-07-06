import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/portfolio/greenscape")({
  component: GreenScapePage,
});

const services = [
  {
    title: "Lawn Care & Maintenance",
    description:
      "Regular mowing, fertilization, weed control, and seasonal cleanups to keep your lawn looking its best year-round.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
  {
    title: "Hardscaping",
    description:
      "Custom patios, walkways, retaining walls, fire pits, and outdoor kitchens designed to transform your outdoor space.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
      </svg>
    ),
  },
  {
    title: "Irrigation & Drainage",
    description:
      "Efficient sprinkler systems, drip irrigation, French drains, and grading solutions to protect your landscape.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 7.5l10.5-4.5M3.75 12l10.5-4.5M3.75 16.5l10.5-4.5M21 4.5l-5.25 2.25M21 9l-5.25 2.25M21 13.5l-5.25 2.25M21 18l-5.25 2.25" />
      </svg>
    ),
  },
  {
    title: "Garden Design",
    description:
      "Full-service garden planning and planting, from flower beds and shrubs to trees and ornamental grasses.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    title: "Tree Services",
    description:
      "Pruning, removal, stump grinding, and planting by certified arborists. Keeping your trees healthy and safe.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    title: "Seasonal Cleanups",
    description:
      "Spring and fall cleanup services including leaf removal, pruning, mulching, and winterization.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
  },
];

const galleryImages = [
  { src: "/images/portfolio/greenscape-gallery-1.jpg", alt: "Lush garden with stone pathways" },
  { src: "/images/portfolio/greenscape-gallery-2.jpg", alt: "Modern patio with fire pit" },
];

function GreenScapePage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* ─── Navigation ─── */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-emerald-200/80 bg-white/90 backdrop-blur-md dark:border-emerald-900/80 dark:bg-gray-950/90">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/portfolio/greenscape" className="flex items-center gap-2 text-xl font-bold tracking-tight text-emerald-700 dark:text-emerald-400">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
              G
            </span>
            GreenScape PDX
          </a>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#services" className="text-sm font-medium text-gray-600 transition-colors hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">Services</a>
            <a href="#gallery" className="text-sm font-medium text-gray-600 transition-colors hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">Gallery</a>
            <a href="#about" className="text-sm font-medium text-gray-600 transition-colors hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">About</a>
            <a href="#contact" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700">Get a Quote</a>
          </div>
          <a
            href="/"
            className="text-sm font-medium text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            ← Arnold's Sites
          </a>
        </nav>
      </header>

      {/* ─── Hero ─── */}
      <section className="relative flex min-h-[85dvh] items-center justify-center overflow-hidden pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/portfolio/greenscape-hero.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/85 via-emerald-900/70 to-green-950/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
            Portland's Premier Landscaping Since 2012
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Transform Your{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent">
              Outdoor Space
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 sm:text-xl">
            GreenScape PDX brings your landscape dreams to life. From custom patios
            and gardens to complete lawn care — we design, build, and maintain
            beautiful outdoor spaces across the Portland metro area.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#contact" className="rounded-xl bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all hover:bg-emerald-700">
              Free Consultation
            </a>
            <a href="#gallery" className="rounded-xl border border-white/20 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20">
              View Our Work
            </a>
          </div>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section id="services" className="bg-emerald-50 px-6 py-24 dark:bg-emerald-950/20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              Our Services
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Full-Service Landscaping
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              From design to maintenance, we handle every aspect of your outdoor space
              with expertise and care.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:shadow-emerald-600/5 dark:border-emerald-900 dark:bg-gray-950"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                  {service.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold">{service.title}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Gallery ─── */}
      <section id="gallery" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              Our Projects
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Project Gallery
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              A look at some of our favorite landscaping projects around Portland.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {galleryImages.map((img) => (
              <div key={img.src} className="group overflow-hidden rounded-2xl shadow-lg">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="bg-white p-4 dark:bg-gray-950">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── About ─── */}
      <section id="about" className="bg-emerald-50 px-6 py-24 dark:bg-emerald-950/20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              About Us
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Portland's Trusted Landscapers
            </h2>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="space-y-4 text-gray-600 dark:text-gray-400">
              <p>
                Founded in 2012, GreenScape PDX has grown from a small lawn care
                operation into one of Portland's most trusted full-service landscaping
                companies.
              </p>
              <p>
                Our team of certified landscapers, arborists, and designers brings
                over 50 years of combined experience to every project. We believe in
                sustainable practices, quality craftsmanship, and building lasting
                relationships with our clients.
              </p>
              <p>
                Whether you need a complete backyard transformation or regular
                lawn maintenance, we treat every space as if it were our own.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-950">
              <h3 className="text-lg font-bold">Why Choose GreenScape?</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Licensed, bonded & insured",
                  "Free consultations & estimates",
                  "Eco-friendly practices",
                  "Satisfaction guaranteed",
                  "Over 500 projects completed",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <svg className="h-4 w-4 flex-shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Contact ─── */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              Get in Touch
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready for a Free Consultation?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              Tell us about your project and we'll provide a free estimate within 48 hours.
            </p>
          </div>

          {formSubmitted ? (
            <div className="mx-auto mt-12 max-w-lg rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center dark:border-emerald-900 dark:bg-emerald-950/50">
              <svg className="mx-auto h-12 w-12 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">Thank You!</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                We'll be in touch within 48 hours with your free estimate.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto mt-12 max-w-lg space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                  <input type="text" id="name" required placeholder="Your name" className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                  <input type="email" id="email" required placeholder="you@email.com" className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white" />
                </div>
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Service Needed</label>
                <select id="service" required className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white">
                  <option value="">Select a service</option>
                  <option value="lawn">Lawn Care & Maintenance</option>
                  <option value="hardscaping">Hardscaping</option>
                  <option value="irrigation">Irrigation & Drainage</option>
                  <option value="garden">Garden Design</option>
                  <option value="tree">Tree Services</option>
                  <option value="other">Something else</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tell Us About Your Project</label>
                <textarea id="message" required rows={4} placeholder="Describe your outdoor space and what you're looking for..." className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white" />
              </div>
              <button type="submit" className="flex w-full items-center justify-center rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all hover:bg-emerald-700">
                Get Free Estimate
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-emerald-200 bg-emerald-50 px-6 py-8 dark:border-emerald-900 dark:bg-emerald-950/20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} GreenScape PDX. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Website by <a href="/" className="font-medium text-emerald-600 hover:underline dark:text-emerald-400">Arnold's Sites</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}