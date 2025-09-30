import { CheckCircle, Truck, Clock } from "lucide-react"
import type { EtapaRastreamento } from "../types/tracking"

export const ETAPAS_RASTREAMENTO: EtapaRastreamento[] = [
  { chave: "entrou_no_cd", titulo: "Recebido para Embarque", icone: CheckCircle },
  { chave: "em_transito", titulo: "Em Trânsito", icone: Truck },
  { chave: "previsao_entrega", titulo: "Previsão de Entrega", icone: Clock },
  { chave: "novo_prazo_entrega", titulo: "Nova Previsão Entrega", icone: Clock },
  { chave: "data_entregue", titulo: "Entregue ao Destinatário", icone: CheckCircle },
]

export const API_ENDPOINTS = {
  DESTINATARIO: "https://api.jeolog.com.br/entregas/destinatario",
  DESTINATARIO_NF: "https://api.jeolog.com.br/entregas/destinatario/nf",
  REMETENTE: "https://ssw.inf.br/2/ssw_resultSSW_rem",
  PAGADOR: "https://ssw.inf.br/2/ssw_resultSSW_pag",
} as const
