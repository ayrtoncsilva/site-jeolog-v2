"use client"

import type React from "react"
import { useState } from "react"
import { MapPin, Phone, Mail, User, Building, X, Package } from "lucide-react"
import { Card, CardContent } from "../ui/Card"
import Button from "../ui/Button"
import Badge from "../ui/Badge"
import MapaBrasilSVG from "../common/MapaBrasilSVG"
import { FILIAIS } from "../../constants/filiais"
import type { EstadoBrasil } from "../../types/filiais"

const FiliaisSection: React.FC = () => {
  const [estadoSelecionado, setEstadoSelecionado] = useState<EstadoBrasil | null>(null)

  const handleEstadoClick = (estado: EstadoBrasil) => {
    setEstadoSelecionado(estado)
  }

  const closeModal = () => {
    setEstadoSelecionado(null)
  }

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-6 py-2 mb-6">
            <Building className="w-5 h-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">Nossas Filiais</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-blue-600 mb-4">Rede Nacional de Filiais</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Clique em qualquer estado do mapa para descobrir nossas filiais e serviços disponíveis em cada região.
          </p>
        </div>

        {/* Layout Principal */}
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Mapa SVG Dinâmico */}
          <div className="lg:col-span-2">
            <Card className="shadow-2xl border-0 overflow-hidden bg-white">
              <CardContent className="p-8">
                <div className="relative">
                  <MapaBrasilSVG onEstadoClick={handleEstadoClick} />
                </div>

                {/* Legenda */}
                <div className="mt-6 flex items-center justify-center space-x-8">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                    <span className="text-sm font-medium text-slate-700">Com Filial</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-blue-300 rounded-full"></div>
                    <span className="text-sm font-medium text-slate-700">Sem Filial</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lista de Filiais */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Filiais Ativas</h3>

            <div className="space-y-4">
              {FILIAIS.map((filial, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-all duration-300 hover:scale-105 border-0 cursor-pointer bg-white shadow-md"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Badge className="bg-blue-600 text-white font-semibold">{filial.codigo}</Badge>
                        <h4 className="font-bold text-lg text-slate-900">{filial.estado}</h4>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm text-slate-600">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-blue-600" />
                        <span>{filial.cidade}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-blue-600" />
                        <span>{filial.telefone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-blue-600" />
                        <span>{filial.responsavel}</span>
                      </div>
                    </div>

                    <div className="mt-4">
                      <Button
                        size="sm"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => window.open(`tel:${filial.telefone}`, "_self")}
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Ligar Agora
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          <Card className="text-center bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Building className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900">{FILIAIS.length}</div>
              <div className="text-slate-600 text-sm">Filiais Ativas</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900">27</div>
              <div className="text-slate-600 text-sm">Estados Cobertos</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900">3</div>
              <div className="text-slate-600 text-sm">Tipos de Serviço</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <User className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900">24/7</div>
              <div className="text-slate-600 text-sm">Atendimento</div>
            </CardContent>
          </Card>
        </div>

        {/* Modal de Detalhes */}
        {estadoSelecionado && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
              {/* Header do Modal */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white relative">
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-4">
                  <Badge className="bg-white/20 text-white text-lg px-4 py-2">{estadoSelecionado.codigo}</Badge>
                  <h3 className="text-2xl font-bold">{estadoSelecionado.nome}</h3>
                </div>
              </div>

              {/* Conteúdo do Modal */}
              <CardContent className="p-6">
                {estadoSelecionado.filial ? (
                  <div className="space-y-6">
                    {/* Informações da Filial */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Building className="w-5 h-5 text-green-600" />
                        <h4 className="text-lg font-bold text-green-800">Filial Ativa</h4>
                      </div>
                      <p className="text-green-700">
                        Temos uma filial operando neste estado com serviços completos de logística.
                      </p>
                    </div>

                    {/* Detalhes da Filial */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-600 mb-1">Cidade:</p>
                          <p className="text-slate-900">{estadoSelecionado.filial.cidade}</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-600 mb-1">Endereço:</p>
                          <p className="text-slate-900">{estadoSelecionado.filial.endereco}</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-600 mb-1">Responsável:</p>
                          <p className="text-slate-900">{estadoSelecionado.filial.responsavel}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-600 mb-1">Telefone:</p>
                          <p className="text-lg font-bold text-blue-600">{estadoSelecionado.filial.telefone}</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-600 mb-1">E-mail:</p>
                          <p className="text-blue-600">{estadoSelecionado.filial.email}</p>
                        </div>
                      </div>
                    </div>

                    {/* Serviços Disponíveis */}
                    <div>
                      <h5 className="text-lg font-bold text-slate-900 mb-3">Serviços Disponíveis:</h5>
                      <div className="flex flex-wrap gap-2">
                        {estadoSelecionado.filial.servicos.map((servico, index) => (
                          <Badge key={index} className="bg-blue-100 text-blue-800">
                            {servico}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Botões de Ação */}
                    <div className="flex gap-3 pt-4 border-t">
                      <Button
                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                        onClick={() => window.open(`tel:${estadoSelecionado.filial?.telefone}`, "_self")}
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Ligar Agora
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() => window.open(`mailto:${estadoSelecionado.filial?.email}`, "_self")}
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        Enviar E-mail
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Estado sem filial */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <MapPin className="w-5 h-5 text-yellow-600" />
                        <h4 className="text-lg font-bold text-yellow-800">Estado sem Filial</h4>
                      </div>
                      <p className="text-yellow-700">
                        Ainda não temos uma filial neste estado, mas atendemos através de nossa rede de parceiros.
                      </p>
                    </div>

                    {/* Informações de Contato Geral */}
                    <div className="text-center space-y-4">
                      <h5 className="text-lg font-bold text-slate-900">Entre em Contato</h5>
                      <p className="text-slate-600">
                        Para atendimento neste estado, entre em contato com nossa central:
                      </p>

                      <div className="bg-blue-50 rounded-lg p-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-center space-x-2">
                            <Phone className="w-5 h-5 text-blue-600" />
                            <span className="text-lg font-bold text-blue-600">(62) 3412-8480</span>
                          </div>
                          <div className="flex items-center justify-center space-x-2">
                            <Mail className="w-5 h-5 text-blue-600" />
                            <span className="text-blue-600">contato@jeolog.com.br</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Botões de Ação */}
                    <div className="flex gap-3 pt-4 border-t">
                      <Button
                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                        onClick={() => window.open("tel:(62) 3412-8480", "_self")}
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Ligar Central
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() => window.open("mailto:contato@jeolog.com.br", "_self")}
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        Enviar E-mail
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

export default FiliaisSection
