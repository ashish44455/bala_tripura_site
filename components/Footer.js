export default function Footer() {
  return (
    <footer className="bg-btMaroon text-btGold py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <img src="/images/logo-symbol.svg" className="w-12 h-12"/>
          <p className="mt-3 text-sm">Bala Tripura Sundari Seva Sadan — spiritual services and pilgrimages.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <ul className="text-sm space-y-1">
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Contact</h4>
          <p>Email: info@yourdomain.com</p>
          <p>Phone: +91-XXXXXXXXXX</p>
        </div>
      </div>
      <div className="text-center mt-8 text-sm opacity-80">© 2025 Bala Tripura Sundari Seva Sadan | All Rights Reserved</div>
    </footer>
  )
}
