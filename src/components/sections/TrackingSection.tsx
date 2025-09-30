"use client"

import React from "react"
import { Navigation, ArrowLeft, File, List, User, Archive, Truck, CheckCircle, Clock } from "lucide-react"
import { Card, CardContent } from "../ui/Card"
import Button from "../ui/Button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/Tabs"
import TrackingCard from "../tracking/TrackingCard"
import { useTracking } from "../../hooks/useTracking"
import { ETAPAS_RASTREAMENTO } from "../../constants/tracking"
import type { NotaFiscal } from "../../types/tracking"

const TrackingSection = () => {
  const {
    cnpj,
    setCnpj,
    notasFiscais,
    selectedNota,
    dadosCarga,
    loading,
    error,
    consultaRealizada,
    activeTab,
    setActiveTab,
    handleConsultaCNPJ,
    handleSelecaoNota,
    handleReset,
  } = useTracking()

  const getStatusEtapa = (valor: string | null | undefined) => {
    return valor !== null && valor !== undefined && valor !== "Aguardando ..." ? "completed" : "pending"
  }

  const etapasExibidas = React.useMemo(() => {
    let etapas = [...ETAPAS_RASTREAMENTO]

    if (dadosCarga) {
      const entregaRealizada = dadosCarga.data_entregue !== "Aguardando ..."

      if (entregaRealizada) {
        etapas = etapas.filter((etapa) => etapa.chave !== "previsao_entrega" && etapa.chave !== "novo_prazo_entrega")
      } else {
        if (dadosCarga.novo_prazo_entrega == null) {
          etapas = etapas.filter((etapa) => etapa.chave !== "novo_prazo_entrega")
        }
      }
    }

    return etapas
  }, [dadosCarga])

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-6 py-2 mb-6">
            <Navigation className="w-5 h-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">Rastreamento</span>
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Acompanhe sua carga em <span className="text-blue-600">tempo real</span>
          </h2>
          <p className="text-xl text-slate-600">
            Tecnologia avançada para você ter total controle e transparência sobre suas entregas.
          </p>
        </div>

        {!consultaRealizada ? (
          /* Initial Form */
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-2xl border-0 overflow-hidden">
              <div className="bg-gradient-to-r from-slate-900 to-blue-900 p-8 text-white text-center">
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <img src="/logo.svg" alt="Jeolog Logo" className="w-12 h-12 filter brightness-0 invert" />
                  <div>
                    <h3 className="text-2xl font-bold">JEOLOG Rastreamento</h3>
                    <p className="text-slate-300">Acompanhe sua entrega conosco</p>
                  </div>
                </div>
              </div>

              <CardContent className="p-8">
                <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
                  <TabsList className="grid w-full grid-cols-3 mb-8">
                    <TabsTrigger value="destinatario">Destinatário</TabsTrigger>
                    <TabsTrigger value="remetente">Remetente</TabsTrigger>
                    <TabsTrigger value="pagador">Pagador</TabsTrigger>
                  </TabsList>

                  <TabsContent value="destinatario">
                    <TrackingCard
                      title="Destinatário"
                      subtitle="Informe o CNPJ para listar as notas fiscais"
                      type="destinatario"
                      onSubmitDestinatario={handleConsultaCNPJ}
                      cnpj={cnpj}
                      setCnpj={setCnpj}
                      loading={loading}
                      error={error}
                    />
                  </TabsContent>

                  <TabsContent value="remetente">
                    <TrackingCard
                      title="Remetente"
                      subtitle="Informe os dados para listar as notas fiscais"
                      type="remetente"
                      loading={loading}
                    />
                  </TabsContent>

                  <TabsContent value="pagador">
                    <TrackingCard
                      title="Pagador"
                      subtitle="Informe os dados para listar as notas fiscais"
                      type="pagador"
                      loading={loading}
                    />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Results View */
          <div className="space-y-8">
            {/* Back Button */}
            <div className="flex justify-start">
              <Button
                variant="outline"
                onClick={handleReset}
                className="text-blue-600 border-blue-200 hover:bg-blue-50 bg-transparent"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left Side - Search Form */}
              <div>
                <Card className="shadow-lg border border-slate-200 rounded-2xl">
                  <CardContent className="p-8">
                    <div className="text-center mb-6">
                      <div className="flex items-center justify-center space-x-2 mb-4">
                        <Navigation className="w-6 h-6 text-blue-600" />
                        <h3 className="text-2xl font-bold text-slate-900">Destinatário</h3>
                      </div>
                      <p className="text-blue-600 text-sm">CNPJ Selecionado</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">CNPJ/CPF*</label>
                        <div className="relative">
                          <input
                            type="text"
                            value={cnpj}
                            onChange={(e) => setCnpj(e.target.value)}
                            placeholder="01082649392"
                            className="w-full px-4 py-3 pl-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            disabled={loading}
                          />
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                            <span className="text-blue-600 font-bold">#</span>
                          </div>
                        </div>
                      </div>

                      <Button
                        onClick={() => handleConsultaCNPJ(cnpj)}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-lg font-medium"
                        disabled={loading || !cnpj?.trim()}
                      >
                        {loading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Navigation className="w-5 h-5 mr-2" />
                            Buscar Notas
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Side - Notas Fiscais Grid */}
              {notasFiscais.length > 0 && (
                <div>
                  <Card className="shadow-lg border border-slate-200 rounded-2xl">
                    <CardContent className="p-8">
                      <div className="flex items-center space-x-2 mb-6">
                        <List className="w-6 h-6 text-slate-700" />
                        <h3 className="text-xl font-bold text-slate-900">Notas Fiscais</h3>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        {notasFiscais.map((nota: NotaFiscal) => (
                          <button
                            key={nota.numero}
                            onClick={() => handleSelecaoNota(nota.numero)}
                            className={`p-4 rounded-lg border-2 transition-all duration-200 text-center font-medium ${
                              selectedNota === nota.numero
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                            }`}
                          >
                            <div className="flex items-center justify-center space-x-2">
                              <File className="w-4 h-4" />
                              <span className="text-sm">Nota: {nota.numero}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>

            {/* Dados da Carga - Full Width */}
            {dadosCarga && (
              <div className="space-y-8">
                <Card className="shadow-lg border border-slate-200 rounded-2xl">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-2 mb-6">
                      <Archive className="w-6 h-6 text-slate-700" />
                      <h3 className="text-xl font-bold text-slate-900">Dados da Carga</h3>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      <Card className="bg-slate-50 border border-slate-200 rounded-xl">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                              <User className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <div className="text-sm text-blue-600 font-medium">Destinatário</div>
                              <div className="font-bold text-slate-900 text-lg">{dadosCarga.razao_nome}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-slate-50 border border-slate-200 rounded-xl">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                              <File className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <div className="text-sm text-blue-600 font-medium">CNPJ</div>
                              <div className="font-bold text-slate-900 text-lg">{dadosCarga.doc}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-slate-50 border border-slate-200 rounded-xl">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                              <Archive className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <div className="text-sm text-blue-600 font-medium">Nota Fiscal</div>
                              <div className="font-bold text-slate-900 text-lg">{dadosCarga.nf}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>

                {/* Status da Entrega - Timeline Horizontal */}
                <Card className="shadow-lg border border-slate-200 rounded-2xl">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-2 mb-8">
                      <Truck className="w-6 h-6 text-slate-700" />
                      <h3 className="text-xl font-bold text-slate-900">Status da Entrega</h3>
                    </div>

                    <div className="relative">
                      {/* Timeline Line */}
                      <div className="absolute top-8 left-0 right-0 h-0.5 bg-slate-200 z-0"></div>

                      <div className="flex justify-between items-start relative z-10">
                        {etapasExibidas.map((etapa, index) => {
                          const valor = dadosCarga[etapa.chave]
                          const status = getStatusEtapa(valor)
                          const isCompleted = status === "completed"

                          if (valor === null || valor === undefined) return null

                          return (
                            <div key={etapa.chave} className="flex flex-col items-center text-center max-w-[200px]">
                              <div
                                className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                                  isCompleted ? "bg-green-500 text-white" : "bg-blue-100 text-blue-600"
                                }`}
                              >
                                {isCompleted ? (
                                  <CheckCircle className="w-8 h-8" />
                                ) : etapa.chave === "previsao_entrega" || etapa.chave === "novo_prazo_entrega" ? (
                                  <Clock className="w-8 h-8" />
                                ) : etapa.chave === "em_transito" ? (
                                  <Truck className="w-8 h-8" />
                                ) : (
                                  <CheckCircle className="w-8 h-8" />
                                )}
                              </div>

                              <div
                                className={`font-semibold mb-2 text-sm ${
                                  isCompleted ? "text-green-900" : "text-slate-600"
                                }`}
                              >
                                {etapa.titulo}
                              </div>

                              <div className="text-xs text-slate-500">{valor === "Aguardando ..." ? "" : valor}</div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default TrackingSection
