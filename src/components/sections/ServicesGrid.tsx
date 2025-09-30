"use client"

import type React from "react"
import { Award } from "lucide-react"
import Button from "../ui/Button"
import ServiceCard from "../common/ServiceCard"
import { SERVICES } from "../../constants/data"

interface ServicesGridProps {
  onSectionChange: (section: string) => void
}

const ServicesGrid: React.FC<ServicesGridProps> = ({ onSectionChange }) => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-6 py-2 mb-6">
            <Award className="w-5 h-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">Nossos Serviços</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Soluções que <span className="text-blue-600">movem</span> o seu negócio
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Tecnologia avançada, experiência consolidada e uma rede nacional para levar sua carga onde ela precisa
            estar.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Pronto para otimizar sua logística?</h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Solicite uma cotação personalizada e descubra como podemos impulsionar seu negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="primary" onClick={() => onSectionChange("contact")}>
                Solicitar Cotação Gratuita
              </Button>
              <Button size="lg" variant="outline" onClick={() => onSectionChange("units")}>
                Ver Nossas Unidades
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServicesGrid
