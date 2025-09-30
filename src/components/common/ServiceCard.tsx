import type React from "react"
import { Card, CardContent } from "../ui/Card"
import type { ServiceCard as ServiceCardType } from "../../types"

interface ServiceCardProps {
  service: ServiceCardType
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const { title, description, icon: Icon, accentIcon: AccentIcon, features, gradient, iconColor } = service

  return (
    <Card hover className={`group bg-gradient-to-br ${gradient}`}>
      <CardContent className="p-8">
        <div className="relative mb-6">
          <div
            className={`w-20 h-20 bg-gradient-to-br ${iconColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
          >
            <Icon className="w-10 h-10 text-white" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
            <AccentIcon className="w-4 h-4 text-slate-900" />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
        <p className="text-slate-600 mb-6">{description}</p>

        <div className="space-y-3">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm text-slate-600">{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default ServiceCard
