"use client"

import { useState, useRef, useEffect } from "react"
import { Trash2 } from "lucide-react"

export default function HoldToDeleteButton() {
  const [isHolding, setIsHolding] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const animationRef = useRef<number | null>(null)
  const startTimeRef = useRef<number | null>(null)
  const HOLD_DURATION = 1500 // 1.5 seconds to complete

  // Handle animation frame updates for smooth progress
  const updateProgress = (timestamp: number) => {
    if (!startTimeRef.current) {
      startTimeRef.current = timestamp
    }

    const elapsed = timestamp - startTimeRef.current
    const newProgress = Math.min(elapsed / HOLD_DURATION, 1)
    setProgress(newProgress)

    if (newProgress < 1) {
      animationRef.current = requestAnimationFrame(updateProgress)
    } else {
      setIsComplete(true)
      timerRef.current = setTimeout(() => {
        resetButton()
      }, 1000)
    }
  }

  const startHolding = () => {
    setIsHolding(true)
    startTimeRef.current = null
    animationRef.current = requestAnimationFrame(updateProgress)
  }

  const stopHolding = () => {
    if (!isComplete) {
      resetButton()
    }
  }

  const resetButton = () => {
    setIsHolding(false)
    setProgress(0)
    setIsComplete(false)
    startTimeRef.current = null

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
      animationRef.current = null
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  // Clean up any timers/animations when component unmounts
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <div className="flex items-center justify-center min-h-[400px] bg-white">
      <button
        className="relative flex items-center gap-2 px-6 py-3 overflow-hidden text-lg font-medium transition-all duration-200 bg-gray-100 rounded-full w-60 focus:outline-none"
        onMouseDown={startHolding}
        onMouseUp={stopHolding}
        onMouseLeave={stopHolding}
        onTouchStart={startHolding}
        onTouchEnd={stopHolding}
      >
        {/* Red background that grows with clip-path */}
        <div
          className="absolute inset-0 bg-red-200 transition-all duration-200"
          style={{
            clipPath: isHolding
              ? `polygon(0 0, ${progress * 100}% 0, ${progress * 100}% 100%, 0 100%)`
              : "polygon(0 0, 0 0, 0 100%, 0 100%)",
          }}
        />

        {/* Icon container with red background */}
        <div
          className={`relative z-10 flex items-center justify-center w-6 h-6 ${isHolding ? "text-red-500" : "text-red-400"}`}
        >
          <Trash2 size={20} />
        </div>

        {/* Text that changes color as the red background passes */}
        <div className="relative z-10 flex">
          <span className={`transition-colors duration-200 ${isHolding ? "text-red-500" : "text-red-400"}`}>
            Hold to
          </span>
          <span className="ml-1.5 text-gray-800">Delete</span>
        </div>
      </button>
    </div>
  )
}

