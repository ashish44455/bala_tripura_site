export default function Hero() {
  return (
    <section className="relative">
      <div className="hero-overlay absolute inset-0 opacity-95"></div>
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-20 px-6">
        <div className="flex justify-center md:justify-start">
          <img src="/images/deity.svg" alt="Bala Tripura Sundari" className="w-80 md:w-[420px] object-contain drop-shadow-lg" />
        </div>
        <div className="text-right md:text-left">
          <h1 className="text-4xl md:text-5xl font-semibold text-btCream leading-tight">
            Illuminate Your Path with the Blessings of Bala Tripura Sundari
          </h1>
          <p className="mt-4 text-btCream/80 max-w-md">
            Spiritual guidance through astrology, vastu, numerology and pilgrimages to the Ashtadasa Shakti Peethas.
          </p>
          <div className="mt-6">
            <a href="/contact" className="inline-block bg-gradient-to-r from-btGold to-btOrange text-btMaroon px-6 py-3 rounded-full font-medium shadow-md">Book a Consultation</a>
            <a href="/shakti" className="ml-4 inline-block text-btCream underline">Explore Shakti Peethas</a>
          </div>
        </div>
      </div>
    </section>
  );
}
