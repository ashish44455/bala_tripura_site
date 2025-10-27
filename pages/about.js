import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About() {
  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-8">
        <h2 className="text-3xl font-semibold text-btMaroon">About Bala Tripura Sundari Seva Sadan</h2>
        <p className="mt-4 text-gray-700">Our mission is to provide spiritual guidance blending ancient wisdom with compassionate service.</p>
        <section className="mt-6">
          <h3 className="text-2xl font-medium">Our Story</h3>
          <p className="mt-2">Founder & lineage information goes here.</p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
