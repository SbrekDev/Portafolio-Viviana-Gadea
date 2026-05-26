import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import AnimatedBackground from './AnimatedBackground'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-primary-50/30 via-white to-white">
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-primary-600 bg-primary-50/60 backdrop-blur-sm rounded-full border border-primary-200/30">
                Psicóloga · MP XXXX
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold leading-tight"
            >
              <span className="text-gray-900">Tu bienestar</span>
              <br />
              <span className="bg-gradient-to-r from-primary-900 via-primary-600 to-primary-400 bg-clip-text text-transparent">
                es mi compromiso
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-lg sm:text-xl text-gray-500 leading-relaxed max-w-lg"
            >
              Te acompaño en tu proceso de autoconocimiento y crecimiento personal con un enfoque cálido, profesional y humano.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/#contacto"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-900 to-primary-600 text-white font-medium rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(195,59,128,0.35)] hover:scale-[1.02]"
              >
                <span className="relative z-10">Agendar Consulta</span>
                <svg className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              <Link
                to="/meditacion-bienestar"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-white/60 backdrop-blur-sm border border-primary-200/50 text-primary-900 font-medium rounded-2xl transition-all duration-300 hover:border-primary-400/50 hover:bg-primary-50/40 hover:shadow-lg"
              >
                <span>Meditación & Bienestar</span>
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="flex items-center gap-6 pt-4"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-primary-200 to-primary-50 flex items-center justify-center text-xs font-semibold text-primary-600"
                  >
                    {['★', '✦', '◈'][i - 1]}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">+10 años de experiencia</p>
                <p className="text-xs text-gray-400">Acompañando procesos de cambio</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-md aspect-[3/4]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-200/20 to-primary-50/30 rounded-[3rem] transform rotate-3" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-900/5 to-transparent rounded-[3rem] transform -rotate-1" />
              <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-primary-50 to-primary-200/20 border border-primary-200/30 shadow-[0_20px_80px_rgba(137,0,79,0.1)] flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-200 to-primary-50 flex items-center justify-center">
                    <svg className="w-16 h-16 text-primary-600/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <p className="text-primary-900/40 text-sm font-medium">Fotografía profesional</p>
                  <p className="text-primary-600/30 text-xs">Viviana Gadea</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-gray-300"
        >
          <span className="text-xs tracking-widest uppercase">Descubre más</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
