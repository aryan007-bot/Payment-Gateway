import { useEffect, useRef, useState } from "react"
import { motion, useInView, animate } from "framer-motion"

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  className?: string
}

export function AnimatedCounter({ value, prefix = "", suffix = "", decimals = 2, className = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (inView) {
      const controls = animate(0, value, {
        duration: 1.5,
        ease: "easeOut",
        onUpdate: (v) => setDisplayValue(v),
      })
      return () => controls.stop()
    }
  }, [inView, value])

  return (
    <motion.span ref={ref} className={className}>
      {prefix}{displayValue.toFixed(decimals)}{suffix}
    </motion.span>
  )
}
