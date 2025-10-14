"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Phone,
  Mail,
  Truck,
  Package,
  Clock,
  DollarSign,
  Search,
  Upload,
  MessageSquare,
  WheatIcon as WhatsApp,
  Navigation,
  Users,
  Building,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Star,
  Award,
  Globe,
  Zap,
  Target,
  TrendingUp,
  User,
  LogIn,
  ArrowLeft,
  FileText,
  History,
  Calculator,
  Eye,
  TrendingDown,
  TrendingUpIcon,
} from "lucide-react";
import FiliaisSection from "../src/components/sections/FiliaisSection";
import Image from "next/image";
import Logo from "@/public/logo.svg"

export default function JeologWebsite() {
  const [activeSection, setActiveSection] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [loginData, setLoginData] = useState({ cnpj: "", password: "" })
  const [clientData, setClientData] = useState({
    name: "TRANSPORTADORA EXEMPLO LTDA",
    cnpj: "12.345.678/0001-90",
    email: "contato@exemplo.com.br",
  })
  const [animatedStats, setAnimatedStats] = useState({
    units: 0,
    area: 0,
    deliveries: 0,
    trucks: 0,
  })

  // Dados mockados para área do cliente
  const [invoices] = useState([
    { id: "2024001", date: "15/01/2024", amount: 2850.0, status: "paid", dueDate: "20/01/2024" },
    { id: "2024002", date: "15/02/2024", amount: 3200.5, status: "pending", dueDate: "20/02/2024" },
    { id: "2024003", date: "15/03/2024", amount: 1950.75, status: "overdue", dueDate: "20/03/2024" },
  ])

  const [movements] = useState([
    {
      id: 1,
      date: "10/01/2024",
      type: "Entrega",
      origin: "São Paulo - SP",
      destination: "Rio de Janeiro - RJ",
      nf: "12345",
      status: "Entregue",
    },
    {
      id: 2,
      date: "08/01/2024",
      type: "Coleta",
      origin: "Belo Horizonte - MG",
      destination: "São Paulo - SP",
      nf: "12346",
      status: "Em Trânsito",
    },
    {
      id: 3,
      date: "05/01/2024",
      type: "Entrega",
      origin: "Brasília - DF",
      destination: "Goiânia - GO",
      nf: "12347",
      status: "Entregue",
    },
  ])

  const heroSlides = [
    {
      title: "CONECTAMOS",
      subtitle: "O BRASIL",
      description: "Soluções logísticas que aproximam distâncias e criam oportunidades",
      image: "/caminhao1.jpg",
      cta: "Solicitar Cotação",
      stats: "8 Estados Conectados",
    },
    {
      title: "TECNOLOGIA",
      subtitle: "EM MOVIMENTO",
      description: "Rastreamento inteligente e gestão avançada para sua carga",
      image: "/caminhao3.jpg",
      cta: "Rastrear Carga",
      stats: "24/7 Monitoramento",
    },
    {
      title: "FROTA",
      subtitle: "MODERNA",
      description: "Mais de 300 caminhões equipados com tecnologia de ponta",
      image: "/caminhao2.jpg",
      cta: "Conheça Nossa Frota",
      stats: "+300 Caminhões",
    },
  ]

  const states = [
    {
      name: "Minas Gerais",
      code: "MG",
      phone: "(31) 3191-2160",
      type: "own",
      color: "bg-blue-600",
      city: "Contagem",
      address: "Via Expressa Francisco Cleuton Lopes, nº 3115",
      neighborhood: "Água Branca",
      cep: "32370-485",
    },
    {
      name: "Distrito Federal",
      code: "DF",
      phone: "(61) 3363-7200",
      type: "own",
      color: "bg-blue-600",
      city: "Brasília",
      address: "SIA Trecho 1, Lote 1050",
      neighborhood: "Setor Industrial",
      cep: "71200-012",
    },
    {
      name: "Ceará",
      code: "CE",
      phone: "(85) 3119-6604",
      type: "partner",
      color: "bg-orange-500",
      city: "Fortaleza",
      address: "Av. Perimetral Norte, 8200",
      neighborhood: "Passaré",
      cep: "60743-902",
    },
    {
      name: "Goiás",
      code: "GO",
      phone: "(62) 3412-8480",
      type: "own",
      color: "bg-blue-600",
      city: "Aparecida de Goiânia",
      address: "Parque Industrial Vice-Presidente José Alencar II",
      neighborhood: "Setor Industrial",
      cep: "74993-392",
    },
    {
      name: "Pernambuco",
      code: "PE",
      phone: "(81) 3132-2125",
      type: "own",
      color: "bg-blue-600",
      featured: true,
      city: "Recife",
      address: "Av. Caxangá, 4200",
      neighborhood: "Cidade Universitária",
      cep: "50740-000",
    },
    {
      name: "Bahia",
      code: "BA",
      phone: "(71) 3301-0485",
      type: "partner",
      color: "bg-orange-500",
      city: "Salvador",
      address: "Av. Paralela, 3500",
      neighborhood: "Imbuí",
      cep: "41720-200",
    },
    {
      name: "Paraíba",
      code: "PB",
      phone: "(83) 3142-9285",
      type: "partner",
      color: "bg-orange-500",
      city: "João Pessoa",
      address: "BR-230, Km 22",
      neighborhood: "Distrito Industrial",
      cep: "58082-010",
    },
    {
      name: "Espírito Santo",
      code: "ES",
      phone: "(27) 3441-9805",
      type: "partner",
      color: "bg-orange-500",
      city: "Vila Velha",
      address: "Rodovia do Sol, 2800",
      neighborhood: "Itaparica",
      cep: "29102-020",
    },
  ]

  const [selectedUnit, setSelectedUnit] = useState(null)
  const [cnpj, setCnpj] = useState("")
  const [notasFiscais, setNotasFiscais] = useState([])
  const [selectedNota, setSelectedNota] = useState("")
  const [dadosCarga, setDadosCarga] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [consultaRealizada, setConsultaRealizada] = useState(false)
  const [activeTab, setActiveTab] = useState("destinatario")

  // Auto-slide do carrossel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  // Animação dos números das estatísticas
  useEffect(() => {
    const targets = { units: 8, area: 60000, deliveries: 25000, trucks: 300 }
    const duration = 2000
    const steps = 60
    const stepTime = duration / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedStats({
        units: Math.floor(targets.units * progress),
        area: Math.floor(targets.area * progress),
        deliveries: Math.floor(targets.deliveries * progress),
        trucks: Math.floor(targets.trucks * progress),
      })

      if (currentStep >= steps) {
        clearInterval(timer)
        setAnimatedStats(targets)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [])

  // Função para consultar notas fiscais pelo CNPJ
  const handleConsultaCNPJ = async (cnpjValue) => {
    if (!cnpjValue.trim()) return
    setLoading(true)
    setError("")
    setNotasFiscais([])
    setSelectedNota("")
    setDadosCarga(null)
    setConsultaRealizada(true)

    try {
      // Simulando API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const mockNotas = [
        { numero: "12185", destinatario: "ALINE PASCOAL DE LIMA" },
        { numero: "12756", destinatario: "JOÃO SILVA SANTOS" },
        { numero: "12913", destinatario: "MARIA OLIVEIRA COSTA" },
        { numero: "13024", destinatario: "PEDRO ALMEIDA SOUZA" },
        { numero: "13048", destinatario: "ANA CAROLINA LIMA" },
        { numero: "13075", destinatario: "CARLOS EDUARDO ROCHA" },
      ]

      setNotasFiscais(mockNotas)
    } catch (error) {
      setError("Verifique o documento informado")
      setConsultaRealizada(false)
    } finally {
      setLoading(false)
    }
  }

  // Função para selecionar uma nota fiscal e carregar seus detalhes
  const handleSelecaoNota = async (nota) => {
    setSelectedNota(nota)
    setLoading(true)
    setError("")
    setDadosCarga(null)

    try {
      // Simulando API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockDados = {
        razao_nome: "ALINE PASCOAL DE LIMA",
        doc: "00001082649392",
        nf: `000${nota}`,
        entrou_no_cd: "03/06/2025",
        em_transito: "Aguardando ...",
        previsao_entrega: "12/06/2025",
        data_entregue: "12/06/2025",
        novo_prazo_entrega: null,
      }

      setDadosCarga(mockDados)
    } catch (error) {
      setError("Erro ao carregar detalhes da nota")
    } finally {
      setLoading(false)
    }
  }

  // Função para resetar a tela para o estado inicial
  const handleReset = () => {
    setCnpj("")
    setNotasFiscais([])
    setSelectedNota("")
    setDadosCarga(null)
    setError("")
    setConsultaRealizada(false)
    setActiveTab("destinatario")
  }

  // Função para determinar o status de uma etapa
  const getStatusEtapa = (valor) => {
    return valor !== null && valor !== undefined && valor !== "Aguardando ..." ? "completed" : "pending"
  }

  // Login handler
  const handleLogin = (e) => {
    e.preventDefault()
    if (loginData.cnpj && loginData.password) {
      setIsLoggedIn(true)
      setShowLogin(false)
      setActiveSection("client-area")
    }
  }

  // Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false)
    setActiveSection("home")
    setLoginData({ cnpj: "", password: "" })
  }

  const NavigationComponent = () => (
    <nav className="bg-slate-800 backdrop-blur-md text-white top-0 z-50 border-b border-slate-700">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-7">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <Image src={Logo} alt="Logo Jeolog" width={70} height={70} />
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-white/95 bg-clip-text text-transparent">
                Jeolog
              </span>
              <div className="text-xs text-white/95 font-medium">TRANSPORTES</div>
            </div>
          </div>

          <div className="hidden lg:flex space-x-4">
            {[
              { key: "home", label: "Início" },
              { key: "services", label: "Serviços" },
              { key: "tracking", label: "Rastreamento" },
              { key: "units", label: "Unidades" },
              { key: "filiais", label: "Filiais" },
              { key: "careers", label: "Carreiras" },
              { key: "contact", label: "Contato" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveSection(item.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeSection === item.key
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-white hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-5">
            <div className="text-right">
              <div className="text-xs text-white/95">Fale Conosco</div>
              <div className="text-sm font-bold text-white-95">(62) 3412-8480</div>
            </div>

            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setActiveSection("client-area")}
                  className="border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  <User className="w-4 h-4 mr-2" />
                  Minha Área
                </Button>
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="border-red-600 text-red-600 hover:bg-red-50 bg-transparent"
                >
                  Sair
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Button
                  onClick={() => setShowLogin(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  ÁREA DO CLIENTE
                </Button>
                <Button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 font-bold shadow-lg hover:shadow-xl transition-all duration-300">
                  Cotação Rápida
                </Button>
              </div>
            )}
          </div>

          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-4 space-y-2 border-t border-slate-200">
            {[
              { key: "home", label: "Início" },
              { key: "services", label: "Serviços" },
              { key: "tracking", label: "Rastreamento" },
              { key: "units", label: "Unidades" },
              { key: "filiais", label: "Filiais" },
              { key: "careers", label: "Carreiras" },
              { key: "contact", label: "Contato" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  setActiveSection(item.key)
                  setIsMenuOpen(false)
                }}
                className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-blue-50"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  )

  const LoginModal = () =>
    showLogin && (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white text-center">
            <LogIn className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Área do Cliente</h3>
            <p className="text-blue-100">Acesse sua conta Jeolog</p>
          </div>

          <CardContent className="p-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="login-cnpj" className="text-slate-700 font-medium">
                  CNPJ *
                </Label>
                <Input
                  id="login-cnpj"
                  placeholder="00.000.000/0000-00"
                  value={loginData.cnpj}
                  onChange={(e) => setLoginData({ ...loginData, cnpj: e.target.value })}
                  className="mt-2 h-12"
                  required
                />
              </div>

              <div>
                <Label htmlFor="login-password" className="text-slate-700 font-medium">
                  Senha *
                </Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="Digite sua senha"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="mt-2 h-12"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setShowLogin(false)} className="flex-1">
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Entrar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    )

  const ClientArea = () => (
    <section className="py-12 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header da Área do Cliente */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Olá, {clientData.name.split(" ")[0]}.</h1>
              <p className="text-xl text-slate-600">Como podemos te ajudar?</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Logado como:</p>
              <p className="font-semibold text-slate-900">{clientData.name}</p>
              <p className="text-sm text-slate-600">{clientData.cnpj}</p>
            </div>
          </div>
        </div>

        {/* Cards de Serviços */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Faturas */}
          <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Minhas Faturas</h3>
                    <p className="text-slate-600">Visualize e baixe suas faturas em aberto e pagas</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </div>
            </CardContent>
          </Card>

          {/* Histórico */}
          <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <History className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Histórico de Movimentações</h3>
                    <p className="text-slate-600">Acompanhe suas entregas dos últimos 6 meses</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-green-600 transition-colors" />
              </div>
            </CardContent>
          </Card>

          {/* Cotação */}
          <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center group-hover:bg-yellow-200 transition-colors">
                    <Calculator className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Solicitar Cotação</h3>
                    <p className="text-slate-600">Faça uma nova cotação de frete online</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-yellow-600 transition-colors" />
              </div>
            </CardContent>
          </Card>

          {/* Suporte */}
          <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                    <MessageSquare className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Central de Ajuda</h3>
                    <p className="text-slate-600">Fale com nosso time, tire suas dúvidas ou registre uma ocorrência</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-purple-600 transition-colors" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resumo Financeiro */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Faturas em Aberto</p>
                  <p className="text-2xl font-bold">R$ 5.151,25</p>
                </div>
                <TrendingUpIcon className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Entregas Este Mês</p>
                  <p className="text-2xl font-bold">24</p>
                </div>
                <Package className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Economia Este Ano</p>
                  <p className="text-2xl font-bold">R$ 12.450</p>
                </div>
                <TrendingDown className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabelas Detalhadas */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Faturas Recentes */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Faturas Recentes</h3>
              <div className="space-y-3">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-900">Fatura #{invoice.id}</p>
                      <p className="text-sm text-slate-600">Vencimento: {invoice.dueDate}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900">R$ {invoice.amount.toFixed(2)}</p>
                      <Badge
                        className={
                          invoice.status === "paid"
                            ? "bg-green-100 text-green-800"
                            : invoice.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }
                      >
                        {invoice.status === "paid" ? "Paga" : invoice.status === "pending" ? "Pendente" : "Vencida"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Movimentações Recentes */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Movimentações Recentes</h3>
              <div className="space-y-3">
                {movements.map((movement) => (
                  <div key={movement.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-900">
                        {movement.type} - NF {movement.nf}
                      </p>
                      <p className="text-sm text-slate-600">
                        {movement.origin} → {movement.destination}
                      </p>
                      <p className="text-xs text-slate-500">{movement.date}</p>
                    </div>
                    <Badge
                      className={
                        movement.status === "Entregue" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                      }
                    >
                      {movement.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )

  const HeroCarousel = () => (
    <section className="relative h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Carousel Container */}
      <div className="relative h-full">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="text-white space-y-8">
                    <div className="space-y-4">
                      <div className="inline-flex items-center space-x-2 bg-yellow-400/20 backdrop-blur-sm rounded-full px-4 py-2 border border-yellow-400/30">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-yellow-400 text-sm font-medium">{slide.stats}</span>
                      </div>

                      <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                        <span className="block">{slide.title}</span>
                        <span className="block text-yellow-400">{slide.subtitle}</span>
                      </h1>

                      <p className="text-xl lg:text-2xl text-slate-300 max-w-2xl leading-relaxed">
                        {slide.description}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 font-bold px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-yellow-400/25 transition-all duration-300 hover:scale-105"
                        onClick={() => setActiveSection("contact")}
                      >
                        {slide.cta}
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-2 border-white/30 text-white hover:bg-white hover:text-slate-900 px-8 py-4 text-lg rounded-full backdrop-blur-sm transition-all duration-300 bg-transparent"
                        onClick={() => setActiveSection("services")}
                      >
                        Nossos Serviços
                      </Button>
                    </div>
                  </div>

                  <div className="hidden lg:block">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-yellow-400/20 rounded-3xl blur-3xl"></div>
                      <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden">
                        <CardContent className="p-8">
                          <div className="grid grid-cols-2 gap-6">
                            <div className="text-center">
                              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Building className="w-8 h-8 text-slate-900" />
                              </div>
                              <div className="text-3xl font-bold text-white">
                                {animatedStats.units.toString().padStart(2, "0")}
                              </div>
                              <div className="text-slate-300 text-sm">Unidades</div>
                            </div>
                            <div className="text-center">
                              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Truck className="w-8 h-8 text-white" />
                              </div>
                              <div className="text-3xl font-bold text-white">{animatedStats.trucks}+</div>
                              <div className="text-slate-300 text-sm">Caminhões</div>
                            </div>
                            <div className="text-center">
                              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Package className="w-8 h-8 text-white" />
                              </div>
                              <div className="text-3xl font-bold text-white">
                                {(animatedStats.deliveries / 1000).toFixed(0)}K+
                              </div>
                              <div className="text-slate-300 text-sm">Entregas/Mês</div>
                            </div>
                            <div className="text-center">
                              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Globe className="w-8 h-8 text-white" />
                              </div>
                              <div className="text-3xl font-bold text-white">
                                {(animatedStats.area / 1000).toFixed(0)}K
                              </div>
                              <div className="text-slate-300 text-sm">m² Operacional</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-20"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-20"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-yellow-400 w-8" : "bg-white/50 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  )

  const ServicesGrid = () => (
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
          {/* Carga Lotação */}
          <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50 border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Truck className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Zap className="w-4 h-4 text-slate-900" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Carga Lotação</h3>
              <p className="text-slate-600 mb-6">
                Transporte dedicado com 100% da capacidade da carreta para suas grandes demandas.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Capacidade total otimizada</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Entrega direta ao destino</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Rastreamento em tempo real</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Carga Fracionada */}
          <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br from-white to-green-50 border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Package className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Target className="w-4 h-4 text-slate-900" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Carga Fracionada</h3>
              <p className="text-slate-600 mb-6">
                Solução econômica para pequenas e médias quantidades com máxima eficiência.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Custo-benefício otimizado</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Consolidação inteligente</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Rede de distribuição nacional</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cross Docking */}
          <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br from-white to-purple-50 border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Navigation className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-slate-900" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Cross Docking</h3>
              <p className="text-slate-600 mb-6">
                Operação integrada que acelera o fluxo de mercadorias nos centros de distribuição.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Redução de tempo de trânsito</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Otimização de estoque</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Maior agilidade na entrega</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Pronto para otimizar sua logística?</h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Solicite uma cotação personalizada e descubra como podemos impulsionar seu negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => setActiveSection("contact")}
              >
                Solicitar Cotação Gratuita
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/30 text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-full backdrop-blur-sm bg-transparent"
                onClick={() => setActiveSection("units")}
              >
                Ver Nossas Unidades
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  const TrackingSection = () => (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <Card className="shadow-2xl border-0 overflow-hidden max-w-4xl mx-auto">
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
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8 bg-slate-100">
                  <TabsTrigger
                    value="destinatario"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    Destinatário
                  </TabsTrigger>
                  <TabsTrigger
                    value="remetente"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    Remetente
                  </TabsTrigger>
                  <TabsTrigger
                    value="pagador"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    Pagador
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="destinatario" className="space-y-6">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
                      <Search className="w-8 h-8 text-blue-600" />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900">Destinatário</h4>
                    <p className="text-slate-600">Informe o CNPJ/CPF para listar as notas fiscais</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cnpj" className="text-slate-700 font-medium">
                        CNPJ/CPF*
                      </Label>
                      <div className="relative mt-2">
                        <Input
                          id="cnpj"
                          placeholder="Informe CNPJ/CPF aqui"
                          value={cnpj}
                          onChange={(e) => setCnpj(e.target.value)}
                          className="pl-12 h-12 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                          disabled={loading}
                        />
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-600 font-bold text-lg">
                          #
                        </div>
                      </div>
                    </div>

                    {error && <div className="text-red-600 text-sm">{error}</div>}

                    <Button
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 h-12 rounded-lg font-semibold shadow-lg"
                      onClick={() => handleConsultaCNPJ(cnpj)}
                      disabled={loading || !cnpj.trim()}
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      ) : (
                        <Search className="w-5 h-5 mr-2" />
                      )}
                      Buscar Notas Fiscais
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="remetente" className="space-y-6">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                      <Users className="w-8 h-8 text-green-600" />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900">Remetente</h4>
                    <p className="text-slate-600">Informe os dados para listar as notas fiscais</p>
                  </div>

                  <form
                    action="https://ssw.inf.br/2/ssw_resultSSW_rem"
                    method="post"
                    target="_blank"
                    className="space-y-4"
                  >
                    <div>
                      <Label htmlFor="remetente-cnpj" className="text-slate-700 font-medium">
                        CNPJ*
                      </Label>
                      <div className="relative mt-2">
                        <Input
                          id="remetente-cnpj"
                          name="cnpj"
                          placeholder="CNPJ"
                          className="pl-12 h-12 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-600">
                          <Users className="w-5 h-5" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="remetente-senha" className="text-slate-700 font-medium">
                        Senha*
                      </Label>
                      <div className="relative mt-2">
                        <Input
                          id="remetente-senha"
                          name="senha"
                          type="password"
                          placeholder="Senha"
                          className="pl-12 h-12 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-600 font-bold text-lg">
                          #
                        </div>
                      </div>
                    </div>

                    <input type="hidden" name="urlori" value="https://ssw.inf.br/ajuda/rastreamentorem.html" />

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 h-12 rounded-lg font-semibold shadow-lg"
                    >
                      <Search className="w-5 h-5 mr-2" />
                      Buscar Notas
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="pagador" className="space-y-6">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto">
                      <DollarSign className="w-8 h-8 text-purple-600" />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900">Pagador</h4>
                    <p className="text-slate-600">Informe os dados para listar as notas fiscais</p>
                  </div>

                  <form
                    action="https://ssw.inf.br/2/ssw_resultSSW_pag"
                    method="post"
                    target="_blank"
                    className="space-y-4"
                  >
                    <div>
                      <Label htmlFor="pagador-cnpj" className="text-slate-700 font-medium">
                        CNPJ*
                      </Label>
                      <div className="relative mt-2">
                        <Input
                          id="pagador-cnpj"
                          name="cnpj"
                          placeholder="CNPJ"
                          className="pl-12 h-12 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-600">
                          <Users className="w-5 h-5" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="pagador-senha" className="text-slate-700 font-medium">
                        Senha*
                      </Label>
                      <div className="relative mt-2">
                        <Input
                          id="pagador-senha"
                          name="senha"
                          type="password"
                          placeholder="Senha"
                          className="pl-12 h-12 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-600 font-bold text-lg">
                          #
                        </div>
                      </div>
                    </div>

                    <input type="hidden" name="urlori" value="https://ssw.inf.br/ajuda/rastreamentorem.html" />

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 h-12 rounded-lg font-semibold shadow-lg"
                    >
                      <Search className="w-5 h-5 mr-2" />
                      Buscar Notas
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Botão Voltar */}
            <Button onClick={handleReset} variant="outline" className="mb-6 bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Formulário à esquerda */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <div className="text-center space-y-4 mb-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
                      <Search className="w-8 h-8 text-blue-600" />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900">Destinatário</h4>
                    <p className="text-blue-600">CNPJ Selecionado</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cnpj-selected" className="text-slate-700 font-medium">
                        CNPJ/CPF*
                      </Label>
                      <div className="relative mt-2">
                        <Input
                          id="cnpj-selected"
                          value={cnpj}
                          onChange={(e) => setCnpj(e.target.value)}
                          className="pl-12 h-12 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                          disabled={loading}
                        />
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-600 font-bold text-lg">
                          #
                        </div>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-900 hover:to-black text-white py-4 h-12 rounded-lg font-semibold shadow-lg"
                      onClick={() => handleConsultaCNPJ(cnpj)}
                      disabled={loading || !cnpj.trim()}
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      ) : (
                        <Search className="w-5 h-5 mr-2" />
                      )}
                      Buscar Notas
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Notas Fiscais à direita */}
              {notasFiscais.length > 0 && (
                <Card className="shadow-lg border-0">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2 mb-6">
                      <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                        <div className="w-3 h-3 bg-white rounded-sm"></div>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">Notas Fiscais</h3>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {notasFiscais.map((nota) => (
                        <button
                          key={nota.numero}
                          onClick={() => handleSelecaoNota(nota.numero)}
                          className={`p-4 rounded-lg border-2 text-center transition-all duration-300 ${
                            selectedNota === nota.numero
                              ? "bg-blue-600 text-white border-blue-600 shadow-lg"
                              : "bg-slate-50 text-slate-900 border-slate-200 hover:border-blue-300 hover:bg-blue-50"
                          }`}
                        >
                          <div className="font-semibold">Nota: {nota.numero}</div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Dados da Carga */}
            {dadosCarga && (
              <div className="space-y-6">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-slate-800 rounded flex items-center justify-center">
                    <Package className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Dados da Carga</h3>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="border-2 border-blue-100">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                          <User className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-blue-600 font-medium">Destinatário</p>
                          <p className="font-bold text-slate-900">{dadosCarga.razao_nome}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-blue-100">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                          <FileText className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-blue-600 font-medium">CNPJ</p>
                          <p className="font-bold text-slate-900">{dadosCarga.doc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-blue-100">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                          <FileText className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-blue-600 font-medium">Nota Fiscal</p>
                          <p className="font-bold text-slate-900">{dadosCarga.nf}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Status da Entrega */}
                <Card className="border-2 border-slate-100">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2 mb-6">
                      <div className="w-6 h-6 bg-slate-800 rounded flex items-center justify-center">
                        <Truck className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">Status da Entrega</h3>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Recebido para Embarque */}
                      <div className="flex flex-col items-center text-center">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                            getStatusEtapa(dadosCarga.entrou_no_cd) === "completed" ? "bg-green-500" : "bg-slate-300"
                          }`}
                        >
                          <div
                            className={`w-6 h-6 rounded-full ${
                              getStatusEtapa(dadosCarga.entrou_no_cd) === "completed" ? "bg-white" : "bg-slate-500"
                            }`}
                          ></div>
                        </div>
                        <p className="font-semibold text-slate-900 text-sm">Recebido para Embarque</p>
                        <p className="text-xs text-slate-600">{dadosCarga.entrou_no_cd}</p>
                      </div>

                      {/* Linha conectora */}
                      <div
                        className={`flex-1 h-1 mx-4 ${
                          getStatusEtapa(dadosCarga.em_transito) === "completed" ? "bg-green-500" : "bg-slate-300"
                        }`}
                      ></div>

                      {/* Em Trânsito */}
                      <div className="flex flex-col items-center text-center">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                            getStatusEtapa(dadosCarga.em_transito) === "completed" ? "bg-green-500" : "bg-blue-500"
                          }`}
                        >
                          <Truck className="w-6 h-6 text-white" />
                        </div>
                        <p className="font-semibold text-slate-900 text-sm">Em Trânsito</p>
                        <p className="text-xs text-slate-600">
                          {dadosCarga.em_transito === "Aguardando ..." ? "" : dadosCarga.em_transito}
                        </p>
                      </div>

                      {/* Linha conectora */}
                      <div
                        className={`flex-1 h-1 mx-4 ${
                          getStatusEtapa(dadosCarga.data_entregue) === "completed" ? "bg-green-500" : "bg-slate-300"
                        }`}
                      ></div>

                      {/* Entregue ao Destinatário */}
                      <div className="flex flex-col items-center text-center">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                            getStatusEtapa(dadosCarga.data_entregue) === "completed" ? "bg-green-500" : "bg-slate-300"
                          }`}
                        >
                          <div
                            className={`w-6 h-6 rounded-full ${
                              getStatusEtapa(dadosCarga.data_entregue) === "completed" ? "bg-white" : "bg-slate-500"
                            }`}
                          ></div>
                        </div>
                        <p className="font-semibold text-slate-900 text-sm">Entregue ao Destinatário</p>
                        <p className="text-xs text-slate-600">{dadosCarga.data_entregue}</p>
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

  const UnitsSection = () => (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-6 py-2 mb-6">
            <MapPin className="w-5 h-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">Nossas Unidades</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-blue-600 mb-4">Presença Nacional</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Encontre a unidade Jeolog mais próxima de você e veja os detalhes de nossa rede de distribuição.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Mapa do Brasil */}
          <div className="relative">
            <Card className="shadow-2xl border-0 overflow-hidden bg-white">
              <CardContent className="p-8">
                <div className="relative">
                  <img
                    src="/mapaBrasil.svg"
                    alt="Mapa do Brasil - Unidades Jeolog"
                    className="w-full h-auto max-h-96 object-contain mx-auto"
                  />
                </div>
                <div className="mt-6 flex items-center justify-center space-x-8">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                    <span className="text-sm font-medium text-slate-700">Unidade Própria</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                    <span className="text-sm font-medium text-slate-700">Operador Logístico</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lista de Unidades */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Contatos por Estado</h3>
            <div className="grid gap-4">
              {states.map((state, index) => (
                <Card
                  key={index}
                  className={`hover:shadow-lg transition-all duration-300 hover:scale-105 border-0 cursor-pointer ${
                    state.featured
                      ? "ring-2 ring-blue-500 bg-gradient-to-r from-blue-50 to-blue-100"
                      : "bg-white shadow-md"
                  }`}
                  onClick={() => setSelectedUnit(state)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <h4 className="font-bold text-lg text-slate-900">{state.name}</h4>
                          <Badge className={`${state.color} text-white font-semibold`}>{state.code}</Badge>
                          {state.featured && (
                            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                              Destaque
                            </Badge>
                          )}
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
                        >
                          <Eye className="w-4 h-4 mr-1" />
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

        {/* Modal de Detalhes da Unidade */}
        {selectedUnit && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md shadow-2xl">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{selectedUnit.name}</h3>
                    <Badge className="bg-white/20 text-white mt-2">{selectedUnit.code}</Badge>
                  </div>
                  <button
                    onClick={() => setSelectedUnit(null)}
                    className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-semibold text-slate-900">Estado:</p>
                    <p className="text-slate-600">{selectedUnit.name}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Building className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-semibold text-slate-900">Cidade:</p>
                    <p className="text-slate-600">{selectedUnit.city}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-semibold text-slate-900">Endereço:</p>
                    <p className="text-slate-600">{selectedUnit.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Building className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-semibold text-slate-900">Bairro:</p>
                    <p className="text-slate-600">{selectedUnit.neighborhood}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-semibold text-slate-900">CEP:</p>
                    <p className="text-slate-600">{selectedUnit.cep}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-semibold text-slate-900">Telefone:</p>
                    <p className="text-slate-600">{selectedUnit.phone}</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button onClick={() => setSelectedUnit(null)} className="w-full bg-blue-600 hover:bg-blue-700">
                    Fechar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Estatísticas da Rede */}
        <div className="grid md:grid-cols-4 gap-6">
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
      </div>
    </section>
  )

  const CareersSection = () => (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-6 py-2 mb-6">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">Carreiras</span>
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Junte-se à <span className="text-blue-600">Jeolog</span>
          </h2>
          <p className="text-xl text-slate-600">Faça parte de uma equipe que cresce e coopera junto</p>
        </div>

        <Card className="shadow-2xl border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white text-center">
            <Users className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Candidate-se</h3>
            <p className="text-blue-100">Preencha o formulário abaixo e venha crescer conosco</p>
          </div>

          <CardContent className="p-8">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-slate-700 font-medium">
                    Nome completo *
                  </Label>
                  <Input id="name" placeholder="Digite seu nome completo" className="mt-2 h-12" />
                </div>
                <div>
                  <Label htmlFor="email" className="text-slate-700 font-medium">
                    E-mail *
                  </Label>
                  <Input id="email" type="email" placeholder="Digite seu e-mail" className="mt-2 h-12" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="phone" className="text-slate-700 font-medium">
                    Telefone *
                  </Label>
                  <Input id="phone" placeholder="(XX) X XXXX-XXXX" className="mt-2 h-12" />
                </div>
                <div>
                  <Label htmlFor="area" className="text-slate-700 font-medium">
                    Área de interesse *
                  </Label>
                  <Select>
                    <SelectTrigger className="mt-2 h-12">
                      <SelectValue placeholder="Selecione uma área de interesse" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="operacional">Operacional</SelectItem>
                      <SelectItem value="administrativo">Administrativo</SelectItem>
                      <SelectItem value="comercial">Comercial</SelectItem>
                      <SelectItem value="motorista">Motorista</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="resume" className="text-slate-700 font-medium">
                  Currículo
                </Label>
                <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">Arraste ou clique para enviar</p>
                  <p className="text-gray-400 text-sm mt-1">PDF, DOC ou DOCX até 5MB</p>
                </div>
              </div>

              <div>
                <Label htmlFor="message" className="text-slate-700 font-medium">
                  Mensagem
                </Label>
                <Textarea
                  id="message"
                  placeholder="Conte-nos por que você quer fazer parte do nosso time..."
                  rows={4}
                  className="mt-2"
                />
              </div>

              <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 h-12 font-semibold shadow-lg">
                Enviar Candidatura
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )

  const ContactSection = () => (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-6 py-2 mb-6">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">Contato</span>
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Fale com a <span className="text-blue-600">Jeolog</span>
          </h2>
          <p className="text-xl text-slate-600">Sua ponte direta com a excelência em logística</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="shadow-2xl border-0">
              <div className="bg-gradient-to-r from-slate-900 to-blue-900 p-8 text-white text-center">
                <MessageSquare className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Envie sua mensagem</h3>
                <p className="text-slate-300">Preencha o formulário abaixo e entraremos em contato</p>
              </div>

              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="contact-name" className="text-slate-700 font-medium">
                        Nome completo *
                      </Label>
                      <Input id="contact-name" placeholder="Digite seu nome completo" className="mt-2 h-12" />
                    </div>
                    <div>
                      <Label htmlFor="contact-phone" className="text-slate-700 font-medium">
                        Telefone *
                      </Label>
                      <Input id="contact-phone" placeholder="(XX) X XXXX-XXXX" className="mt-2 h-12" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="contact-email" className="text-slate-700 font-medium">
                        E-mail *
                      </Label>
                      <Input id="contact-email" type="email" placeholder="Digite seu e-mail" className="mt-2 h-12" />
                    </div>
                    <div>
                      <Label htmlFor="department" className="text-slate-700 font-medium">
                        Departamento *
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-2 h-12">
                          <SelectValue placeholder="Selecione o departamento" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="comercial">Comercial</SelectItem>
                          <SelectItem value="operacional">Operacional</SelectItem>
                          <SelectItem value="financeiro">Financeiro</SelectItem>
                          <SelectItem value="rh">Recursos Humanos</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="cpf" className="text-slate-700 font-medium">
                        CPF/CNPJ *
                      </Label>
                      <Input id="cpf" placeholder="Ex.: 123.456.789-00 ou 12.345.678/0001-23" className="mt-2 h-12" />
                    </div>
                    <div>
                      <Label htmlFor="subject" className="text-slate-700 font-medium">
                        Assunto *
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-2 h-12">
                          <SelectValue placeholder="Selecione um assunto" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cotacao">Cotação</SelectItem>
                          <SelectItem value="rastreamento">Rastreamento</SelectItem>
                          <SelectItem value="reclamacao">Reclamação</SelectItem>
                          <SelectItem value="elogio">Elogio</SelectItem>
                          <SelectItem value="outros">Outros</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="contact-message" className="text-slate-700 font-medium">
                      Mensagem *
                    </Label>
                    <Textarea id="contact-message" placeholder="Digite sua mensagem..." rows={4} className="mt-2" />
                  </div>

                  <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 h-12 font-semibold shadow-lg">
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-blue-600 mb-4">Contatos Rápidos</h3>
                <p className="text-slate-600 mb-6">Formas alternativas de comunicação</p>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-xl border border-green-200">
                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                      <WhatsApp className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">WhatsApp</p>
                      <p className="text-sm text-slate-600">(62) 3924-5523</p>
                    </div>
                    <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                      Enviar
                    </Button>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">E-mail</p>
                      <p className="text-sm text-slate-600">ouvidoria@jeolog.com.br</p>
                    </div>
                    <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">
                      Enviar
                    </Button>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-xl border border-red-200">
                    <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">Suporte Técnico</p>
                      <p className="text-sm text-slate-600">Rápido e preciso</p>
                    </div>
                    <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white">
                      Ligar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )

  const Footer = () => (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img src="/logo.svg" alt="Jeolog Logo" className="w-10 h-10 filter brightness-0 invert" />
              <span className="text-2xl font-bold">Jeolog</span>
            </div>
            <div className="space-y-2 text-slate-300">
              <h4 className="font-semibold text-yellow-400 mb-3">MATRIZ</h4>
              <p>Parque Industrial Vice-Presidente</p>
              <p>José Alencar II</p>
              <p>Aparecida de Goiânia, GO</p>
              <p>CEP 74993-392</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-yellow-400 mb-6">A JEOLOG</h4>
            <ul className="space-y-3 text-slate-300">
              <li>
                <button onClick={() => setActiveSection("services")} className="hover:text-white transition-colors">
                  Nossos Serviços
                </button>
              </li>
              <li>
                <button onClick={() => setActiveSection("units")} className="hover:text-white transition-colors">
                  Unidades
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Certificações
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-yellow-400 mb-6">FALE CONOSCO</h4>
            <div className="space-y-3 text-slate-300">
              <p>
                <strong>WhatsApp:</strong> (62) 3924-5523
              </p>
              <p>Faça parte do nosso time</p>
              <Button
                onClick={() => setActiveSection("careers")}
                variant="outline"
                size="sm"
                className="mt-3 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-slate-900"
              >
                Trabalhe Conosco
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-yellow-400 mb-6">OUVIDORIA</h4>
            <p className="text-slate-300 mb-4">Dúvidas? Fale com o nosso atendimento.</p>
            <p className="text-blue-400">ouvidoria@jeolog.com.br</p>
            <Button
              onClick={() => setActiveSection("contact")}
              variant="outline"
              size="sm"
              className="mt-3 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-slate-900"
            >
              Enviar E-mail
            </Button>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex space-x-6 text-sm text-slate-400">
              <a href="#" className="hover:text-white transition-colors">
                Aviso de Privacidade
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Política de Cookies
              </a>
            </div>
            <p className="text-sm text-slate-400">COPYRIGHT © 2025 JEOLOG. TODOS DIREITOS RESERVADOS.</p>
          </div>
        </div>
      </div>
    </footer>
  )

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return (
          <>
            <HeroCarousel />
            <ServicesGrid />
          </>
        )
      case "services":
        return <ServicesGrid />
      case "tracking":
        return <TrackingSection />
      case "units":
        return <UnitsSection />
      case "filiais":
        return <FiliaisSection />
      case "careers":
        return <CareersSection />
      case "contact":
        return <ContactSection />
      case "client-area":
        return <ClientArea />
      default:
        return (
          <>
            <HeroCarousel />
            <ServicesGrid />
          </>
        )
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <NavigationComponent />
      {renderSection()}
      <Footer />
      <LoginModal />

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-full w-16 h-16 shadow-2xl hover:shadow-green-500/25 hover:scale-110 transition-all duration-300"
        >
          <WhatsApp className="w-7 h-7" />
        </Button>
      </div>
    </div>
  )
}
