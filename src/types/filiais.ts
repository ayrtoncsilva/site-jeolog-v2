export interface Filial {
  estado: string
  codigo: string
  cidade: string
  endereco: string
  telefone: string
  email: string
  responsavel: string
  servicos: string[]
}

export interface EstadoBrasil {
  codigo: string
  nome: string
  filial?: Filial
}
