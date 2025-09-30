"use client"

import type React from "react"
import { useState } from "react"
import { MapPin, Phone, Building, Globe, Navigation, Clock, X } from "lucide-react"
import { Card, CardContent } from "../ui/Card"
import Button from "../ui/Button"
import Badge from "../ui/Badge"
import BrazilMap from "../common/BrazilMap"
import { STATES_WITH_DETAILS } from "../../constants/units"
import type { StateWithDetails } from "../../types/units"

const UnitsSection: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<StateWithDetails | null>(null)

  const handleStateClick = (state: StateWithDetails) => {
    setSelectedUnit(state)
  }

  const closeModal = () => {
    setSelectedUnit(null)
  }

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-6 py-2 mb-6">
            <MapPin className="w-5 h-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">Nossas Unidades</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-blue-600 mb-4">Presença Nacional</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Clique nos estados destacados no mapa para ver os detalhes de nossa rede de distribuição.
          </p>
        </div>

        {/* Layout Principal */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Mapa SVG Interativo */}
          <div className="relative">
            <Card className="shadow-2xl border-0 overflow-hidden bg-white">
              <CardContent className="p-8">
                <div className="relative">
                  <BrazilMap onStateClick={handleStateClick} />
                </div>

                {/* Legenda */}
                <div className="mt-6 flex items-center justify-center space-x-8">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                    <span className="text-sm font-medium text-slate-700">Unidade Própria</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                    <span className="text-sm font-medium text-slate-700">Operador Logístico</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                    <span className="text-sm font-medium text-slate-700">Não Atendido</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Informações das Filiais */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Estados Atendidos</h3>

            {/* Lista de Estados */}
            <div className="space-y-4">
              {STATES_WITH_DETAILS.map((state, index) => (
                <Card
                  key={index}
                  className={`hover:shadow-lg transition-all duration-300 hover:scale-105 border-0 cursor-pointer ${
                    state.featured
                      ? "ring-2 ring-blue-500 bg-gradient-to-r from-blue-50 to-blue-100"
                      : "bg-white shadow-md"
                  }`}
                  onClick={() => handleStateClick(state)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <h4 className="font-bold text-lg text-slate-900">{state.name}</h4>
                          <Badge className={`${state.color} text-white font-semibold`}>{state.code}</Badge>
                          {state.featured && <Badge className="bg-yellow-100 text-yellow-800">Destaque</Badge>}
                        </div>
                        <div className="flex items-center space-x-2 text-blue-600 font-semibold">
                          <Phone className="w-4 h-4" />
                          <span>{state.phone}</span>
                        </div>
                        <div className="mt-2">
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              state.type === "own" ? "bg-blue-100 text-blue-800" : "bg-orange-100 text-orange-800"
                            }`}
                          >
                            {state.type === "own" ? "Unidade Própria" : "Operador Logístico"}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleStateClick(state)
                          }}
                        >
                          Ver Detalhes
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Estatísticas da Rede */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          <Card className="text-center bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Building className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900">08</div>
              <div className="text-slate-600 text-sm">Estados Atendidos</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900">100%</div>
              <div className="text-slate-600 text-sm">Cobertura Nacional</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Navigation className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900">24/7</div>
              <div className="text-slate-600 text-sm">Monitoramento</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900">20</div>
              <div className="text-slate-600 text-sm">Anos de Experiência</div>
            </CardContent>
          </Card>
        </div>

        {/* Modal de Detalhes */}
        {selectedUnit && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-lg shadow-2xl">
              {/* Header do Modal */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white relative">
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{selectedUnit.name}</h3>
                    <Badge className="bg-white/20 text-white mt-2">{selectedUnit.code}</Badge>
                  </div>
                </div>
              </div>

              {/* Conteúdo do Modal */}
              <CardContent className="p-6">
                {selectedUnit.details && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-600">Estado:</p>
                        <p className="text-slate-900">{selectedUnit.details.estado}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-600">Cidade:</p>
                        <p className="text-slate-900">{selectedUnit.details.cidade}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-600">Endereço:</p>
                      <p className="text-slate-900">{selectedUnit.details.endereco}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-600">Bairro:</p>
                        <p className="text-slate-900">{selectedUnit.details.bairro}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-600">CEP:</p>
                        <p className="text-slate-900">{selectedUnit.details.cep}</p>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm font-semibold text-slate-600">Telefone:</p>
                          <p className="text-lg font-bold text-blue-600">{selectedUnit.details.telefone}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 pt-2">
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-semibold ${
                          selectedUnit.type === "own" ? "bg-blue-100 text-blue-800" : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {selectedUnit.type === "own" ? "Unidade Própria" : "Operador Logístico"}
                      </span>
                    </div>

                    {/* Botões de Ação */}
                    <div className="flex gap-3 pt-4">
                      <Button
                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                        onClick={() => window.open(`tel:${selectedUnit.details?.telefone}`, "_self")}
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Ligar Agora
                      </Button>
                      <Button variant="outline" onClick={closeModal} className="flex-1 bg-transparent">
                        Fechar
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  )
}

export default UnitsSection
