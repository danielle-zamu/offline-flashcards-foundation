import { Link } from 'react-router-dom'

export function HomeScreen() {
  return (
    <section className="screen" aria-labelledby="page-title">
      <p className="eyebrow">Architecture validation prototype</p>
      <h1 id="page-title">Test local persistence safely.</h1>
      <p className="lede">The Phase 1 application shell remains intact. Roadmap Phase 2 adds one isolated IndexedDB experiment without creating the production flashcard database.</p>
      <div className="action-grid" aria-label="Foundation navigation">
        <Link className="card primary" to="/architecture-validation"><strong>Run architecture validation</strong><span>Write, read, restart, and delete one prototype record</span></Link>
        <Link className="card" to="/folders"><strong>Open library</strong><span>Folder and deck placeholders</span></Link>
        <Link className="card" to="/study"><strong>Start study</strong><span>Scheduled-review placeholder</span></Link>
        <Link className="card" to="/transfer"><strong>Protect your data</strong><span>Backup and restore placeholder</span></Link>
      </div>
      <aside className="notice" role="status"><strong>Prototype boundary:</strong> the test uses <code>flashcard-architecture-prototype</code>, never the future production database <code>flashcard-db</code>.</aside>
    </section>
  )
}
