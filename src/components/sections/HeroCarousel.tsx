"use client"

import type React from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import Button from "../ui/Button"
import { useCarousel } from "../../hooks/useCarousel"
import { useAnimatedStats } from "../../hooks/useAnimatedStats"
import { HERO_SLIDES } from "../../constants/data"
import type { HeroSlide } from "../../types"
import StatsCard from "../common/StatsCard"

interface HeroCarouselProps {
  onSectionChange: (section: string) => void
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ onSectionChange }) => {
  const { currentSlide, goToSlide, nextSlide, prevSlide } = useCarousel(HERO_SLIDES.length)
  const animatedStats = useAnimatedStats()

  return (
    <section className="relative h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Carousel Container */}
      <div className="relative h-full">
        {HERO_SLIDES.map((slide: HeroSlide, index: number) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent" />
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
                      <Button size="lg" variant="primary" onClick={() => onSectionChange("contact")}>
                        {slide.cta}
                      </Button>
                      <Button size="lg" variant="outline" onClick={() => onSectionChange("services")}>
                        Nossos Serviços
                      </Button>
                    </div>
                  </div>

                  <div className="hidden lg:block">
                    <StatsCard animatedStats={animatedStats} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-20"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-20"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {HERO_SLIDES.map((_, index: number) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-yellow-400 w-8" : "bg-white/50 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroCarousel
