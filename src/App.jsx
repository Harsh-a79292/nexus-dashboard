import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from './components/Sidebar'
import StatCard from './components/StatCard'
import TaskItem from './components/TaskItem'
import AIAssistant from './components/AIAssistant'
import ActivityFeed from './components/ActivityFeed'
import ProjectsPanel from './components/ProjectsPanel'
import { INITIAL_TASKS } from './constants/data'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [active, setActive] = useState('dashboard')
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [loading, setLoading] = useState(true)
  const [dragId, setDragId] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    setTimeout(() => setLoading(false), 1600)
  }, [])

  const addTask = (text) => {
    setTasks((prev) => [
      { id: Date.now(), text, done: false, priority: 'med', tag: 'General' },
      ...prev,
    ])
  }

  const toggleTask = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id))

  const done = tasks.filter((t) => t.done).length
  const total = tasks.length

  const filtered =
    filter === 'all'
      ? tasks
      : filter === 'active'
      ? tasks.filter((t) => !t.done)
      : tasks.filter((t) => t.done)

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        active={active}
        setActive={setActive}
      />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            height: 60,
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            gap: 16,
            flexShrink: 0,
            background: 'var(--bg2)',
          }}
        >
          <motion.button
            whileHover={{ background: 'var(--bg4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSidebarOpen((o) => !o)}
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text2)',
              fontSize: 16,
              transition: 'background 0.15s',
            }}
          >
            ☰
          </motion.button>

          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>
              Good morning, Alex ✦
            </div>
            <div style={{ fontSize: 12, color: 'var(--text3)' }}>
              {total - done} tasks remaining · {done} completed today
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <motion.button
              whileHover={{ background: 'var(--bg4)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                border: '1px solid var(--border)',
                fontSize: 12.5,
                color: 'var(--text2)',
                transition: 'background 0.15s',
              }}
            >
              ⌘K Quick Action
            </motion.button>
            <motion.button
              whileHover={{ background: 'rgba(99,102,241,0.2)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => addTask('New task')}
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                background: 'rgba(99,102,241,0.12)',
                border: '1px solid rgba(99,102,241,0.3)',
                fontSize: 12.5,
                color: 'var(--accent2)',
                transition: 'background 0.15s',
              }}
            >
              + New Task
            </motion.button>
          </div>
        </motion.header>

        {/* Body */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '24px 28px',
            display: 'flex',
            gap: 24,
          }}
        >
          {/* Left Column */}
          <div
            style={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            {/* Stats */}
            <div style={{ display: 'flex', gap: 14 }}>
              <StatCard
                label="Tasks Done"
                value={done}
                sub={`of ${total} total`}
                color="var(--green)"
                delay={0.1}
                loading={loading}
              />
              <StatCard
                label="Streak"
                value={7}
                suffix="d"
                sub="Personal best: 12d"
                color="var(--amber)"
                delay={0.15}
                loading={loading}
              />
              <StatCard
                label="Focus Score"
                value={84}
                suffix="%"
                sub="↑ 6% vs last week"
                color="var(--accent2)"
                delay={0.2}
                loading={loading}
              />
              <StatCard
                label="Open PRs"
                value={3}
                sub="2 need review"
                color="var(--purple)"
                delay={0.25}
                loading={loading}
              />
            </div>

            {/* AI Assistant */}
            <AIAssistant onAddTask={addTask} />

            {/* Tasks Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              style={{
                background: 'var(--bg3)',
                border: '1px solid var(--border)',
                borderRadius: 14,
                padding: '20px 22px',
                flex: 1,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--text2)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}
                >
                  Tasks
                </div>
                <div style={{ display: 'flex', gap: 4 }}>
                  {['all', 'active', 'done'].map((f) => (
                    <motion.button
                      key={f}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setFilter(f)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 6,
                        fontSize: 12,
                        fontWeight: 450,
                        background:
                          filter === f ? 'rgba(99,102,241,0.15)' : 'transparent',
                        color: filter === f ? 'var(--accent2)' : 'var(--text3)',
                        border:
                          filter === f
                            ? '1px solid rgba(99,102,241,0.25)'
                            : '1px solid transparent',
                        transition: 'background 0.15s, color 0.15s',
                      }}
                    >
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                    </motion.button>
                  ))}
                </div>
              </div>

              {loading ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} style={{ padding: '12px 0' }}>
                      <div
                        style={{
                          height: 20,
                          borderRadius: 8,
                          background: 'var(--bg4)',
                          overflow: 'hidden',
                          position: 'relative',
                        }}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {filtered.map((task, index) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      index={index}
                      onToggle={toggleTask}
                      onDelete={deleteTask}
                      dragId={dragId}
                      setDragId={setDragId}
                      tasks={tasks}
                      setTasks={setTasks}
                    />
                  ))}
                </AnimatePresence>
              )}

              {!loading && filtered.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    textAlign: 'center',
                    padding: '40px 0',
                    color: 'var(--text3)',
                    fontSize: 13,
                  }}
                >
                  No tasks here. Add one above ↑
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Right Column */}
          <div
            style={{
              width: 280,
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <ActivityFeed loading={loading} />
            <ProjectsPanel loading={loading} />

            {/* AI Insight Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              style={{
                background:
                  'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.12))',
                border: '1px solid rgba(99,102,241,0.2)',
                borderRadius: 14,
                padding: '20px 22px',
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: 'var(--accent3)',
                  marginBottom: 8,
                }}
              >
                ✦ AI Insight
              </div>
              <div
                style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.7 }}
              >
                You have{' '}
                <strong style={{ color: 'var(--text)' }}>3 high-priority tasks</strong> due
                this week. Consider blocking 2h focus sessions each morning to clear them.
              </div>
              <motion.button
                whileHover={{ background: 'rgba(99,102,241,0.2)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  marginTop: 14,
                  padding: '7px 14px',
                  borderRadius: 8,
                  background: 'rgba(99,102,241,0.12)',
                  border: '1px solid rgba(99,102,241,0.25)',
                  fontSize: 12,
                  color: 'var(--accent2)',
                  width: '100%',
                  transition: 'background 0.15s',
                }}
              >
                View full analysis →
              </motion.button>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
