"use client"

import { useState, useEffect } from "react"
import type { AnimatedStats } from "../types"
import { STATS_TARGETS } from "../constants/data"

export const useAnimatedStats = () => {
  const [animatedStats, setAnimatedStats] = useState<AnimatedStats>({
    units: 0,
    area: 0,
    deliveries: 0,
    trucks: 0,
  })

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const stepTime = duration / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedStats({
        units: Math.floor(STATS_TARGETS.units * progress),
        area: Math.floor(STATS_TARGETS.area * progress),
        deliveries: Math.floor(STATS_TARGETS.deliveries * progress),
        trucks: Math.floor(STATS_TARGETS.trucks * progress),
      })

      if (currentStep >= steps) {
        clearInterval(timer)
        setAnimatedStats(STATS_TARGETS)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [])

  return animatedStats
}
