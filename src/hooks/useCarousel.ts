"use client"

import { useState, useEffect } from "react"

export const useCarousel = (itemsLength: number, autoSlideInterval = 6000) => {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % itemsLength)
    }, autoSlideInterval)

    return () => clearInterval(timer)
  }, [itemsLength, autoSlideInterval])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % itemsLength)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + itemsLength) % itemsLength)
  }

  return {
    currentSlide,
    goToSlide,
    nextSlide,
    prevSlide,
  }
}
