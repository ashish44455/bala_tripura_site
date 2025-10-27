import Header from '../components/Header'
import Footer from '../components/Footer'

const peethas = [
  { name: 'Kamakhya', loc: 'Guwahati, Assam', desc: 'One of the important Shakti Peethas.' },
  { name: 'Kedarnath', loc: 'Uttarakhand', desc: 'Historic site.' },
  // add up to 18 as needed
]

export default function Shakti() {
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-8">
        <h2 className="text-3xl font-semibold text-btMaroon">Ashtadasa Shakti Peethas</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {peethas.map(p => (
            <div key={p.name} className="p-4 border rounded shadow-sm">
              <h4 className="font-semibold">{p.name}</h4>
              <p className="text-sm text-gray-600">{p.loc}</p>
              <p className="mt-2">{p.desc}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
