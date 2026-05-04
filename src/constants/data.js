export const INITIAL_TASKS = [
  { id: 1, text: 'Review Q3 product roadmap', done: false, priority: 'high', tag: 'Product' },
  { id: 2, text: 'Write technical spec for API v2', done: false, priority: 'high', tag: 'Engineering' },
  { id: 3, text: 'Design onboarding flow screens', done: true, priority: 'med', tag: 'Design' },
  { id: 4, text: 'Set up CI/CD pipeline for staging', done: false, priority: 'med', tag: 'DevOps' },
  { id: 5, text: 'Prepare investor deck slides', done: false, priority: 'low', tag: 'Growth' },
  { id: 6, text: 'User interviews — 5 participants', done: true, priority: 'high', tag: 'Research' },
]

export const AI_SUGGESTIONS = {
  design: [
    'Create wireframes for mobile app',
    'Update design system tokens',
    'Review accessibility contrast ratios',
    'Audit icon library consistency',
  ],
  code: [
    'Refactor authentication module',
    'Add unit tests for payment service',
    'Review open pull requests',
    'Fix memory leak in worker thread',
  ],
  meeting: [
    'Schedule weekly team sync',
    'Prepare agenda for board meeting',
    'Send follow-up from client call',
    'Block focus time for deep work',
  ],
  review: [
    'Review latest sprint velocity',
    'Audit team permissions and roles',
    'Check SLA compliance metrics',
    'Analyze user feedback themes',
  ],
  write: [
    'Draft release notes for v2.1',
    'Update API documentation',
    'Write post-mortem for incident',
    'Create onboarding email sequence',
  ],
}

export const ACTIVITIES = [
  { icon: '✓', text: 'Completed 3 tasks', time: '2m ago', color: 'var(--green)' },
  { icon: '↗', text: 'New task added to backlog', time: '15m ago', color: 'var(--accent2)' },
  { icon: '★', text: 'Sprint goal reached 80%', time: '1h ago', color: 'var(--amber)' },
  { icon: '⟳', text: 'CI pipeline passed', time: '2h ago', color: 'var(--purple)' },
  { icon: '!', text: 'Deployment scheduled', time: '3h ago', color: 'var(--red)' },
]

export const PROJECTS = [
  { name: 'Product v2', progress: 72, color: 'var(--accent)', tasks: 12 },
  { name: 'Mobile App', progress: 45, color: 'var(--purple)', tasks: 8 },
  { name: 'API Refactor', progress: 88, color: 'var(--green)', tasks: 6 },
]

export const NAV_ITEMS = [
  { icon: '◈', label: 'Dashboard', id: 'dashboard' },
  { icon: '◻', label: 'Tasks', id: 'tasks' },
  { icon: '◑', label: 'Analytics', id: 'analytics' },
  { icon: '◎', label: 'Projects', id: 'projects' },
  { icon: '◉', label: 'Team', id: 'team' },
]
