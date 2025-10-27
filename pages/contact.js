import Header from '../components/Header'
import Footer from '../components/Footer'
import BookingForm from '../components/BookingForm'

export default function Contact() {
  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-8 grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-2xl font-semibold text-btMaroon">Contact</h3>
          <p className="mt-2">Email: info@yourdomain.com</p>
          <p className="mt-1">Phone: +91-XXXXXXXXXX</p>
        </div>
        <div>
          <BookingForm />
        </div>
      </main>
      <Footer />
    </div>
  )
}
