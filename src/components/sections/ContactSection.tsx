"use client"

import type React from "react"
import { useState } from "react"
import { MessageCircle, Send, User, Mail, Phone, MessageSquare, Hash } from "lucide-react"
import { Card, CardContent } from "../ui/Card"
import Button from "../ui/Button"
import Input from "../ui/Input"
import Textarea from "../ui/Textarea"
import Select from "../ui/Select"

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cpfCnpj: "",
    department: "",
    subject: "",
    message: "",
  })

  const [loading, setLoading] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    alert("Mensagem enviada com sucesso!")
    setFormData({
      name: "",
      email: "",
      phone: "",
      cpfCnpj: "",
      department: "",
      subject: "",
      message: "",
    })
    setLoading(false)
  }

  const departmentOptions = [
    { value: "", label: "Selecione o departamento" },
    { value: "comercial", label: "Comercial" },
    { value: "operacional", label: "Operacional" },
    { value: "financeiro", label: "Financeiro" },
    { value: "suporte", label: "Suporte Técnico" },
    { value: "rh", label: "Recursos Humanos" },
  ]

  const subjectOptions = [
    { value: "", label: "Selecione um assunto" },
    { value: "cotacao", label: "Solicitação de Cotação" },
    { value: "rastreamento", label: "Rastreamento de Carga" },
    { value: "reclamacao", label: "Reclamação" },
    { value: "sugestao", label: "Sugestão" },
    { value: "outros", label: "Outros" },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/20 rounded-full px-6 py-2 mb-6">
            <MessageCircle className="w-5 h-5 text-white" />
            <span className="text-white font-semibold">Contato</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Fale com a Jeolog</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Sua ponte direta com a excelência em logística</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-2xl border-0 overflow-hidden">
              <div className="bg-blue-600 text-white p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Envie sua mensagem</h3>
                <p className="text-blue-100">Preencha o formulário abaixo e entraremos em contato</p>
              </div>

              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="Nome completo *"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Digite seu nome completo"
                      required
                      icon={User}
                    />

                    <Input
                      label="Telefone * (ex.: (11) 9 9999-9999)"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="(XX) X XXXX-XXXX"
                      required
                      icon={Phone}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="E-mail *"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="Digite seu e-mail"
                      required
                      icon={Mail}
                    />

                    <Input
                      label="CPF/CNPJ *"
                      value={formData.cpfCnpj}
                      onChange={(e) => handleInputChange("cpfCnpj", e.target.value)}
                      placeholder="Ex.: 123.456.789-00 ou 12.345.678/0001-23"
                      required
                      icon={Hash}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Select
                      label="Departamento *"
                      value={formData.department}
                      onChange={(value) => handleInputChange("department", value)}
                      options={departmentOptions}
                      required
                    />

                    <Select
                      label="Assunto *"
                      value={formData.subject}
                      onChange={(value) => handleInputChange("subject", value)}
                      options={subjectOptions}
                      required
                    />
                  </div>

                  <Textarea
                    label="Mensagem *"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Digite sua mensagem..."
                    rows={5}
                    required
                    icon={MessageSquare}
                  />

                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg font-semibold"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Enviar Mensagem
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Quick Contacts Sidebar */}
          <div className="space-y-6">
            <Card className="shadow-xl border-0 bg-white">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Contatos Rápidos</h3>
                <p className="text-slate-600 text-center mb-6">Formas alternativas de comunicação</p>

                <div className="space-y-4">
                  {/* WhatsApp */}
                  <div className="bg-green-50 rounded-xl p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                        <MessageCircle className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">WhatsApp</div>
                        <div className="text-sm text-slate-600">(62) 3924-5523</div>
                      </div>
                    </div>
                    <Button
                      onClick={() => window.open("https://wa.me/556239245523", "_blank")}
                      className="w-full bg-green-500 hover:bg-green-600 text-white"
                    >
                      Enviar WhatsApp
                    </Button>
                  </div>

                  {/* Email */}
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Mail className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">E-mail</div>
                        <div className="text-sm text-slate-600">ouvidoria@jeolog.com.br</div>
                      </div>
                    </div>
                    <Button
                      onClick={() => window.open("mailto:ouvidoria@jeolog.com.br", "_self")}
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                    >
                      Enviar e-mail
                    </Button>
                  </div>

                  {/* Technical Support */}
                  <div className="bg-red-50 rounded-xl p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                        <Phone className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">Suporte Técnico</div>
                        <div className="text-sm text-slate-600">Rápido e preciso</div>
                      </div>
                    </div>
                    <Button
                      onClick={() => window.open("tel:+556239245523", "_self")}
                      className="w-full bg-red-500 hover:bg-red-600 text-white"
                    >
                      Abrir chamado
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
