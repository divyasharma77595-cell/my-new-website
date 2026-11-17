import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

const staggerChildren = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

export function ScrollReveal({ children, className = '', variant = 'item' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const V = variant === 'item' ? variants : staggerChildren
  return (
    <motion.div ref={ref} initial="hidden" animate={visible ? 'visible' : 'hidden'} variants={V} className={className}>
      {children}
    </motion.div>
  )
}

export default ScrollReveal
