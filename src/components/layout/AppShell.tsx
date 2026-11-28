import { NavLink, Outlet } from 'react-router-dom'

const primaryLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/folders', label: 'Library' },
  { to: '/study', label: 'Study' },
  { to: '/transfer', label: 'Transfer' },
  { to: '/settings', label: 'Settings' },
]

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#/" aria-label="Offline Flashcards home">
          <span className="brand-mark" aria-hidden="true">OF</span>
          <span>Offline Flashcards</span>
        </a>
        <span className="offline-badge">Offline-first</span>
      </header>
      <main id="main-content" className="content"><Outlet /></main>
      <nav className="bottom-nav" aria-label="Primary navigation">
        {primaryLinks.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => isActive ? 'active' : undefined}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
