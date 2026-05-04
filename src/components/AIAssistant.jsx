import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AI_SUGGESTIONS } from '../constants/data'

export default function AIAssistant({ onAddTask }) {
  const [val, setVal] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [thinking, setThinking] = useState(false)
  const [focused, setFocused] = useState(false)

  const getSuggestions = useCallback((text) => {
    const t = text.toLowerCase()
    for (const [key, list] of Object.entries(AI_SUGGESTIONS)) {
      if (t.includes(key)) return list
    }
    if (t.length > 2) {
      return [
        `Research best practices for "${text}"`,
        `Schedule time to work on ${text}`,
        `Create a checklist for ${text}`,
        `Set a deadline for ${text} task`,
      ]
    }
    return []
  }, [])

  const handleChange = (e) => {
    setVal(e.target.value)
    if (e.target.value.length > 2) {
      setThinking(true)
      setTimeout(() => {
        setSuggestions(getSuggestions(e.target.value))
        setThinking(false)
      }, 420)
    } else {
      setSuggestions([])
      setThinking(false)
    }
  }

  const addSuggestion = (s) => {
    onAddTask(s)
    setVal('')
    setSuggestions([])
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && val.trim()) {
      onAddTask(val.trim())
      setVal('')
      setSuggestions([])
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      style={{
        background: 'var(--bg3)',
        border: `1px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 14,
        padding: '16px 18px',
        transition: 'border-color 0.2s',
        marginBottom: 20,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: suggestions.length > 0 || thinking ? 14 : 0,
        }}
      >
        <motion.div
          animate={thinking ? { rotate: 360 } : { rotate: 0 }}
          transition={thinking ? { duration: 1, repeat: Infinity, ease: 'linear' } : {}}
          style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: 'linear-gradient(135deg, var(--accent), var(--purple))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontSize: 13,
          }}
        >
          ✦
        </motion.div>

        <input
          value={val}
          onChange={handleChange}
          onKeyDown={handleKey}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false)
            setTimeout(() => setSuggestions([]), 200)
          }}
          placeholder="Ask AI to suggest tasks... (try 'design', 'code', 'meeting')"
          style={{
            flex: 1,
            background: 'transparent',
            color: 'var(--text)',
            fontSize: 13.5,
          }}
        />
        <div
          style={{
            fontSize: 11,
            color: 'var(--text3)',
            fontFamily: 'var(--mono)',
            flexShrink: 0,
          }}
        >
          ↵ add
        </div>
      </div>

      <AnimatePresence>
        {thinking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '2px 0' }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 0.7, delay: i * 0.12, repeat: Infinity }}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 3,
                  background: 'var(--accent2)',
                }}
              />
            ))}
            <span style={{ fontSize: 12, color: 'var(--text3)', marginLeft: 6 }}>
              AI thinking…
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {suggestions.length > 0 && !thinking && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div
              style={{
                fontSize: 11,
                color: 'var(--text3)',
                fontWeight: 500,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}
            >
              Suggestions
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {suggestions.map((s, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{
                    background: 'rgba(99,102,241,0.15)',
                    borderColor: 'var(--accent)',
                  }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => addSuggestion(s)}
                  style={{
                    fontSize: 12,
                    color: 'var(--text2)',
                    background: 'var(--bg4)',
                    border: '1px solid var(--border)',
                    borderRadius: 6,
                    padding: '5px 10px',
                    cursor: 'pointer',
                    transition: 'background 0.15s, border-color 0.15s',
                  }}
                >
                  + {s}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
