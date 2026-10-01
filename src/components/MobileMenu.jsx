import { X } from 'lucide-react'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import { navLinks } from '../data/nav.js'

export default function MobileMenu({ open, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-cactus-950/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`absolute right-0 top-0 h-full w-[82%] max-w-sm bg-sand-50 shadow-2xl transition-transform duration-300 flex flex-col ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-cactus-700/10">
          <Logo className="h-9" />
          <button
            onClick={onClose}
            aria-label="Fechar menu"
            className="p-2 -mr-2 text-cactus-800 hover:text-sunset-600"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex flex-col px-6 py-8 gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="py-3 text-lg font-medium text-cactus-900 border-b border-cactus-700/5 hover:text-sunset-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto px-6 py-8">
          <Button href="#contato" onClick={onClose} className="w-full">
            Fale conosco
          </Button>
        </div>
      </div>
    </div>
  )
}
