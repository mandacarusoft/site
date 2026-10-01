import { Github, Instagram, Linkedin } from 'lucide-react'
import Logo from './Logo.jsx'
import { navLinks, socialLinks, contactEmail } from '../data/nav.js'

export default function Footer() {
  return (
    <footer className="bg-cactus-900 text-sand-100">
      <div className="content-wrap px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <Logo className="h-11 brightness-0 invert" />
            <p className="mt-5 text-sand-100/70 max-w-xs leading-relaxed">
              Software, tecnologia e soluções digitais.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white/90 mb-4">Navegação</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sand-100/70 hover:text-sunset-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white/90 mb-4">Conecte-se</h3>
            <div className="flex items-center gap-3 mb-5">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-full bg-white/5 hover:bg-sunset-500 transition-colors"
              >
                <Github size={17} />
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-full bg-white/5 hover:bg-sunset-500 transition-colors"
              >
                <Instagram size={17} />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-full bg-white/5 hover:bg-sunset-500 transition-colors"
              >
                <Linkedin size={17} />
              </a>
            </div>
            <a
              href={`mailto:${contactEmail}`}
              className="text-sm text-sand-100/70 hover:text-sunset-400 transition-colors"
            >
              {contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 text-sm text-sand-100/50">
          © 2026 MandacaruSoft. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
