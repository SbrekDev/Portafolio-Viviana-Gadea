import ScrollReveal from './ScrollReveal'
import GlassCard from './GlassCard'

const specializations = [
  {
    title: 'Ansiedad y Estrés',
    description: 'Te ayudo a identificar las causas de tu ansiedad y desarrollar herramientas para manejarla de forma saludable.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M12 8v4m0 4h.01" />
      </svg>
    ),
  },
  {
    title: 'Autoestima y Desarrollo Personal',
    description: 'Trabajamos juntos para fortalecer tu autoconcepto y desarrollar una relación más amorosa contigo mismo.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    title: 'Depresión y Estado de Ánimo',
    description: 'Te ofrezco un espacio seguro para explorar tus emociones y encontrar nuevas formas de bienestar.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
  },
  {
    title: 'Relaciones y Vínculos',
    description: 'Exploramos patrones relacionales para construir vínculos más sanos y satisfactorios en tu vida.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" />
      </svg>
    ),
  },
]

const approach = [
  {
    number: '01',
    title: 'Escucha Activa',
    description: 'Creo un espacio donde te sientas escuchado y comprendido sin juicios.',
  },
  {
    number: '02',
    title: 'Enfoque Integrativo',
    description: 'Combino diferentes corrientes terapéuticas adaptadas a tus necesidades.',
  },
  {
    number: '03',
    title: 'Trabajo Colaborativo',
    description: 'Somos un equipo: juntos establecemos metas y trabajamos hacia tu bienestar.',
  },
  {
    number: '04',
    title: 'Acompañamiento Continuo',
    description: 'Te apoyo en cada paso del proceso, celebrando tus avances y aprendizajes.',
  },
]

export default function About() {
  return (
    <section id="sobre-mi" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-primary-50/20 to-white pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-primary-600 bg-primary-50/60 backdrop-blur-sm rounded-full border border-primary-200/30 mb-6">
              Sobre Mí
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
              Un espacio seguro para tu crecimiento
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed">
              Soy Viviana Gadea, psicóloga apasionada por el bienestar emocional. Mi objetivo es ofrecerte
              un espacio de confianza donde puedas explorar tu mundo interno, descubrir tus fortalezas y
              desarrollar las herramientas necesarias para vivir una vida más plena y significativa.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <ScrollReveal delay={0.2}>
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">Mi Enfoque</h3>
              <p className="text-gray-500 leading-relaxed">
                Creo firmemente en el potencial de cada persona para transformar su vida. Mi enfoque
                integrativo combina herramientas de la terapia cognitivo-conductual, humanista y
                mindfulness, adaptándome a las necesidades únicas de cada consultante.
              </p>
              <p className="text-gray-500 leading-relaxed">
                La relación terapéutica es el corazón de mi trabajo. Me comprometo a ofrecerte un
                espacio de calidez, respeto y confidencialidad donde puedas ser verdaderamente tú.
              </p>
              <div className="pt-4">
                <div className="inline-flex items-center gap-3 text-primary-600">
                  <span className="w-8 h-px bg-primary-400" />
                  <span className="text-sm font-medium">Lic. Viviana Gadea</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {approach.map((step) => (
                <GlassCard key={step.number} className="p-6">
                  <span className="text-3xl font-serif font-bold text-primary-200">{step.number}</span>
                  <h4 className="text-base font-semibold text-gray-900 mt-2 mb-1">{step.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
                </GlassCard>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-gray-900">Áreas de Especialización</h3>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specializations.map((spec, i) => (
            <ScrollReveal key={spec.title} delay={i * 0.1}>
              <GlassCard className="p-8 h-full">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-200/30 flex items-center justify-center text-primary-600 mb-5">
                  {spec.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{spec.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{spec.description}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
