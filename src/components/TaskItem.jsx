import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function PriorityBadge({ p }) {
  const map = {
    high: ['#ef4444', '#2a1414'],
    med: ['#f59e0b', '#2a2214'],
    low: ['#10b981', '#0f2820'],
  }
  const [c, bg] = map[p] || map.low
  return (
    <span
      style={{
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.07em',
        textTransform: 'uppercase',
        color: c,
        background: bg,
        borderRadius: 4,
        padding: '2px 7px',
      }}
    >
      {p}
    </span>
  )
}

function TagBadge({ tag }) {
  return (
    <span
      style={{
        fontSize: 11,
        color: 'var(--text3)',
        background: 'var(--bg4)',
        borderRadius: 4,
        padding: '2px 7px',
        border: '1px solid var(--border)',
      }}
    >
      {tag}
    </span>
  )
}

export default function TaskItem({
  task,
  onToggle,
  onDelete,
  dragId,
  setDragId,
  tasks,
  setTasks,
}) {
  const [hovered, setHovered] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const handleDragStart = () => setDragId(task.id)
  const handleDragEnd = () => setDragId(null)
  const handleDragOver = (e) => { e.preventDefault(); setDragOver(true) }
  const handleDragLeave = () => setDragOver(false)
  const handleDrop = () => {
    setDragOver(false)
    if (dragId === null || dragId === task.id) return
    const from = tasks.findIndex((t) => t.id === dragId)
    const to = tasks.findIndex((t) => t.id === task.id)
    if (from === -1 || to === -1) return
    const next = [...tasks]
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    setTasks(next)
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 14px',
        borderRadius: 10,
        border: dragOver ? '1px solid var(--accent)' : '1px solid var(--border)',
        background: dragOver
          ? 'rgba(99,102,241,0.07)'
          : hovered
          ? 'var(--bg4)'
          : 'var(--bg3)',
        marginBottom: 6,
        cursor: 'grab',
        transition: 'background 0.15s, border-color 0.15s',
        opacity: task.done ? 0.55 : 1,
      }}
    >
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={() => onToggle(task.id)}
        style={{
          width: 20,
          height: 20,
          borderRadius: 6,
          flexShrink: 0,
          border: task.done ? 'none' : '1.5px solid var(--border2)',
          background: task.done ? 'var(--green)' : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.2s, border-color 0.2s',
        }}
      >
        {task.done && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{ color: '#fff', fontSize: 11, fontWeight: 700, lineHeight: 1 }}
          >
            ✓
          </motion.span>
        )}
      </motion.button>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 13.5,
            fontWeight: 450,
            color: task.done ? 'var(--text3)' : 'var(--text)',
            textDecoration: task.done ? 'line-through' : 'none',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            transition: 'color 0.2s',
          }}
        >
          {task.text}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
        <PriorityBadge p={task.priority} />
        <TagBadge tag={task.tag} />
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.15 }}
            onClick={() => onDelete(task.id)}
            whileHover={{ color: 'var(--red)' }}
            style={{
              color: 'var(--text3)',
              fontSize: 16,
              lineHeight: 1,
              padding: '0 2px',
              flexShrink: 0,
            }}
          >
            ×
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
