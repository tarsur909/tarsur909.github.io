import { publications } from '../data/publications.js'
import { useReveal } from '../useReveal.js'
import { StarIcon } from './Icons.jsx'

const statusMeta = {
  oral: { label: 'Oral', Icon: StarIcon },
  spotlight: { label: 'Spotlight', Icon: StarIcon },
}

function StatusFlag({ status }) {
  const meta = statusMeta[status]
  if (!meta) return null
  const { label, Icon } = meta
  return (
    <span className={`pub-flag ${status}`}>
      <Icon />
      {label}
    </span>
  )
}

function Authors({ authors }) {
  return (
    <p className="pub-authors">
      {authors.map((a, i) => (
        <span key={i}>
          <span className={a.me ? 'pub-me' : undefined}>{a.name}</span>
          {a.eq ? '*' : ''}
          {i < authors.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
  )
}

function Venues({ p }) {
  const venues = p.venues ?? (p.venue ? [p.review ? { label: p.venue, review: true } : p.venue] : [])
  if (venues.length === 0 && !p.status) return null
  return (
    <p className="pub-venue">
      {venues.map((v) => {
        const label = typeof v === 'string' ? v : v.label
        return (
          <em key={label} className={v.review ? 'venue-review' : undefined}>
            {label}
          </em>
        )
      })}
      <StatusFlag status={p.status} />
    </p>
  )
}

// A single logo chip. Wordmark logos (which already spell the name) render
// without a text label; everything else shows logo + name (+ optional note).
function LogoChip({ name, logo, href, note, wordmark }) {
  const Tag = href ? 'a' : 'span'
  const linkProps = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <Tag className={`impact-chip${wordmark ? ' wordmark' : ''}${href ? ' is-link' : ''}`} {...linkProps}>
      <span className="impact-logo">
        <img src={logo} alt={wordmark ? name : ''} loading="lazy" />
      </span>
      {!wordmark && <span className="impact-name">{name}</span>}
      {note && <span className="impact-note">{note}</span>}
    </Tag>
  )
}

function ImpactRow({ label, children }) {
  return (
    <div className="impact-row">
      <span className="impact-label">{label}</span>
      <div className="impact-items">{children}</div>
    </div>
  )
}

function ImpactRows({ p }) {
  if (!p.adoptions && !p.featured && !p.downloads) return null
  return (
    <div className="impact">
      {p.downloads && (
        <ImpactRow label="Downloads">
          <span className="impact-stat">
            <span className="impact-logo">
              <img src="/images/logos/huggingface.svg" alt="" loading="lazy" />
            </span>
            <strong>{p.downloads.total}</strong> model downloads
          </span>
          {p.downloads.datasets && (
            <a
              className="impact-stat is-link"
              href={p.downloads.datasets.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="impact-logo">
                <img src="/images/logos/huggingface.svg" alt="" loading="lazy" />
              </span>
              <strong>{p.downloads.datasets.total}</strong> dataset downloads
            </a>
          )}
        </ImpactRow>
      )}
      {p.adoptions && (
        <ImpactRow label="Used by">
          {p.adoptions.map((a) => (
            <LogoChip key={a.name} {...a} />
          ))}
        </ImpactRow>
      )}
      {p.featured && (
        <ImpactRow label="Featured in">
          {p.featured.map((f) => (
            <LogoChip key={f.name} {...f} />
          ))}
        </ImpactRow>
      )}
    </div>
  )
}

function PaperCard({ p }) {
  return (
    <article className="pub-card">
      <div className="pub-body">
        <h3 className="pub-title">{p.title}</h3>
        <Authors authors={p.authors} />
        <Venues p={p} />
        <ImpactRows p={p} />
        {p.links.length > 0 && (
          <div className="pub-links">
            {p.links.map((l) => (
              <a className="pub-link" key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.logo && <img className="pub-link-logo" src={l.logo} alt="" loading="lazy" />}
                {l.label}
                {l.note && <span className="pub-link-note">{l.note}</span>}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Publications() {
  const ref = useReveal()
  return (
    <section className="section" id="publications">
      <div className="reveal" ref={ref}>
        <h2 className="section-title">Selected Publications</h2>
        <p className="pub-note pub-note-top">* denotes equal contribution.</p>
        <div className="pub-list">
          {publications.map((p) => (
            <PaperCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
