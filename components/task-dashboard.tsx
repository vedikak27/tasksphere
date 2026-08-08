'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Archive,
  Bell,
  Check,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Clock3,
  FileText,
  FolderKanban,
  LayoutDashboard,
  ListFilter,
  Menu,
  Moon,
  MoreHorizontal,
  PanelLeftClose,
  Plus,
  Search,
  Settings,
  Sparkles,
  Sun,
  Tag,
  Users,
  X,
} from 'lucide-react'

type Status = 'To do' | 'In progress' | 'Done'
type Priority = 'Low' | 'Medium' | 'High'

type Task = {
  id: number
  title: string
  project: string
  status: Status
  priority: Priority
  due: string
  owner: string
  initials: string
}

const initialTasks: Task[] = [
  { id: 1, title: 'Review homepage copy', project: 'Website redesign', status: 'In progress', priority: 'High', due: 'Today', owner: 'Maya Chen', initials: 'MC' },
  { id: 2, title: 'Create onboarding checklist', project: 'Product launch', status: 'To do', priority: 'Medium', due: 'Tomorrow', owner: 'Jordan Lee', initials: 'JL' },
  { id: 3, title: 'QA mobile navigation', project: 'Website redesign', status: 'To do', priority: 'High', due: 'Aug 12', owner: 'Maya Chen', initials: 'MC' },
  { id: 4, title: 'Send launch announcement', project: 'Product launch', status: 'Done', priority: 'Low', due: 'Aug 10', owner: 'Alex Kim', initials: 'AK' },
  { id: 5, title: 'Update team permissions', project: 'Operations', status: 'In progress', priority: 'Medium', due: 'Aug 15', owner: 'Alex Kim', initials: 'AK' },
]

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My tasks', icon: ClipboardList, count: 8 },
  { label: 'Projects', icon: FolderKanban },
  { label: 'Team', icon: Users },
]

function StatusPill({ status }: { status: Status }) {
  const styles = { 'To do': 'status-todo', 'In progress': 'status-progress', Done: 'status-done' }
  return <span className={`status-pill ${styles[status]}`}><span className="status-dot" />{status}</span>
}

function PriorityPill({ priority }: { priority: Priority }) {
  return <span className={`priority-pill priority-${priority.toLowerCase()}`}><Tag size={12} />{priority}</span>
}

export function TaskDashboard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [activeNav, setActiveNav] = useState('Overview')
  const [filter, setFilter] = useState<'All' | Status>('All')
  const [query, setQuery] = useState('')
  const [dark, setDark] = useState(false)
  const [showAdd, setShowAdd] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [mobileNav, setMobileNav] = useState(false)

  useEffect(() => {
    const saved = window.localStorage.getItem('agile-flow-tasks')
    const savedTheme = window.localStorage.getItem('agile-flow-theme')
    if (saved) setTasks(JSON.parse(saved))
    if (savedTheme === 'dark') setDark(true)
  }, [])

  useEffect(() => {
    window.localStorage.setItem('agile-flow-tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem('agile-flow-theme', dark ? 'dark' : 'light')
  }, [dark])

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesFilter = filter === 'All' || task.status === filter
    const needle = query.toLowerCase()
    return matchesFilter && (!needle || `${task.title} ${task.project} ${task.owner}`.toLowerCase().includes(needle))
  }), [tasks, filter, query])

  const addTask = () => {
    if (!newTitle.trim()) return
    setTasks((current) => [{ id: Date.now(), title: newTitle.trim(), project: 'Personal', status: 'To do', priority: 'Medium', due: 'No date', owner: 'You', initials: 'YO' }, ...current])
    setNewTitle('')
    setShowAdd(false)
  }

  const cycleStatus = (id: number) => setTasks((current) => current.map((task) => task.id === id ? { ...task, status: task.status === 'To do' ? 'In progress' : task.status === 'In progress' ? 'Done' : 'To do' } : task))

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-mark"><Sparkles size={17} /></div><span>agile<span className="brand-dot">.</span>flow</span><button className="icon-button sidebar-close" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={18} /></button></div>
        <div className="workspace-switcher"><div className="workspace-avatar">A</div><div><strong>Acme workspace</strong><small>Free plan</small></div><ChevronDown size={15} /></div>
        <nav className="main-nav" aria-label="Main navigation">
          <p className="nav-label">Workspace</p>
          {navItems.map(({ label, icon: Icon, count }) => <button key={label} className={`nav-item ${activeNav === label ? 'active' : ''}`} onClick={() => { setActiveNav(label); setMobileNav(false) }}><Icon size={18} /><span>{label}</span>{count && <b>{count}</b>}</button>)}
          <p className="nav-label nav-label-spaced">Manage</p>
          <button className="nav-item"><Archive size={18} /><span>Archive</span></button>
          <button className="nav-item" onClick={() => setActiveNav('Settings')}><Settings size={18} /><span>Settings</span></button>
        </nav>
        <div className="sidebar-footer"><div className="help-card"><CircleHelp size={18} /><div><strong>Need a hand?</strong><span>Visit our help center</span></div></div><button className="profile"><div className="profile-avatar">GU</div><div><strong>Guest User</strong><span>guest@agile.flow</span></div><MoreHorizontal size={18} /></button></div>
      </aside>
      {mobileNav && <button className="mobile-overlay" onClick={() => setMobileNav(false)} aria-label="Close navigation overlay" />}
      <main className="main-content">
        <header className="topbar"><button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={20} /></button><div className="breadcrumbs"><span>{activeNav}</span><span className="breadcrumb-separator">/</span><strong>{activeNav === 'Overview' ? 'All tasks' : activeNav}</strong></div><div className="top-actions"><button className="icon-button" aria-label="Notifications"><Bell size={19} /><i /></button><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>{dark ? <Sun size={16} /> : <Moon size={16} />}<span>{dark ? 'Light' : 'Dark'}</span></button><div className="top-avatar">GU</div></div></header>
        <section className="content-wrap">
          <div className="page-heading"><div><p className="eyebrow">Tuesday, August 8, 2026</p><h1>Good morning, Guest</h1><p className="subheading">Here&apos;s what&apos;s happening across your workspace.</p></div><button className="primary-button" onClick={() => setShowAdd(true)}><Plus size={17} /> Add task</button></div>
          <div className="stat-grid"><div className="stat-card"><div className="stat-icon violet"><ClipboardList size={18} /></div><div><span>Total tasks</span><strong>{tasks.length}</strong></div><small className="stat-trend">+12% <em>this week</em></small></div><div className="stat-card"><div className="stat-icon blue"><Clock3 size={18} /></div><div><span>In progress</span><strong>{tasks.filter((task) => task.status === 'In progress').length}</strong></div><small className="stat-neutral">Active now</small></div><div className="stat-card"><div className="stat-icon green"><Check size={18} /></div><div><span>Completed</span><strong>{tasks.filter((task) => task.status === 'Done').length}</strong></div><small className="stat-trend">+8% <em>this week</em></small></div><div className="stat-card"><div className="stat-icon orange"><FileText size={18} /></div><div><span>Due this week</span><strong>6</strong></div><small className="stat-neutral">2 overdue</small></div></div>
          <div className="task-section"><div className="section-heading"><div><h2>All tasks</h2><span>{visibleTasks.length} tasks in your workspace</span></div><button className="secondary-button"><ListFilter size={16} /> Filter <ChevronDown size={14} /></button></div><div className="task-toolbar"><div className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks..." aria-label="Search tasks" /></div><div className="filter-tabs">{(['All', 'To do', 'In progress', 'Done'] as const).map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}{item === 'All' && <span>{tasks.length}</span>}</button>)}</div></div><div className="task-table"><div className="table-head"><span>Task</span><span>Status</span><span>Priority</span><span>Due date</span><span>Assignee</span><span /></div>{visibleTasks.map((task) => <div className="task-row" key={task.id}><div className="task-name"><button className="task-check" onClick={() => cycleStatus(task.id)} aria-label={`Change status for ${task.title}`}><span /></button><div><strong className={task.status === 'Done' ? 'completed-task' : ''}>{task.title}</strong><small>{task.project}</small></div></div><div><button className="status-button" onClick={() => cycleStatus(task.id)}><StatusPill status={task.status} /></button></div><PriorityPill priority={task.priority} /><span className={task.due === 'Today' ? 'due-today' : 'due-date'}>{task.due}</span><div className="assignee"><span className={`avatar avatar-${task.initials}`}>{task.initials}</span><span>{task.owner}</span></div><button className="icon-button row-more" aria-label={`More actions for ${task.title}`}><MoreHorizontal size={18} /></button></div>)}{visibleTasks.length === 0 && <div className="empty-state">No tasks match your search.</div>}</div></div>
          <div className="bottom-grid"><div className="upcoming-card"><div className="section-heading"><div><h2>Upcoming deadlines</h2><span>Stay ahead of your schedule</span></div><button className="text-button">View calendar <span>→</span></button></div><div className="deadline-list"><div><span className="date-badge">09<span>Aug</span></span><p><strong>Finalize onboarding flow</strong><small>Product launch · Tomorrow</small></p><PriorityPill priority="High" /></div><div><span className="date-badge">12<span>Aug</span></span><p><strong>QA mobile navigation</strong><small>Website redesign · In 4 days</small></p><PriorityPill priority="High" /></div></div></div><div className="progress-card"><div className="section-heading"><div><h2>Project progress</h2><span>Across all projects</span></div><button className="icon-button"><MoreHorizontal size={18} /></button></div><div className="progress-item"><div><strong>Website redesign</strong><span>7 of 12 tasks</span></div><div className="progress-bar"><i style={{ width: '58%' }} /></div><b>58%</b></div><div className="progress-item"><div><strong>Product launch</strong><span>4 of 8 tasks</span></div><div className="progress-bar"><i style={{ width: '50%' }} /></div><b>50%</b></div></div></div>
        </section>
      </main>
      {showAdd && <div className="modal-backdrop" onClick={() => setShowAdd(false)}><div className="add-modal" onClick={(event) => event.stopPropagation()}><div className="modal-header"><div><p className="eyebrow">Quick action</p><h2>Create a task</h2></div><button className="icon-button" onClick={() => setShowAdd(false)} aria-label="Close dialog"><X size={18} /></button></div><label htmlFor="task-title">Task title</label><input id="task-title" autoFocus value={newTitle} onChange={(event) => setNewTitle(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && addTask()} placeholder="What needs to get done?" /><div className="modal-actions"><button className="secondary-button" onClick={() => setShowAdd(false)}>Cancel</button><button className="primary-button" onClick={addTask}>Create task</button></div></div></div>}
    </div>
  )
}

export function Walkthrough() {
  return <section className="walkthrough-page"><div className="walkthrough-hero"><p className="eyebrow">Part 2 · Product understanding</p><h1>Exploring AbleSpace&apos;s <span>Take Data</span> workflow</h1><p>My read of how a clinician moves from a caseload record to a structured, useful data capture moment — plus a few opportunities to make the experience feel calmer and more predictable.</p><a href="/" className="secondary-button">← Back to dashboard</a></div><div className="walkthrough-content"><div className="walkthrough-flow"><div className="flow-step"><div className="flow-number">01</div><div><span className="step-kicker">Caseload</span><h2>Find the right person quickly</h2><p>Start from the Caseload tab, scan familiar identifiers, and open a client record. The table should keep the most important context visible without making clinicians drill into every row.</p><div className="mock-screen caseload-mock"><div className="mock-top"><strong>Caseload</strong><span>Search caseload</span><button>+ Add client</button></div><div className="mock-row mock-row-header"><span>Client</span><span>Last activity</span><span>Status</span></div>{['Maya Patel', 'Thomas Wilson', 'Ava Williams'].map((name, index) => <div className="mock-row" key={name}><span><i className={`mock-avatar mock-${index}`} />{name}</span><span>{index === 0 ? 'Today, 9:42 AM' : `${index + 1} days ago`}</span><span className="mock-status">Active</span></div>)}</div></div></div><div className="flow-connector" /><div className="flow-step"><div className="flow-number">02</div><div><span className="step-kicker">Take Data</span><h2>Choose a collection path</h2><p>Inside the record, Take Data should make the next action obvious: select the relevant goal or program, then move through a focused capture flow with clear progress.</p><div className="mock-screen take-mock"><div className="mock-top"><strong>Take Data</strong><span className="mock-back">← Maya Patel</span></div><div className="mock-choice active-choice"><span className="choice-icon">◒</span><div><strong>Communication goals</strong><small>Track expressive language progress</small></div><span>→</span></div><div className="mock-choice"><span className="choice-icon">◇</span><div><strong>Daily living skills</strong><small>Record independent living activities</small></div><span>→</span></div><div className="mock-progress"><i style={{ width: '33%' }} /><span>Step 1 of 3</span></div></div></div></div><div className="flow-connector" /><div className="flow-step"><div className="flow-number">03</div><div><span className="step-kicker">Capture & confirm</span><h2>Record data without losing context</h2><p>Use a compact prompt, sensible defaults, and a visible confirmation state. The clinician should always know what was saved and what comes next.</p><div className="mock-screen capture-mock"><div className="mock-top"><strong>Communication goals</strong><span>1 / 3</span></div><div className="mock-question"><span>Today&apos;s observation</span><strong>How did Maya communicate her needs?</strong><div className="rating-options"><button>Independently</button><button className="rating-selected">With prompt</button><button>Not observed</button></div></div><button className="mock-save">Save observation <span>→</span></button></div></div></div></div><aside className="improvements-card"><div className="improvement-icon"><Sparkles size={17} /></div><p className="eyebrow">Product opportunities</p><h2>Make the workflow feel effortless</h2><ul><li><strong>Preserve context</strong><span>Keep the client name and current goal pinned throughout the flow.</span></li><li><strong>Show progress early</strong><span>Set expectations with a three-step indicator before the first question.</span></li><li><strong>Design for interruption</strong><span>Autosave each answer and offer a clear resume state for busy clinicians.</span></li><li><strong>Confirm the outcome</strong><span>Use a concise success state with the next best action, not a dead end.</span></li></ul><div className="walkthrough-note"><FileText size={16} /><span>Illustrative walkthrough based on the Caseload → Take Data product path. Screens are intentionally annotated for this submission.</span></div></aside></div></section>
}

export default TaskDashboard
