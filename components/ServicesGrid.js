const items = [
  { title: 'Astrology', desc: 'Discover your destiny through Vedic wisdom.', icon: '/images/icons/astrology.svg' },
  { title: 'Vastu', desc: 'Bring balance and harmony to your living spaces.', icon: '/images/icons/vastu.svg' },
  { title: 'Numerology', desc: 'Find your lucky name and life number.', icon: '/images/icons/number.svg' },
  { title: 'Spiritual Journey', desc: 'Experience the Ashtadasa Shakti Peethas.', icon: '/images/icons/journey.svg' },
]

export default function ServicesGrid() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
      {items.map(i => (
        <div key={i.title} className="p-6 rounded-lg border border-btGold/20 bg-gradient-to-b from-transparent to-btMaroon/5 shadow-sm">
          <div className="flex items-center gap-4">
            <img src={i.icon} alt="" className="w-10 h-10" />
            <div>
              <h3 className="text-xl text-btGold font-semibold">{i.title}</h3>
              <p className="text-btCream/80">{i.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
