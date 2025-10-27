import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Services() {
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-8">
        <h2 className="text-3xl font-semibold text-btMaroon">Services</h2>
        <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 border rounded">
            <h3 className="font-semibold">Astrology</h3>
            <p className="mt-2">Horoscope analysis, marriage compatibility, remedies.</p>
          </div>
          <div className="p-6 border rounded">
            <h3 className="font-semibold">Vastu</h3>
            <p className="mt-2">Home & office consultation, layout corrections.</p>
          </div>
          <div className="p-6 border rounded">
            <h3 className="font-semibold">Numerology</h3>
            <p className="mt-2">Name correction, lucky number, business naming.</p>
          </div>
          <div className="p-6 border rounded">
            <h3 className="font-semibold">Spiritual Journey</h3>
            <p className="mt-2">Pilgrimage planning to the Ashtadasa Shakti Peethas.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
