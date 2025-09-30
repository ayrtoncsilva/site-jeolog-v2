import type React from "react"
export interface HeroSlide {
  id: number
  title: string
  subtitle: string
  description: string
  image: string
  cta: string
  stats: string
}

export interface State {
  name: string
  code: string
  phone: string
  type: "own" | "partner"
  color: string
  featured?: boolean
}

export interface AnimatedStats {
  units: number
  area: number
  deliveries: number
  trucks: number
}

export interface NavigationItem {
  key: string
  label: string
}

export interface ServiceCard {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  accentIcon: React.ComponentType<{ className?: string }>
  features: string[]
  gradient: string
  iconColor: string
}
