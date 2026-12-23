import { CalendarCheck, ScanLine, ShieldCheck, Sparkles, Star, Users } from 'lucide-react';

interface HeroProps {
  /** Callback opcional para el botón primario "Agendar valoración". */
  onBookClick?: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/60 via-white to-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Grid responsive: 1 columna en móvil, 2 columnas en desktop (`lg:grid-cols-2`) */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          {/* Columna izquierda: Propuesta de valor, CTAs y sellos de confianza */}
          <div className="max-w-xl">
            {/* Badge tipo píldora */}
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-teal-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Odontología estética y sin dolor · Bogotá</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
              Tu sonrisa en manos expertas,{' '}
              <span className="text-teal-700">sin miedo ni sorpresas</span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Combinamos diagnóstico digital 3D, especialistas certificados y una atención cálida y
              transparente para que cuidar tu salud dental sea una experiencia tranquila.
            </p>

            {/* Grupo de CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contacto"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Agendar valoración
              </a>

              <a
                href="#tratamientos"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2"
              >
                Ver tratamientos
              </a>
            </div>

            {/* 3 métricas / sellos rápidos de confianza */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-7 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">+1,500</p>
                  <p className="text-xs text-slate-600">Pacientes atendidos</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <ScanLine className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">Tecnología 3D</p>
                  <p className="text-xs text-slate-600">Escáner intraoral</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">Urgencias</p>
                  <p className="text-xs text-slate-600">Atención el mismo día</p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha: Tarjeta visual limpia con imagen clínica y tarjeta flotante */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80"
                alt="Consultorio odontológico moderno y luminoso en Vitta Dental"
                className="h-[380px] w-full object-cover sm:h-[440px]"
              />
            </div>

            {/* Tarjeta flotante inferior izquierda */}
            <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm backdrop-blur-sm sm:absolute sm:bottom-5 sm:left-5 sm:right-5 sm:mt-0">
              <div className="flex items-center gap-3">
                <span className="flex h-2.5 w-2.5 rounded-full bg-teal-500 ring-4 ring-teal-100" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Próxima disponibilidad</p>
                  <p className="text-sm font-semibold text-slate-900">Hoy · 3:30 p. m. y 5:00 p. m.</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 border border-slate-200">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span className="text-sm font-bold text-slate-900">4.9</span>
                <span className="text-xs text-slate-500">(320+)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
