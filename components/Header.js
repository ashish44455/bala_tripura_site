import Link from 'next/link'

export default function Header() {
  return (
    <header className="w-full bg-transparent py-4 px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <img src="/images/logo-symbol.svg" alt="logo" className="w-12 h-12"/>
        <div className="text-xl font-semibold text-btGold">BALA TRIPURA SUNDARI</div>
      </div>

      <nav className="hidden md:flex gap-6 items-center text-btCream">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/shakti">Shakti Peethas</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/login" className="px-4 py-2 border border-btGold rounded">Login</Link>
        <div className="ml-4">
          <select defaultValue="EN" className="bg-transparent">
            <option>EN</option><option>TE</option><option>HI</option>
          </select>
        </div>
      </nav>

      <div className="md:hidden">
        <button aria-label="menu">☰</button>
      </div>
    </header>
  )
}
