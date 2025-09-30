"use client"

import type React from "react"
import { useState } from "react"
import { Users, Upload, Send, User, Mail, Phone, MessageSquare } from "lucide-react"
import { Card, CardContent } from "../ui/Card"
import Button from "../ui/Button"
import Input from "../ui/Input"
import Textarea from "../ui/Textarea"
import Select from "../ui/Select"

const CareersSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    area: "",
    message: "",
    resume: null as File | null,
  })

  const [loading, setLoading] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setFormData((prev) => ({ ...prev, resume: file }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    alert("Candidatura enviada com sucesso!")
    setFormData({
      name: "",
      email: "",
      phone: "",
      area: "",
      message: "",
      resume: null,
    })
    setLoading(false)
  }

  const areaOptions = [
    { value: "", label: "Selecione uma área de interesse" },
    { value: "logistica", label: "Logística" },
    { value: "transporte", label: "Transporte" },
    { value: "administrativo", label: "Administrativo" },
    { value: "comercial", label: "Comercial" },
    { value: "financeiro", label: "Financeiro" },
    { value: "ti", label: "Tecnologia da Informação" },
    { value: "rh", label: "Recursos Humanos" },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/20 rounded-full px-6 py-2 mb-6">
            <Users className="w-5 h-5 text-white" />
            <span className="text-white font-semibold">Carreiras</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Junte-se à Jeolog</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Faça parte de uma equipe que cresce e coopera junto</p>
        </div>

        {/* Form Card */}
        <Card className="shadow-2xl border-0 overflow-hidden bg-gradient-to-br from-cyan-50 to-blue-50">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Candidate-se</h3>
              <p className="text-slate-600">Preencha o formulário abaixo e venha crescer conosco</p>
            </div>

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
                  label="E-mail *"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Digite seu e-mail"
                  required
                  icon={Mail}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Telefone *"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="(XX) X XXXX-XXXX"
                  required
                  icon={Phone}
                />

                <Select
                  label="Área de interesse *"
                  value={formData.area}
                  onChange={(value) => handleInputChange("area", value)}
                  options={areaOptions}
                  required
                />
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Currículo</label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-slate-600 mb-2">Arraste ou clique para enviar</p>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                    id="resume-upload"
                  />
                  <label
                    htmlFor="resume-upload"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Selecionar arquivo
                  </label>
                  {formData.resume && (
                    <p className="text-sm text-green-600 mt-2">Arquivo selecionado: {formData.resume.name}</p>
                  )}
                </div>
              </div>

              <Textarea
                label="Conte-nos por que você quer fazer parte do nosso time..."
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                placeholder="Conte-nos por que você quer fazer parte do nosso time..."
                rows={4}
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
                    Enviar Candidatura
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export default CareersSection
