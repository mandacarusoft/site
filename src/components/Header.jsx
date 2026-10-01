import { useState } from 'react'
import { Menu } from 'lucide-react'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import MobileMenu from './MobileMenu.jsx'
import useScrolled from '../hooks/useScrolled.js'
import { navLinks } from '../data/nav.js'

export default function Header() {
  const scrolled = useScrolled(20)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-sand-50/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(11,46,34,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="content-wrap flex items-center justify-between px-6 sm:px-8 lg:px-12 h-20">
        <Logo className="h-10 sm:h-11" />

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cactus-800 hover:text-sunset-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="#contato">Fale conosco</Button>
        </div>

        <button
          className="lg:hidden p-2 text-cactus-900"
          onClick={() => setMenuOpen(true)}
          aria-label="Abrir menu"
        >
          <Menu size={26} />
        </button>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
