import { Link } from 'react-router-dom'

export function HomeScreen() {
  return (
    <section className="screen" aria-labelledby="page-title">
      <p className="eyebrow">Project foundation</p>
      <h1 id="page-title">Your study space is ready.</h1>
      <p className="lede">This installable shell establishes routing, offline caching, testing, and GitHub Pages deployment. Study data is not implemented in this package.</p>
      <div className="action-grid" aria-label="Foundation navigation">
        <Link className="card primary" to="/folders"><strong>Open library</strong><span>Folder and deck placeholders</span></Link>
        <Link className="card" to="/study"><strong>Start study</strong><span>Scheduled-review placeholder</span></Link>
        <Link className="card" to="/practice"><strong>Custom practice</strong><span>Independent-practice placeholder</span></Link>
        <Link className="card" to="/transfer"><strong>Protect your data</strong><span>Backup and restore placeholder</span></Link>
      </div>
      <aside className="notice" role="status">
        <strong>Foundation scope only.</strong> IndexedDB production stores, scheduler logic, and feature workflows begin in later roadmap phases.
      </aside>
    </section>
  )
}
