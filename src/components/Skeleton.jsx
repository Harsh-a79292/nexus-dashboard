import { motion } from 'framer-motion'

export default function Skeleton({ w = '100%', h = 16, r = 6 }) {
  return (
    <motion.div
      style={{
        width: w,
        height: h,
        borderRadius: r,
        background: 'var(--bg4)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)',
        }}
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
    </motion.div>
  )
}
