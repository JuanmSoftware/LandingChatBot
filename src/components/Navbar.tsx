import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/navigation';

interface NavbarProps {
  /** Callback opcional para abrir el flujo de agendamiento (ej. abrir el chat o hacer scroll). */
  onBookClick?: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  // Estado booleano para controlar si el menú móvil está abierto o cerrado
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo minimalista de Vitta Dental */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-lg"
          aria-label="Vitta Dental - Inicio"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
            {/* Ícono SVG limpio de diente/sonrisa */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M7 3C4.8 3 3 4.9 3 7.3c0 2.1.8 4.2 1.4 6.2.7 2.2 1.1 5.5 2.6 6.5 1 .7 2-.2 2.6-2 .5-1.5 1-2.5 2.4-2.5s1.9 1 2.4 2.5c.6 1.8 1.6 2.7 2.6 2 1.5-1 1.9-4.3 2.6-6.5.6-2 1.4-4.1 1.4-6.2C21 4.9 19.2 3 17 3c-1.8 0-3.1.9-4.2 1.7a1.4 1.4 0 0 1-1.6 0C10.1 3.9 8.8 3 7 3Z" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Vitta <span className="text-teal-700">Dental</span>
          </span>
        </a>

        {/* Navegación en escritorio (oculta en móvil con `hidden md:flex`) */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA principal en escritorio + Botón hamburguesa en móvil */}
        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            onClick={onBookClick}
            className="hidden rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:inline-flex"
          >
            Agendar cita
          </a>

          {/* Botón hamburguesa: solo visible en pantallas pequeñas (`md:hidden`) */}
          <button
            type="button"
            onClick={handleToggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 md:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Renderizado condicional del menú móvil */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleCloseMenu}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-teal-700"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => {
                handleCloseMenu();
                onBookClick?.();
              }}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-500"
            >
              Agendar cita
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
