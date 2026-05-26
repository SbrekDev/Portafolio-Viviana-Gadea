import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import GlassCard from '../components/GlassCard'

const quotes = [
  {
    text: "La paz no es algo que deseas, es algo que creas, algo que haces, algo que eres.",
    author: "Buda",
  },
  {
    text: "La quietud no es la ausencia de ruido, sino la presencia de ti mismo.",
    author: "Eckhart Tolle",
  },
  {
    text: "Respira profundamente: cada inhalación te llena de vida, cada exhalación te libera.",
    author: "Anónimo",
  },
  {
    text: "Tu mente es un jardín, tus pensamientos son las semillas. Cultiva flores, no malas hierbas.",
    author: "Buda",
  },
  {
    text: "La meditación no es evasión, es un encuentro contigo mismo.",
    author: "Jon Kabat-Zinn",
  },
]

const routines = [
  {
    title: 'Rutina de Relajación Matutina',
    description: 'Comienza tu día con calma y claridad mental. Esta rutina de 10 minutos te ayudará a establecer una intención positiva.',
    duration: '10 min',
    icon: '🌅',
    steps: [
      'Siéntate cómodamente y cierra los ojos',
      'Respira profundamente 5 veces',
      'Observa tus pensamientos sin juzgarlos',
      'Establece una intención para el día',
      'Sonríe suavemente y abre los ojos',
    ],
  },
  {
    title: 'Ejercicios de Respiración',
    description: 'Técnicas de respiración consciente para reducir la ansiedad y encontrar calma en momentos de estrés.',
    duration: '5 min',
    icon: '🫁',
    steps: [
      'Inhala por la nariz contando hasta 4',
      'Sostén el aire contando hasta 4',
      'Exhala lentamente por la boca contando hasta 6',
      'Repite 8 veces',
      'Vuelve a tu respiración natural',
    ],
  },
  {
    title: 'Reducción de Ansiedad',
    description: 'Técnicas efectivas basadas en mindfulness para gestionar la ansiedad y recuperar la tranquilidad.',
    duration: '15 min',
    icon: '🕊️',
    steps: [
      'Encuentra un lugar tranquilo',
      'Enfócate en tu respiración',
      'Identifica la sensación de ansiedad sin resistirla',
      'Visualiza cómo se disuelve con cada exhalación',
      'Repite: "Estoy seguro, estoy calmado"',
    ],
  },
  {
    title: 'Gestión del Estrés',
    description: 'Herramientas prácticas para manejar el estrés diario y mantener el equilibrio emocional.',
    duration: '10 min',
    icon: '🌿',
    steps: [
      'Toma conciencia de tu cuerpo y tensiones',
      'Relaja conscientemente cada grupo muscular',
      'Imagina que el estrés fluye fuera de ti',
      'Repite afirmaciones positivas',
      'Agradece este momento para ti',
    ],
  },
  {
    title: 'Mejora del Sueño',
    description: 'Rutina nocturna para preparar tu mente y cuerpo para un descanso reparador y profundo.',
    duration: '20 min',
    icon: '🌙',
    steps: [
      'Apaga pantallas 30 minutos antes',
      'Prepara un ambiente oscuro y fresco',
      'Realiza una respiración abdominal profunda',
      'Visualiza un lugar tranquilo y seguro',
      'Permite que el sueño llegue naturalmente',
    ],
  },
  {
    title: 'Concentración y Enfoque',
    description: 'Ejercicios mentales para mejorar la concentración, la claridad mental y la productividad consciente.',
    duration: '8 min',
    icon: '🎯',
    steps: [
      'Siéntate erguido pero relajado',
      'Elige un punto de enfoque (la respiración)',
      'Cuando tu mente divague, vuelve suavemente',
      'Observa sin frustración',
      'Practica la paciencia contigo mismo',
    ],
  },
]

const healthyHabits = [
  {
    title: 'Bienestar Emocional',
    tips: [
      'Reconoce y valida tus emociones sin juzgarlas',
      'Lleva un diario de gratitud diario',
      'Permítete sentir sin culpa',
      'Celebra tus pequeños logros',
      'Establece límites saludables',
    ],
  },
  {
    title: 'Autocuidado Diario',
    tips: [
      'Dedica al menos 15 minutos al día para ti',
      'Mantén una rutina de sueño regular',
      'Muévete: camina, estírate, baila',
      'Alimenta tu cuerpo conscientemente',
      'Desconéctate digitalmente una hora al día',
    ],
  },
  {
    title: 'Prácticas de Mindfulness',
    tips: [
      'Come con atención plena, saboreando cada bocado',
      'Practica la escucha consciente con los demás',
      'Observa la naturaleza a tu alrededor',
      'Haz una cosa a la vez con presencia total',
      'Termina el día con una reflexión amable',
    ],
  },
  {
    title: 'Rutinas Saludables',
    tips: [
      'Despiértate y acuéstate a horarios regulares',
      'Incorpora pausas activas en tu jornada',
      'Hidrátate adecuadamente durante el día',
      'Crea un espacio de calma en tu hogar',
      'Cultiva relaciones que te nutran',
    ],
  },
]

function QuoteSection() {
  const [currentQuote, setCurrentQuote] = useState(0)

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % quotes.length)
  }

  return (
    <section className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-50/20 via-white to-primary-50/10" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <motion.div
          key={currentQuote}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="flex justify-center">
            <span className="text-6xl font-serif text-primary-200">"</span>
          </div>
          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-gray-900 leading-relaxed">
            {quotes[currentQuote].text}
          </blockquote>
          <p className="text-lg text-primary-600 font-medium">
            — {quotes[currentQuote].author}
          </p>
        </motion.div>

        <div className="flex items-center justify-center gap-3 mt-10">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentQuote(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === currentQuote ? 'bg-primary-600 w-8' : 'bg-primary-200 hover:bg-primary-400'
              }`}
              aria-label="Cambiar cita"
            />
          ))}
        </div>

        <div className="mt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={nextQuote}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-primary-600 bg-primary-50/80 backdrop-blur-sm rounded-full border border-primary-200/30 hover:bg-primary-100/50 transition-all duration-300"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Nueva Inspiración
          </motion.button>
        </div>
      </div>
    </section>
  )
}

function RoutineCard({ routine, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white/60 backdrop-blur-xl border border-primary-50/50 rounded-2xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(137,0,79,0.06)] hover:shadow-[0_16px_48px_rgba(137,0,79,0.12)] hover:border-primary-200/30 transition-all duration-500 group cursor-pointer"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start gap-4">
        <span className="text-3xl flex-shrink-0">{routine.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <h4 className="text-lg font-semibold text-gray-900">{routine.title}</h4>
            <span className="flex-shrink-0 text-xs font-medium text-primary-600 bg-primary-50 rounded-full px-3 py-1 whitespace-nowrap">
              {routine.duration}
            </span>
          </div>
          <p className="text-sm text-gray-400 mt-2 leading-relaxed">{routine.description}</p>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <ul className="mt-5 space-y-2.5 pt-4 border-t border-primary-100/50">
                  {routine.steps.map((step, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 text-sm text-gray-500"
                    >
                      <span className="w-5 h-5 rounded-full bg-gradient-to-br from-primary-50 to-primary-200/30 flex items-center justify-center text-[10px] font-semibold text-primary-600 flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {step}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-1 mt-4 text-xs text-primary-400 group-hover:text-primary-600 transition-colors">
            <span>{expanded ? 'Ocultar pasos' : 'Ver pasos'}</span>
            <motion.svg
              animate={{ rotate: expanded ? 180 : 0 }}
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </motion.svg>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function HabitCard({ habit, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white/60 backdrop-blur-xl border border-primary-50/50 rounded-2xl p-6 shadow-[0_8px_32px_rgba(137,0,79,0.06)] hover:shadow-[0_12px_40px_rgba(137,0,79,0.1)] transition-all duration-500 cursor-pointer"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-center justify-between gap-3">
        <h4 className="text-base font-semibold text-gray-900">{habit.title}</h4>
        <motion.svg
          animate={{ rotate: expanded ? 180 : 0 }}
          className="w-4 h-4 text-primary-400 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </motion.svg>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <ul className="mt-4 space-y-2.5">
              {habit.tips.map((tip, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 text-sm text-gray-500"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 flex-shrink-0 mt-2" />
                  {tip}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function MeditationWellness() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-gradient-to-b from-primary-50/40 via-white to-white">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-[0.08]"
            style={{
              background: 'radial-gradient(circle, #c33b80 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              x: [0, -30, 0],
              y: [0, 20, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-[30rem] h-[30rem] rounded-full opacity-[0.06]"
            style={{
              background: 'radial-gradient(circle, #89004f 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.15, 1],
              x: [0, 30, 0],
              y: [0, -20, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs text-primary-600 hover:text-primary-400 transition-colors mb-8"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7 7l-7-7 7-7" />
                </svg>
                Volver al inicio
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-primary-600 bg-primary-50/60 backdrop-blur-sm rounded-full border border-primary-200/30 mb-6">
                Meditación & Bienestar
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold"
            >
              <span className="text-gray-900">Encuentra tu</span>
              <br />
              <span className="bg-gradient-to-r from-primary-900 via-primary-600 to-primary-400 bg-clip-text text-transparent">
                equilibrio interior
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto"
            >
              La meditación y el mindfulness son herramientas poderosas para cultivar la paz interior,
              reducir el estrés y conectar con tu esencia. Descubre prácticas guiadas para tu bienestar.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-6 pt-4"
            >
              {[
                { label: 'Reduce el estrés', value: '73%' },
                { label: 'Mejora el sueño', value: '2x' },
                { label: 'Aumenta el enfoque', value: '85%' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-serif font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-6">
                Beneficios de la Meditación
              </h2>
              <p className="text-lg text-gray-500 leading-relaxed">
                Incorporar la meditación a tu rutina diaria transforma tu relación con la mente y las emociones.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Paz Interior',
                desc: 'Cultiva un estado de calma y serenidad que te acompañe en tu día a día.',
                gradient: 'from-primary-50 to-primary-200/20',
              },
              {
                title: 'Claridad Mental',
                desc: 'Ordena tus pensamientos y mejora tu capacidad de tomar decisiones conscientes.',
                gradient: 'from-primary-50 to-primary-200/20',
              },
              {
                title: 'Equilibrio Emocional',
                desc: 'Desarrolla una relación más saludable con tus emociones y aprende a gestionarlas.',
                gradient: 'from-primary-50 to-primary-200/20',
              },
              {
                title: 'Conexión Contigo',
                desc: 'Profundiza en el autoconocimiento y fortalece tu vínculo con tu ser interior.',
                gradient: 'from-primary-50 to-primary-200/20',
              },
            ].map((benefit, i) => (
              <ScrollReveal key={benefit.title} delay={i * 0.1}>
                <GlassCard className="p-8 text-center">
                  <div className={`w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center`}>
                    <span className="text-primary-600 text-xl font-serif">
                      {['☮', '✦', '⚖', '◎'][i]}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-gray-900 mb-2">{benefit.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{benefit.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Routines */}
      <section className="relative py-28 sm:py-36 overflow-hidden bg-gradient-to-b from-white to-primary-50/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-primary-600 bg-primary-50/60 backdrop-blur-sm rounded-full border border-primary-200/30 mb-6">
                Rutinas Guiadas
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-6">
                Prácticas para tu bienestar
              </h2>
              <p className="text-lg text-gray-500 leading-relaxed">
                Explora estas rutinas diseñadas para diferentes momentos y necesidades. Haz clic en cada una para ver los pasos.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {routines.map((routine, i) => (
              <RoutineCard key={routine.title} routine={routine} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Healthy Habits */}
      <section className="py-28 sm:py-36 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-primary-600 bg-primary-50/60 backdrop-blur-sm rounded-full border border-primary-200/30 mb-6">
                Hábitos Saludables
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-6">
                Pequeños cambios, grandes transformaciones
              </h2>
              <p className="text-lg text-gray-500 leading-relaxed">
                Incorpora estos hábitos a tu vida diaria y nota la diferencia en tu bienestar emocional.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {healthyHabits.map((habit, i) => (
              <HabitCard key={habit.title} habit={habit} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Quotes */}
      <QuoteSection />

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-b from-primary-50/20 to-white">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <ScrollReveal>
            <div className="space-y-8">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900">
                ¿Listo para comenzar tu viaje?
              </h2>
              <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
                La terapia es un espacio de transformación. Te invito a dar el primer paso hacia una vida más plena y consciente.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="/#contacto"
                  className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-900 to-primary-600 text-white font-medium rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(195,59,128,0.35)] hover:scale-[1.02]"
                >
                  <span className="relative z-10">Agendar Consulta</span>
                  <svg className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <Link
                  to="/"
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-white/60 backdrop-blur-sm border border-primary-200/50 text-primary-900 font-medium rounded-2xl transition-all duration-300 hover:border-primary-400/50 hover:bg-primary-50/40 hover:shadow-lg"
                >
                  <span>Volver al Inicio</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
