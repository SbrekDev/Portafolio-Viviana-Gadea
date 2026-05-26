import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import GlassCard from './GlassCard'

const services = [
  {
    title: 'Terapia Individual',
    description: 'Sesiones personalizadas para trabajar tus inquietudes emocionales en un entorno de confianza y confidencialidad.',
    benefits: ['Espacio seguro y privado', 'Enfoque personalizado', 'Herramientas prácticas', 'Seguimiento continuo'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    title: 'Terapia Online',
    description: 'Accede a sesiones desde la comodidad de tu hogar a través de videollamada segura. Misma calidad, misma calidez.',
    benefits: ['Desde cualquier lugar', 'Horarios flexibles', 'Sin desplazamientos', 'Misma efectividad'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
      </svg>
    ),
  },
  {
    title: 'Terapia Presencial',
    description: 'Sesiones cara a cara en un consultorio diseñado para que te sientas cómodo y en confianza.',
    benefits: ['Consultorio cálido', 'Conexión directa', 'Zona céntrica', 'Estacionamiento'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    title: 'Talleres y Grupos',
    description: 'Espacios grupales para trabajar habilidades específicas y compartir experiencias con otros.',
    benefits: ['Aprendizaje grupal', 'Contenido práctico', 'Grupos reducidos', 'Material incluido'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
]

const modalities = [
  {
    title: 'Presencial',
    location: 'Consultorio en zona céntrica',
    detail: 'Martes y Jueves',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    title: 'Online',
    location: 'Videollamada segura',
    detail: 'Lunes, Miércoles y Viernes',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="servicios" className="relative py-28 sm:py-36 overflow-hidden bg-gradient-to-b from-white to-primary-50/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-primary-600 bg-primary-50/60 backdrop-blur-sm rounded-full border border-primary-200/30 mb-6">
              Servicios
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
              ¿Cómo puedo ayudarte?
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed">
              Ofrezco diferentes modalidades de atención para adaptarme a tus necesidades y estilo de vida.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 0.1}>
              <GlassCard className="p-8 h-full group">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-200/30 flex items-center justify-center text-primary-600 mb-5 group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{service.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{service.description}</p>
                <ul className="space-y-2">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-3">Modalidades de Atención</h3>
              <p className="text-gray-500">Elige la opción que mejor se adapte a ti</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {modalities.map((mod, i) => (
                <motion.div
                  key={mod.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="relative bg-white rounded-2xl p-8 border border-primary-100/50 shadow-sm hover:shadow-lg hover:border-primary-200/30 transition-all duration-500 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-50 to-primary-200/30 flex items-center justify-center text-primary-600 flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                      {mod.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">{mod.title}</h4>
                      <p className="text-sm text-gray-400 mb-2">{mod.location}</p>
                      <span className="inline-block text-xs font-medium text-primary-600 bg-primary-50 rounded-full px-3 py-1">
                        {mod.detail}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
