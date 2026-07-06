import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/portfolio/bella-napoli")({
  component: BellaNapoliPage,
});

const menuItems = [
  { category: "Antipasti", items: [
    { name: "Bruschetta Classica", description: "Toasted ciabatta with fresh tomatoes, basil, and extra virgin olive oil", price: "$12" },
    { name: "Calamari Fritti", description: "Crispy fried calamari served with marinara sauce and lemon", price: "$14" },
    { name: "Caprese Salad", description: "Fresh mozzarella, vine-ripened tomatoes, basil, and balsamic glaze", price: "$13" },
  ]},
  { category: "Primi Piatti", items: [
    { name: "Spaghetti Carbonara", description: "Spaghetti with pancetta, egg, pecorino romano, and black pepper", price: "$18" },
    { name: "Penne Arrabbiata", description: "Penne in spicy tomato sauce with garlic and fresh chili", price: "$16" },
    { name: "Risotto ai Funghi", description: "Creamy Arborio rice with wild mushrooms, parmesan, and truffle oil", price: "$22" },
  ]},
  { category: "Secondi Piatti", items: [
    { name: "Pollo alla Marsala", description: "Pan-seared chicken breast in Marsala wine sauce with mushrooms", price: "$24" },
    { name: "Salmone al Limone", description: "Grilled salmon with lemon butter sauce, asparagus, and roasted potatoes", price: "$28" },
    { name: "Bistecca alla Fiorentina", description: "Grilled ribeye steak with rosemary, garlic, and roasted vegetables", price: "$36" },
  ]},
  { category: "Dolci", items: [
    { name: "Tiramisù", description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone", price: "$10" },
    { name: "Panna Cotta", description: "Vanilla panna cotta with mixed berry compote", price: "$9" },
    { name: "Gelato Artigianale", description: "House-made gelato (vanilla, chocolate, pistachio, strawberry)", price: "$8" },
  ]},
];

const galleryImages = [
  { src: "/images/portfolio/bella-gallery-1.jpg", alt: "Spaghetti Carbonara" },
  { src: "/images/portfolio/bella-gallery-2.jpg", alt: "Restaurant interior" },
];

function BellaNapoliPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* ─── Navigation ─── */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-rose-200/80 bg-white/90 backdrop-blur-md dark:border-rose-900/80 dark:bg-gray-950/90">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/portfolio/bella-napoli" className="flex items-center gap-2 text-xl font-bold tracking-tight text-rose-700 dark:text-rose-400">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600 text-sm font-bold text-white">
              BN
            </span>
            Bella Napoli
          </a>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#menu" className="text-sm font-medium text-gray-600 transition-colors hover:text-rose-600 dark:text-gray-400 dark:hover:text-rose-400">Menu</a>
            <a href="#gallery" className="text-sm font-medium text-gray-600 transition-colors hover:text-rose-600 dark:text-gray-400 dark:hover:text-rose-400">Gallery</a>
            <a href="#about" className="text-sm font-medium text-gray-600 transition-colors hover:text-rose-600 dark:text-gray-400 dark:hover:text-rose-400">About</a>
            <a href="#contact" className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-700">Reservations</a>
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
          style={{ backgroundImage: "url('/images/portfolio/bella-hero.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-rose-950/85 via-amber-950/70 to-rose-950/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-amber-400" />
            Authentic Italian Cuisine Since 1998
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-rose-300 to-amber-300 bg-clip-text text-transparent">
              Bella Napoli
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 sm:text-xl">
            Experience the warmth and flavors of Naples in the heart of Portland.
            Handcrafted pasta, wood-fired specialties, and an extensive wine list
            await you in our intimate, family-owned restaurant.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#contact" className="rounded-xl bg-rose-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-600/25 transition-all hover:bg-rose-700">
              Make a Reservation
            </a>
            <a href="#menu" className="rounded-xl border border-white/20 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20">
              View Our Menu
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
            <span className="flex items-center gap-1.5">📍 123 Italian Way, Portland, OR</span>
            <span className="flex items-center gap-1.5">📞 (503) 555-0142</span>
            <span className="flex items-center gap-1.5">🕐 Mon–Sun: 5pm–10pm</span>
          </div>
        </div>
      </section>

      {/* ─── Menu ─── */}
      <section id="menu" className="bg-amber-50 px-6 py-24 dark:bg-amber-950/20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-sm font-medium text-rose-700 dark:bg-rose-950 dark:text-rose-300">
              Our Menu
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              From Our Kitchen to Your Table
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              Every dish is made from scratch using traditional recipes and the finest
              imported Italian ingredients.
            </p>
          </div>

          <div className="mt-16 space-y-12">
            {menuItems.map((section) => (
              <div key={section.category}>
                <h3 className="text-xl font-bold text-rose-700 dark:text-rose-400">{section.category}</h3>
                <div className="mt-4 divide-y divide-amber-200 border-t border-amber-200 dark:divide-amber-900 dark:border-amber-900">
                  {section.items.map((item) => (
                    <div key={item.name} className="flex items-start justify-between py-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">{item.name}</h4>
                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                      </div>
                      <span className="ml-4 whitespace-nowrap font-semibold text-rose-600 dark:text-rose-400">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Gallery ─── */}
      <section id="gallery" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-sm font-medium text-rose-700 dark:bg-rose-950 dark:text-rose-300">
              Gallery
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              A Taste of Bella Napoli
            </h2>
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
      <section id="about" className="bg-amber-50 px-6 py-24 dark:bg-amber-950/20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-sm font-medium text-rose-700 dark:bg-rose-950 dark:text-rose-300">
              Our Story
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              A Family Tradition
            </h2>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="space-y-4 text-gray-600 dark:text-gray-400">
              <p>
                Bella Napoli Ristorante was founded in 1998 by the Rossi family, who
                brought their grandmother's recipes straight from Naples to Portland.
                What started as a small trattoria has become a beloved local institution.
              </p>
              <p>
                Every dish on our menu tells a story — from the hand-rolled pasta
                made fresh daily to the tomatoes imported from San Marzano. We source
                the finest ingredients from Italy and the Pacific Northwest to create
                an authentic dining experience.
              </p>
              <p>
                Our wine list features over 80 Italian labels, carefully selected to
                complement every course. And our wood-fired oven, imported from Naples,
                is the heart of our kitchen.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-950">
              <h3 className="text-lg font-bold">Hours & Location</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">Address:</span>
                  <span>123 Italian Way, Portland, OR 97201</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">Phone:</span>
                  <span>(503) 555-0142</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">Hours:</span>
                  <span>Mon–Sun: 5pm – 10pm</span>
                </div>
                <div className="mt-4 rounded-xl bg-rose-100 p-4 dark:bg-rose-950/50">
                  <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                    🎉 Live music every Friday & Saturday night!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Contact / Reservations ─── */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-sm font-medium text-rose-700 dark:bg-rose-950 dark:text-rose-300">
              Reservations
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Book Your Table
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              Reserve your spot for an unforgettable evening. We recommend booking
              at least 48 hours in advance for weekend dining.
            </p>
          </div>

          {formSubmitted ? (
            <div className="mx-auto mt-12 max-w-lg rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center dark:border-rose-900 dark:bg-rose-950/50">
              <svg className="mx-auto h-12 w-12 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">Reservation Request Sent!</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                We'll confirm your reservation within 24 hours. Grazie!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto mt-12 max-w-lg space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                  <input type="text" id="name" required placeholder="Your name" className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                  <input type="email" id="email" required placeholder="you@email.com" className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white" />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date</label>
                  <input type="date" id="date" required className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-colors focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white" />
                </div>
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Time</label>
                  <select id="time" required className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-colors focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white">
                    <option value="">Select time</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="17:30">5:30 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                    <option value="21:00">9:00 PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="guests" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Number of Guests</label>
                <select id="guests" required className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-colors focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white">
                  <option value="">Select guests</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7+">7+</option>
                </select>
              </div>
              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Special Requests</label>
                <textarea id="notes" rows={3} placeholder="Allergies, celebrations, seating preferences..." className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white" />
              </div>
              <button type="submit" className="flex w-full items-center justify-center rounded-xl bg-rose-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-600/25 transition-all hover:bg-rose-700">
                Request Reservation
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-rose-200 bg-amber-50 px-6 py-8 dark:border-rose-900 dark:bg-amber-950/20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} Bella Napoli Ristorante. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Website by <a href="/" className="font-medium text-rose-600 hover:underline dark:text-rose-400">Arnold's Sites</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}