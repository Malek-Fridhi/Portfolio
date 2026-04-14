import { useState } from 'react'
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi'
import toast from 'react-hot-toast'
import Navbar from '../../components/public/Navbar'
import Footer from '../../components/public/Footer'
import { sendContact } from '../../utils/api'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handle = (e: any) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e: any) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return toast.error('Remplissez tous les champs')
    setLoading(true)
    try {
      await sendContact(form)
      setSent(true)
      toast.success('Message envoyé !')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      toast.error('Erreur lors de l\'envoi')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#080C10]">
      <Navbar />
      <div className="pt-24 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-xs text-primary mb-2">// contact</p>
            <h1 className="section-title text-white mb-4">Parlons de votre Projet</h1>
            <p className="text-[#8B949E] max-w-lg mx-auto">
              Disponible pour des missions freelance, CDI ou collaborations. Répondez sous 24h.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {/* Info */}
            <div className="md:col-span-2 flex flex-col gap-4">
              {[
                { icon: FiMail, label: 'Email', value: 'contact@portfolio.dev' },
                { icon: FiMapPin, label: 'Localisation', value: 'Disponible remotely' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-[#161B22] border border-[#21262D] rounded-xl p-5 flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-[#8B949E] mb-1">{label}</p>
                    <p className="text-white text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}

              <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-5 mt-2">
                <p className="font-mono text-xs text-primary mb-3">// statut</p>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm text-white">Disponible pour missions</span>
                </div>
                <p className="text-xs text-[#8B949E] mt-2">Réponse sous 24h en semaine</p>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3">
              {sent ? (
                <div className="bg-[#161B22] border border-primary/30 rounded-xl p-8 text-center h-full flex flex-col items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <FiSend size={28} className="text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">Message envoyé !</h3>
                  <p className="text-[#8B949E]">Je vous répondrai dans les plus brefs délais.</p>
                  <button onClick={() => setSent(false)} className="btn-outline text-sm py-2 px-5">
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="bg-[#161B22] border border-[#21262D] rounded-xl p-6 flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Nom *</label>
                      <input name="name" value={form.name} onChange={handle} placeholder="John Doe"
                             className="input-dark" required />
                    </div>
                    <div>
                      <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Email *</label>
                      <input name="email" type="email" value={form.email} onChange={handle} placeholder="john@example.com"
                             className="input-dark" required />
                    </div>
                  </div>
                  <div>
                    <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Sujet</label>
                    <input name="subject" value={form.subject} onChange={handle} placeholder="Proposition de mission..."
                           className="input-dark" />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Message *</label>
                    <textarea name="message" value={form.message} onChange={handle} rows={6}
                              placeholder="Décrivez votre projet..." className="input-dark resize-none" required />
                  </div>
                  <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center gap-2 mt-1">
                    {loading ? (
                      <><span className="w-4 h-4 border-2 border-[#080C10] border-t-transparent rounded-full animate-spin" /> Envoi...</>
                    ) : (
                      <><FiSend size={16} /> Envoyer le message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
