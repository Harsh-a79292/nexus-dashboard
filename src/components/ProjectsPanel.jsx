import { motion } from 'framer-motion'
import Skeleton from './Skeleton'
import { PROJECTS } from '../constants/data'

function ProgressBar({ value, color }) {
  return (
    <div
      style={{
        height: 4,
        borderRadius: 2,
        background: 'var(--bg5)',
        overflow: 'hidden',
      }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ height: '100%', background: color, borderRadius: 2 }}
      />
    </div>
  )
}

export default function ProjectsPanel({ loading }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.5 }}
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
        Projects
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {loading
          ? [0, 1, 2].map((i) => (
              <div key={i}>
                <Skeleton w="60%" h={13} r={4} />
                <div style={{ height: 8 }} />
                <Skeleton h={4} r={2} />
              </div>
            ))
          : PROJECTS.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + i * 0.08 }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 450, color: 'var(--text)' }}>
                    {p.name}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      color: 'var(--text3)',
                      fontFamily: 'var(--mono)',
                    }}
                  >
                    {p.progress}%
                  </span>
                </div>
                <ProgressBar value={p.progress} color={p.color} />
                <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 6 }}>
                  {p.tasks} open tasks
                </div>
              </motion.div>
            ))}
      </div>
    </motion.div>
  )
}
