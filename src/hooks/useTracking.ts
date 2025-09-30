"use client"

import { useState } from "react"
import type { NotaFiscal, DadosCarga, NotaOpcaoDaAPI, TrackingTabType } from "../types/tracking"
import { API_ENDPOINTS } from "../constants/tracking"

export const useTracking = () => {
  const [cnpj, setCnpj] = useState("")
  const [notasFiscais, setNotasFiscais] = useState<NotaFiscal[]>([])
  const [selectedNota, setSelectedNota] = useState("")
  const [dadosCarga, setDadosCarga] = useState<DadosCarga | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [consultaRealizada, setConsultaRealizada] = useState(false)
  const [activeTab, setActiveTab] = useState<TrackingTabType>("destinatario")

  const handleConsultaCNPJ = async (cnpjValue: string) => {
    if (!cnpjValue.trim()) return

    setLoading(true)
    setError("")
    setNotasFiscais([])
    setSelectedNota("")
    setDadosCarga(null)
    setConsultaRealizada(true)

    try {
      const response = await fetch(API_ENDPOINTS.DESTINATARIO, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cpf_cnpj: cnpjValue }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData?.message || "Erro ao buscar notas fiscais")
      }

      const data: { notas_opcoes?: NotaOpcaoDaAPI[] } = await response.json()
      const notasMapeadas: NotaFiscal[] = (data?.notas_opcoes || []).map((nota) => ({
        numero: nota.title,
        destinatario: nota.description.replace("Cliente: ", ""),
      }))

      setNotasFiscais(notasMapeadas)
    } catch (error: unknown) {
      setError("Verifique o documento informado")
      setConsultaRealizada(false)
      console.error("Erro ao buscar notas fiscais:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSelecaoNota = async (nota: string) => {
    setSelectedNota(nota)
    setLoading(true)
    setError("")
    setDadosCarga(null)

    try {
      const response = await fetch(API_ENDPOINTS.DESTINATARIO_NF, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cpf_cnpj: cnpj, nota_fiscal: nota }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData?.message || "Erro ao buscar detalhes da nota")
      }

      const data: DadosCarga = await response.json()
      setDadosCarga(data)
    } catch (error: unknown) {
      setError("Erro ao carregar detalhes da nota")
      console.error("Erro ao carregar detalhes da nota:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setCnpj("")
    setNotasFiscais([])
    setSelectedNota("")
    setDadosCarga(null)
    setError("")
    setConsultaRealizada(false)
    setActiveTab("destinatario")
  }

  return {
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
  }
}
