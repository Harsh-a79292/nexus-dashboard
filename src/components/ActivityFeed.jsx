import { motion } from 'framer-motion'
import Skeleton from './Skeleton'
import { ACTIVITIES } from '../constants/data'

export default function ActivityFeed({ loading }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      style={{
        background: 'var(--bg3)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        padding: '20px 22px',
      }}
    >
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--text2)',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          marginBottom: 16,
        }}
      >
        Recent Activity
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {loading
          ? [0, 1, 2, 3].map((i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Skeleton w={28} h={28} r={8} />
                <div style={{ flex: 1 }}>
                  <Skeleton w="70%" h={13} r={4} />
                  <div style={{ height: 4 }} />
                  <Skeleton w="40%" h={11} r={4} />
                </div>
              </div>
            ))
          : ACTIVITIES.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.07 }}
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: `${a.color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    color: a.color,
                    flexShrink: 0,
                  }}
                >
                  {a.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 450 }}>
                    {a.text}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>
                    {a.time}
                  </div>
                </div>
              </motion.div>
            ))}
      </div>
    </motion.div>
  )
}
