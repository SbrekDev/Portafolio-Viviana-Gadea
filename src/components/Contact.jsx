import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal from './ScrollReveal'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'El nombre es obligatorio'
    if (!form.email.trim()) {
      newErrors.email = 'El email es obligatorio'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Email inválido'
    }
    if (!form.phone.trim()) {
      newErrors.phone = 'El teléfono es obligatorio'
    } else if (!/^[\d\s\-+()]{7,}$/.test(form.phone)) {
      newErrors.phone = 'Teléfono inválido'
    }
    if (!form.message.trim()) {
      newErrors.message = 'El mensaje es obligatorio'
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Mínimo 10 caracteres'
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setStatus('success')
      setForm({ name: '', email: '', phone: '', message: '' })
      setTimeout(() => setStatus(null), 5000)
    }
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const inputClass = (field) =>
    `w-full px-5 py-4 bg-white/60 backdrop-blur-sm border rounded-xl text-sm text-gray-900 placeholder:text-gray-300 transition-all duration-300 outline-none focus:ring-2 focus:ring-primary-200/50 ${
      errors[field]
        ? 'border-red-300 focus:border-red-400'
        : 'border-primary-100/50 focus:border-primary-400'
    }`

  return (
    <section id="contacto" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-50/20 via-white to-primary-50/10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal>
            <div className="space-y-8">
              <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-primary-600 bg-primary-50/60 backdrop-blur-sm rounded-full border border-primary-200/30">
                Contacto
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 leading-tight">
                Comencemos <br />
                <span className="bg-gradient-to-r from-primary-900 to-primary-400 bg-clip-text text-transparent">
                  este viaje juntos
                </span>
              </h2>
              <p className="text-lg text-gray-500 leading-relaxed max-w-md">
                Da el primer paso hacia tu bienestar. Contáctame y agendemos una primera sesión para conocernos.
              </p>

              <div className="space-y-5 pt-4">
                {[
                  {
                    label: 'Email',
                    value: 'viviana.gadea@psicologia.com',
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    ),
                  },
                  {
                    label: 'Teléfono',
                    value: '+54 11 XXXX-XXXX',
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-50/60 flex items-center justify-center text-primary-600 flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">{item.label}</p>
                      <p className="text-sm font-medium text-gray-700">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-white/70 backdrop-blur-xl border border-primary-50/50 rounded-3xl p-8 sm:p-10 shadow-[0_8px_32px_rgba(137,0,79,0.06)]"
            >
              <h3 className="text-xl font-serif font-semibold text-gray-900 mb-8">
                Solicita tu primera consulta
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <input
                    type="text"
                    placeholder="Nombre completo"
                    value={form.name}
                    onChange={handleChange('name')}
                    className={inputClass('name')}
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-red-400 text-xs mt-1.5 ml-1"
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={form.email}
                    onChange={handleChange('email')}
                    className={inputClass('email')}
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-red-400 text-xs mt-1.5 ml-1"
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <input
                    type="tel"
                    placeholder="Teléfono"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    className={inputClass('phone')}
                  />
                  <AnimatePresence>
                    {errors.phone && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-red-400 text-xs mt-1.5 ml-1"
                      >
                        {errors.phone}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <textarea
                    placeholder="Cuéntame un poco sobre ti y qué te gustaría trabajar..."
                    value={form.message}
                    onChange={handleChange('message')}
                    rows={4}
                    className={`${inputClass('message')} resize-none`}
                  />
                  <AnimatePresence>
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-red-400 text-xs mt-1.5 ml-1"
                      >
                        {errors.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-primary-900 to-primary-600 text-white font-medium rounded-xl transition-all duration-300 hover:shadow-[0_8px_30px_rgba(195,59,128,0.35)] hover:scale-[1.01] active:scale-[0.99]"
                >
                  Agendar Consulta
                </button>

                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-200/50"
                    >
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-sm text-green-700">Mensaje enviado con éxito. Te contactaré pronto.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
