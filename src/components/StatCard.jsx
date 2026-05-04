import { motion } from 'framer-motion'
import Counter from './Counter'
import Skeleton from './Skeleton'

export default function StatCard({ label, value, suffix, sub, color, delay, loading }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      style={{
        background: 'var(--bg3)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        padding: '20px 22px',
        flex: 1,
        minWidth: 0,
      }}
    >
      {loading ? (
        <>
          <Skeleton w={80} h={13} r={4} />
          <div style={{ height: 8 }} />
          <Skeleton w={60} h={28} r={6} />
          <div style={{ height: 8 }} />
          <Skeleton w={100} h={12} r={4} />
        </>
      ) : (
        <>
          <div
            style={{
              fontSize: 12,
              color: 'var(--text3)',
              fontWeight: 500,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            {label}
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 600,
              color,
              lineHeight: 1,
              marginBottom: 6,
            }}
          >
            <Counter to={value} suffix={suffix || ''} />
          </div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>{sub}</div>
        </>
      )}
    </motion.div>
  )
}
