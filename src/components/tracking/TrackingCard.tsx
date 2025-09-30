"use client"

import React from "react"
import { Search, User } from "lucide-react"
import Button from "../ui/Button"
import type { TrackingTabType } from "../../types/tracking"

interface TrackingCardProps {
  title: string
  subtitle: string
  type: TrackingTabType
  onSubmitDestinatario?: (cnpj: string) => void
  cnpj?: string
  setCnpj?: (value: string) => void
  loading?: boolean
  error?: string
}

const TrackingCard: React.FC<TrackingCardProps> = ({
  title,
  subtitle,
  type,
  onSubmitDestinatario,
  cnpj,
  setCnpj,
  loading,
  error,
}) => {
  const [localCnpj, setLocalCnpj] = React.useState("")
  const [password, setPassword] = React.useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (type === "destinatario" && onSubmitDestinatario && cnpj) {
      onSubmitDestinatario(cnpj)
    }
  }

  const formActionUrl =
    type === "remetente"
      ? "https://ssw.inf.br/2/ssw_resultSSW_rem"
      : type === "pagador"
        ? "https://ssw.inf.br/2/ssw_resultSSW_pag"
        : ""

  return (
    <div className="text-center space-y-6">
      <div className="flex items-center justify-center space-x-2 mb-4">
        <Search className="w-6 h-6 text-blue-600" />
        <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
      </div>
      <p className="text-blue-600 text-sm">{subtitle}</p>

      {type === "destinatario" ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">CNPJ/CPF*</label>
            <div className="relative">
              <input
                type="text"
                value={cnpj}
                onChange={(e) => setCnpj?.(e.target.value)}
                placeholder="01082649392"
                className="w-full px-4 py-3 pl-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={loading}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                <span className="text-blue-600 font-bold">#</span>
              </div>
            </div>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium"
            disabled={loading || !cnpj?.trim()}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Search className="w-5 h-5 mr-2" />
                Buscar Notas
              </>
            )}
          </Button>
        </form>
      ) : (
        <form action={formActionUrl} method="post" target="_blank" className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">CNPJ*</label>
            <div className="relative">
              <input
                name="cnpj"
                type="text"
                value={localCnpj}
                onChange={(e) => setLocalCnpj(e.target.value)}
                placeholder="CNPJ"
                className="w-full px-4 py-3 pl-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={loading}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Senha*</label>
            <div className="relative">
              <input
                name="senha"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Senha"
                className="w-full px-4 py-3 pl-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={loading}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                <span className="text-blue-600 font-bold">#</span>
              </div>
            </div>
          </div>

          <input type="hidden" name="urlori" value="https://ssw.inf.br/ajuda/rastreamentorem.html" />

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium"
            disabled={loading || !localCnpj.trim() || !password.trim()}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Search className="w-5 h-5 mr-2" />
                Buscar Notas
              </>
            )}
          </Button>
        </form>
      )}
    </div>
  )
}

export default TrackingCard
