import type React from "react"
import { cn } from "../../utils/cn"

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

const Card: React.FC<CardProps> = ({ children, className, hover = false }) => {
  return (
    <div
      className={cn(
        "bg-white rounded-xl shadow-lg border-0 overflow-hidden",
        hover && "hover:shadow-2xl hover:-translate-y-2 transition-all duration-500",
        className,
      )}
    >
      {children}
    </div>
  )
}

interface CardContentProps {
  children: React.ReactNode
  className?: string
}

const CardContent: React.FC<CardContentProps> = ({ children, className }) => {
  return <div className={cn("p-6", className)}>{children}</div>
}

export { Card, CardContent }
