import { useEffect, useRef } from 'react'
import { animate } from 'framer-motion'

export default function Counter({ to, duration = 1.5, suffix = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    const ctrl = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(v) {
        if (node) node.textContent = Math.round(v) + suffix
      },
    })
    return () => ctrl.stop()
  }, [to, duration, suffix])

  return <span ref={ref}>0{suffix}</span>
}
