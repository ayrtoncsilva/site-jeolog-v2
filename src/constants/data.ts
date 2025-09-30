import type { HeroSlide, State, NavigationItem } from "../types"
import { Truck, Package, Navigation, Zap, Target, TrendingUp } from "lucide-react"

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    title: "CONECTAMOS",
    subtitle: "O BRASIL",
    description: "Soluções logísticas que aproximam distâncias e criam oportunidades",
    image: "/caminhao1.jpg",
    cta: "Solicitar Cotação",
    stats: "8 Estados Conectados",
  },
  {
    id: 2,
    title: "TECNOLOGIA",
    subtitle: "EM MOVIMENTO",
    description: "Rastreamento inteligente e gestão avançada para sua carga",
    image: "/caminhao3.jpg",
    cta: "Rastrear Carga",
    stats: "24/7 Monitoramento",
  },
  {
    id: 3,
    title: "FROTA",
    subtitle: "MODERNA",
    description: "Mais de 300 caminhões equipados com tecnologia de ponta",
    image: "/caminhao2.jpg",
    cta: "Conheça Nossa Frota",
    stats: "+300 Caminhões",
  },
]

export const STATES: State[] = [
  { name: "Minas Gerais", code: "MG", phone: "(31) 3191-2160", type: "own", color: "bg-blue-600" },
  { name: "Distrito Federal", code: "DF", phone: "(61) 3363-7200", type: "own", color: "bg-blue-600" },
  { name: "Ceará", code: "CE", phone: "(85) 3119-6604", type: "partner", color: "bg-orange-500" },
  { name: "Goiás", code: "GO", phone: "(62) 3412-8480", type: "own", color: "bg-blue-600" },
  { name: "Pernambuco", code: "PE", phone: "(81) 3132-2125", type: "own", color: "bg-blue-600", featured: true },
  { name: "Bahia", code: "BA", phone: "(71) 3301-0485", type: "partner", color: "bg-orange-500" },
  { name: "Paraíba", code: "PB", phone: "(83) 3142-9285", type: "partner", color: "bg-orange-500" },
  { name: "Espírito Santo", code: "ES", phone: "(27) 3441-9805", type: "partner", color: "bg-orange-500" },
]

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { key: "home", label: "Início" },
  { key: "services", label: "Serviços" },
  { key: "tracking", label: "Rastreamento" },
  { key: "units", label: "Unidades" },
  { key: "careers", label: "Carreiras" },
  { key: "contact", label: "Contato" },
]

export const SERVICES = [
  {
    id: "carga-lotacao",
    title: "Carga Lotação",
    description: "Transporte dedicado com 100% da capacidade da carreta para suas grandes demandas.",
    icon: Truck,
    accentIcon: Zap,
    features: ["Capacidade total otimizada", "Entrega direta ao destino", "Rastreamento em tempo real"],
    gradient: "from-white to-blue-50",
    iconColor: "from-blue-500 to-blue-600",
  },
  {
    id: "carga-fracionada",
    title: "Carga Fracionada",
    description: "Solução econômica para pequenas e médias quantidades com máxima eficiência.",
    icon: Package,
    accentIcon: Target,
    features: ["Custo-benefício otimizado", "Consolidação inteligente", "Rede de distribuição nacional"],
    gradient: "from-white to-green-50",
    iconColor: "from-green-500 to-green-600",
  },
  {
    id: "cross-docking",
    title: "Cross Docking",
    description: "Operação integrada que acelera o fluxo de mercadorias nos centros de distribuição.",
    icon: Navigation,
    accentIcon: TrendingUp,
    features: ["Redução de tempo de trânsito", "Otimização de estoque", "Maior agilidade na entrega"],
    gradient: "from-white to-purple-50",
    iconColor: "from-purple-500 to-purple-600",
  },
]

export const STATS_TARGETS = {
  units: 8,
  area: 60000,
  deliveries: 25000,
  trucks: 300,
}
