"use client"

import type React from "react"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import Button from "../ui/Button"
import { NAVIGATION_ITEMS } from "../../constants/data"
import type { NavigationItem } from "../../types"

interface HeaderProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

const Header: React.FC<HeaderProps> = ({ activeSection, onSectionChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleNavClick = (key: string) => {
    onSectionChange(key)
    setIsMenuOpen(false)
  }

  return (
    <nav className="bg-white/95 backdrop-blur-md text-slate-800 sticky top-0 z-50 shadow-lg border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src="/logo.svg" alt="Jeolog Logo" className="w-12 h-12" />
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Jeolog
              </span>
              <div className="text-xs text-slate-500 font-medium">TRANSPORTES</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-1">
            {NAVIGATION_ITEMS.map((item: NavigationItem) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeSection === item.key
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-600 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="text-right">
              <div className="text-xs text-slate-500">Fale Conosco</div>
              <div className="text-sm font-bold text-blue-600">(62) 3412-8480</div>
            </div>
            <Button variant="primary">Cotação Rápida</Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 space-y-2 border-t border-slate-200">
            {NAVIGATION_ITEMS.map((item: NavigationItem) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.key)}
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
}

export default Header
