import { useState } from 'react'
import { Mail, Send, CheckCircle2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Button from '../components/Button.jsx'
import { contactEmail } from '../data/nav.js'

const initialForm = {
  nome: '',
  email: '',
  whatsapp: '',
  empresa: '',
  mensagem: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()

    // TODO: conectar a uma API Node.js (ex: POST /api/contato) quando disponível.
    // Sugestão de payload: { nome, email, whatsapp, empresa, mensagem }
    console.log('Formulário de contato:', form)

    setSent(true)
    setForm(initialForm)
  }

  return (
    <section id="contato" className="section-pad bg-sand-100/60">
      <div className="content-wrap grid lg:grid-cols-5 gap-14">
        <div className="lg:col-span-2">
          <SectionHeading
            title="Vamos conversar sobre o seu projeto"
            description="Conte um pouco sobre a sua ideia e retornaremos em breve."
          />
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex items-center gap-2.5 text-sm font-medium text-cactus-800 hover:text-sunset-600 transition-colors"
          >
            <Mail size={16} className="text-sunset-500" />
            {contactEmail}
          </a>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
          <Field label="Nome" name="nome" value={form.nome} onChange={handleChange} required />
          <Field
            label="E-mail"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <Field label="WhatsApp" name="whatsapp" value={form.whatsapp} onChange={handleChange} />
          <Field label="Empresa" name="empresa" value={form.empresa} onChange={handleChange} />

          <div className="sm:col-span-2 flex flex-col gap-2">
            <label htmlFor="mensagem" className="text-sm font-medium text-cactus-800">
              Conte sobre seu projeto
            </label>
            <textarea
              id="mensagem"
              name="mensagem"
              rows={5}
              value={form.mensagem}
              onChange={handleChange}
              required
              className="rounded-xl border border-cactus-700/15 bg-white px-4 py-3 text-sm text-cactus-900 placeholder:text-cactus-700/40 focus:border-sunset-500 outline-none transition-colors resize-none"
              placeholder="Descreva a ideia, o problema ou a necessidade do seu negócio."
            />
          </div>

          <div className="sm:col-span-2 flex items-center gap-4 mt-2">
            <Button as="button" type="submit">
              Enviar mensagem
              <Send size={15} />
            </Button>
            {sent && (
              <span className="inline-flex items-center gap-2 text-sm text-cactus-700">
                <CheckCircle2 size={16} className="text-sunset-500" />
                Mensagem registrada com sucesso.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', value, onChange, required = false }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium text-cactus-800">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="rounded-xl border border-cactus-700/15 bg-white px-4 py-3 text-sm text-cactus-900 placeholder:text-cactus-700/40 focus:border-sunset-500 outline-none transition-colors"
      />
    </div>
  )
}
