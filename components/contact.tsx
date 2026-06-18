"use client"

import { useState } from "react"
import { ArrowRight, Mail, Phone, MapPin, CheckCircle2 } from "lucide-react"
import { FaInstagram } from "react-icons/fa"

const contactInfo = [
  {
    icon: Mail,
    label: "marceloribeirodamata1@gmail.com"
  },

  {
    icon: Phone,
    label: "62 9512-8248",
    href: "https://wa.me/5562985403863"
  },

  {
    icon: FaInstagram,
    label: "@hobby.office",
    href: "https://instagram.com/hobby.office",
  },

  {
    icon: MapPin,
    label: "Goiás - Atendimento em toda região"
  },

]

export function Contact() {
  const [sent, setSent] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    alert("HANDLESUBMIT FUNCIONOU")

    const form = e.currentTarget

    const formData = new FormData(form)

    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const company = formData.get("company") as string
    const message = formData.get("message") as string

    try {
      const response = await fetch("https://formspree.io/f/xjglyqwp", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })

      alert("STATUS: " + response.status)

      if (response.ok) {
        const texto =
          "Olá Marcelo!\n\n" +
          "*Nome:* " + name + "\n" +
          "*E-mail:* " + email + "\n" +
          "*Empresa:* " + company + "\n\n" +
          "*Mensagem:*\n" +
          message

        window.open(
          "https://wa.me/5562985403863?text=" +
          encodeURIComponent(texto),
          "_blank"
        )

        setSent(true)
        form.reset()
      } else {
        alert("Erro ao enviar formulário.")
      }
    } catch (error) {
      alert("Erro ao enviar formulário.")
    }
  }

  return (
    <section id="contato" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 rounded-2xl border border-border bg-card p-7 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Entre em contato
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold uppercase leading-tight tracking-tight text-balance sm:text-4xl">
              Vamos conversar sobre seu negócio de autopeças
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty">
              Conte um pouco sobre o seu negócio de autopeças. Retorno em até 1
              dia útil para agendarmos uma conversa sem compromisso.
            </p>

            <ul className="mt-8 grid gap-4">
              {contactInfo.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 hover:text-primary transition-colors"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/15">
                        <item.icon className="size-5" aria-hidden="true" />
                      </span>

                      <span className="text-sm text-foreground">
                        {item.label}
                      </span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/15">
                        <item.icon className="size-5" aria-hidden="true" />
                      </span>

                      <span className="text-sm text-foreground">
                        {item.label}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {sent ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-background p-10 text-center">
              <CheckCircle2 className="size-12 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-heading text-2xl font-bold">Mensagem enviada!</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">
                Obrigado pelo contato. Em breve retorno para agendarmos a nossa
                conversa.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid gap-4 rounded-lg border border-border bg-background p-6 sm:p-8"
            >
              <div className="grid gap-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Nome
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="rounded-md border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Seu nome"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="rounded-md border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                    placeholder="voce@empresa.com.br"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="company" className="text-sm font-medium">
                    Empresa
                  </label>
                  <input
                    id="company"
                    name="company"
                    className="rounded-md border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                    placeholder="Nome da empresa"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="resize-none rounded-md border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Como está a sua operação comercial hoje?"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Solicitar diagnóstico gratuito
                <ArrowRight className="size-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
