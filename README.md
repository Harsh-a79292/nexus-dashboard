# ✦ Nexus — AI Productivity Dashboard

A modern, dark-themed AI productivity dashboard built with React + Framer Motion.

## Features
- Dark theme UI (Linear/Notion inspired)
- Animated sidebar with smooth open/close
- Stat cards with animated counters
- Drag & drop task reordering
- AI assistant with smart task suggestions
- Loading skeletons
- Staggered page load animations
- Micro-interactions on all elements

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
# http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── AIAssistant.jsx    # AI input with suggestions
│   ├── ActivityFeed.jsx   # Recent activity list
│   ├── Counter.jsx        # Animated number counter
│   ├── ProjectsPanel.jsx  # Project progress bars
│   ├── Sidebar.jsx        # Collapsible navigation
│   ├── Skeleton.jsx       # Loading skeleton shimmer
│   ├── StatCard.jsx       # Stat metric cards
│   └── TaskItem.jsx       # Draggable task row
├── constants/
│   └── data.js            # All static data & config
├── App.jsx                # Main layout & state
├── main.jsx               # React entry point
└── index.css              # CSS variables & global styles
```

## Tech Stack
- React 18
- Framer Motion 10
- Vite 5
