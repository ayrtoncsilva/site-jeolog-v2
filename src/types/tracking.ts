import type React from "react"
export interface NotaFiscal {
  numero: string
  destinatario: string
}

export interface DadosCarga {
  razao_nome: string
  doc: string
  nf: string
  entrou_no_cd: string
  em_transito: string
  previsao_entrega: string
  data_entregue: string
  novo_prazo_entrega?: string | null
}

export interface NotaOpcaoDaAPI {
  title: string
  description: string
}

export type EtapaChave = keyof DadosCarga

export interface EtapaRastreamento {
  chave: EtapaChave
  titulo: string
  icone: React.ComponentType<{ className?: string }>
}

export type TrackingTabType = "destinatario" | "remetente" | "pagador"
