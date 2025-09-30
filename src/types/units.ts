import type { State } from "./state" // Assuming State is declared in another file, e.g., state.ts

export interface UnitDetails {
  estado: string
  cidade: string
  endereco: string
  bairro: string
  cep: string
  telefone: string
}

export interface StateWithDetails extends State {
  details?: UnitDetails
}
