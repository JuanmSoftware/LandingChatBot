import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

export function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        {/* Próximas secciones que iremos construyendo paso a paso:
            - Tratamientos (#tratamientos) -> ¡Tu primer reto!
            - Por qué elegirnos (#por-que-elegirnos)
            - Preguntas frecuentes (#preguntas-frecuentes)
            - Footer / Contacto (#contacto)
            - Chatbot IA flotante
        */}
      </main>
    </div>
  );
}

export default App;
