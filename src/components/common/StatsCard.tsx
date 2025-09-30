import type React from "react"
import { Building, Truck, Package, Globe } from "lucide-react"
import { Card, CardContent } from "../ui/Card"
import type { AnimatedStats } from "../../types"

interface StatsCardProps {
  animatedStats: AnimatedStats
}

const StatsCard: React.FC<StatsCardProps> = ({ animatedStats }) => {
  const stats = [
    {
      icon: Building,
      value: animatedStats.units.toString().padStart(2, "0"),
      label: "Unidades",
      gradient: "from-yellow-400 to-yellow-500",
    },
    {
      icon: Truck,
      value: `${animatedStats.trucks}+`,
      label: "Caminhões",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      icon: Package,
      value: `${(animatedStats.deliveries / 1000).toFixed(0)}K+`,
      label: "Entregas/Mês",
      gradient: "from-green-500 to-green-600",
    },
    {
      icon: Globe,
      value: `${(animatedStats.area / 1000).toFixed(0)}K`,
      label: "m² Operacional",
      gradient: "from-purple-500 to-purple-600",
    },
  ]

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-yellow-400/20 rounded-3xl blur-3xl" />
      <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl">
        <CardContent className="p-8">
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-slate-300 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default StatsCard
