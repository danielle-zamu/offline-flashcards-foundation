import { Link } from 'react-router-dom'

export function PlaceholderScreen({ title }: { title: string }) {
  return (
    <section className="screen" aria-labelledby="page-title">
      <p className="eyebrow">Foundation route</p>
      <h1 id="page-title">{title}</h1>
      <p className="lede">This route is intentionally present without business logic. It proves navigation without implementing later roadmap phases early.</p>
      <Link className="button" to="/">Return home</Link>
    </section>
  )
}
