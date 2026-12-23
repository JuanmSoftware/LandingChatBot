# Handoff — Proyecto "Vitta Dental" (`LandingChatBot`)

## 1. Contexto y objetivo
- **Proyecto:** Landing page de portafolio para la clínica odontológica ficticia **Vitta Dental** (Bogotá), en **React + TypeScript + Vite + Tailwind CSS v4 (`@tailwindcss/vite`) + `lucide-react`**.
- **Alcance final:** Landing clínica moderna, minimalista y luminosa (inspirada en Tend: fondo `#FFFFFF` alternado con `#F8FAFC`/`#F0F9FF`, `teal-700`/`teal-600`, textos `slate-900`/`slate-600`, fuente `Plus Jakarta Sans`) con secciones `Navbar`, `Hero`, `Tratamientos`, `Por qué elegirnos`, `Preguntas frecuentes (FAQ)`, `Footer/Contacto` y un **widget flotante de Chatbot IA** (con `src/services/chatService.ts`) para dudas frecuentes y captura de prospectos (nombre + WhatsApp + tratamiento).
- **Enfoque dual:** Desarrollar el proyecto paso a paso mientras el usuario (nivel junior a intermedio) aprende y practica React y TypeScript.

---

## 2. Método de aprendizaje acordado
- **No entregar el proyecto completo de golpe.** Avanzar bloque por bloque.
- **Dinámica "con rueditas":** El mentor construye la base bien comentada, explica los conceptos conectándolos con el código real del proyecto y luego asigna un reto concreto para que el usuario implemente la siguiente parte.
- **Code review obligatorio:** Al recibir el código del usuario, revisar qué quedó bien, qué mejorar y por qué antes de pasar al siguiente bloque.
- **Ritmo de conceptos:** Explicar de forma clara y directa (con ejemplos reales del repo: `props`, `useState`, renderizado condicional, `.map()`/`key`, eventos, TypeScript, accesibilidad y Tailwind) e introducir conceptos nuevos sobre la marcha cuando el siguiente bloque los requiera.

---

## 3. Estado actual del código
El proyecto compila sin errores (`tsc && vite build`).

- `index.html` y `src/index.css`: Carga Google Fonts (`Plus Jakarta Sans`), `scroll-smooth`, Tailwind v4 (`@import "tailwindcss";`) y estilos base (`#0f172a` sobre `#ffffff`).
- `src/types/index.ts`: Interfaz `NavLink` (`label: string`, `href: string`).
- `src/data/navigation.ts`: Arreglo `NAV_LINKS` con 4 enlaces (`Tratamientos`, `Por qué elegirnos`, `Preguntas frecuentes`, `Contacto`).
- `src/components/Navbar.tsx`: Barra `sticky` con logo SVG, enlaces renderizados con `.map()`, CTA `"Agendar cita"` y menú hamburguesa móvil controlado con `useState<boolean>(false)` y atributos `aria-*`. Recibe prop opcional `onBookClick?: () => void`.
- `src/components/Hero.tsx`: Grid responsive (`lg:grid-cols-2`) con badge, `h1`, subtítulo, 2 botones (`Agendar valoración` y `Ver tratamientos`), 3 métricas rápidas (`+1,500`, `Tecnología 3D`, `Urgencias`), imagen clínica y tarjeta flotante de disponibilidad/calificación (`4.9`). Recibe prop opcional `onBookClick?: () => void`.
- `src/App.tsx`: Ensambla `<Navbar />` y `<Hero />` (aún sin pasar `onBookClick`).
- `src/services/`: Solo contiene `.gitkeep` (reservado para `chatService.ts`).
- **Pendientes por construir:** `Tratamientos`, `Por qué elegirnos`, `FAQ`, `Footer/Contacto`, y el `Chatbot` + `chatService.ts`.

---

## 4. Conceptos ya cubiertos y brechas
- **Ya entendidos en este hilo (sobre el código real):**
  - Componentes funcionales y JSX (`className`, `{}`).
  - `props` (flujo padre → hijo, solo lectura, props opcionales `?`).
  - `useState` (estado vs variable normal, actualización funcional `(prev) => !prev`).
  - Renderizado condicional (`? :` y `&&`).
  - Listas con `.map()` y uso de `key`.
  - Manejo de eventos (`onClick` por referencia vs función flecha con `?.()`).
  - Interfaces básicas de TypeScript (`NavLink`, `NavbarProps`, `HeroProps`).
- **Brecha / pendiente de práctica:**
  - El usuario aún no ha escrito código por su cuenta en este proyecto; falta llevar estos conceptos a la práctica (interfaces para datos de dominio, arreglos tipados, `.map()` con tarjetas e íconos de `lucide-react` y grid responsive).

---

## 5. Próximo paso
Retomar exactamente en el **Reto 1 ("con rueditas"): Sección `Tratamientos` (`#tratamientos`)**:
1. Definir y exportar la interfaz `Treatment` en `src/types/index.ts` (`id`, `title`, `description`, `duration`, ícono).
2. Crear `TREATMENTS: Treatment[]` en `src/data/treatments.ts` con los 6 tratamientos (*Limpieza y prevención*, *Blanqueamiento dental*, *Ortodoncia invisible*, *Implantes dentales*, *Diseño de sonrisa*, *Urgencias odontológicas*).
3. Crear `src/components/Treatments.tsx` (fondo `bg-slate-50`, grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`, tarjetas `rounded-2xl` con badge de duración y botón de acción).
4. Conectar `<Treatments />` en `src/App.tsx` debajo de `<Hero />`.

**Acción inmediata al retomar:** Preguntar si ya tiene listo su código de `Tratamientos` para revisarlo (o acompañarlo paso a paso mientras lo escribe), y luego continuar con `Por qué elegirnos` / `FAQ` (acordeón con `useState`) y el `Chatbot IA`.
