import type { NavLink } from '../types';

/**
 * Enlaces principales del Navbar.
 * Separar los datos del componente facilita mantener y escalar la UI.
 */
export const NAV_LINKS: NavLink[] = [
  { label: 'Tratamientos', href: '#tratamientos' },
  { label: 'Por qué elegirnos', href: '#por-que-elegirnos' },
  { label: 'Preguntas frecuentes', href: '#preguntas-frecuentes' },
  { label: 'Contacto', href: '#contacto' },
];
