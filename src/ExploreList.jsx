import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesColumn,
  ChevronRight,
  CodeXml,
  GraduationCap,
  Link2,
  Mail,
  Palette,
  PenTool,
  Trophy,
  X,
} from 'lucide-react'
import { useId, useLayoutEffect, useRef, useState } from 'react'

const medals = {
  'RMIT Badge': [GraduationCap, '#ff918d'],
  'Mumbai Badge': [CodeXml, '#83baff'],
  'UX Design Badge': [PenTool, '#c4a4ff'],
  'Data Analyst Badge': [ChartNoAxesColumn, '#6ee1f4'],
  'Design Form Badge': [Palette, '#79e3bc'],
  'Hackathon Trophy': [Trophy, '#ffda82'],
}

function Medal({ name }) {
  const [Icon, tone] = medals[name] ?? [Trophy, '#ffda82']
  return (
    <span className="medal" style={{ '--tone': tone }} aria-hidden="true">
      <Icon />
    </span>
  )
}

function Stat({ score }) {
  return (
    <span className="stat">
      <span className="stat-track" aria-hidden="true">
        <span style={{ width: `${score}%` }} />
      </span>
      <b>
        <span className="sr-only">Self-rating </span>
        {score}
        <span> / 100</span>
      </b>
    </span>
  )
}

const number = (i) => `#${String(i + 1).padStart(3, '0')}`

function ProjectPreview({ item, index }) {
  return (
    <>
      <span className="project-top">
        <b>{number(index)}</b>
        <ArrowUpRight size={19} aria-hidden="true" />
      </span>
      <img src={`/${item.id}.png`} width="100" height="100" loading="lazy" alt="" className="portrait" />
      <span className="project-name">{item.name}</span>
      <span className="panel-summary">{item.summary}</span>
      <span className="status">
        {item.award ? <Trophy size={15} aria-hidden="true" /> : <i />}
        {item.award || item.meta}
      </span>
    </>
  )
}

export default function ExploreList({ items, open }) {
  return (
    <div className="rows">
      {items.map((item, i) => (
        <button
          type="button"
          className="panel"
          key={item.title}
          aria-haspopup="dialog"
          style={item.tone ? { '--tone': item.tone } : undefined}
          onClick={() => open(i)}
        >
          {item.id ? (
            <ProjectPreview item={item} index={i} />
          ) : (
            <>
              {item.badge && <Medal name={item.badge} />}
              <span className="panel-copy">
                {item.company && <span className="panel-label">{item.company}</span>}
                <span className="panel-title">{item.title}</span>
                {item.score && <Stat score={item.score} />}
                {item.summary && <span className="panel-summary">{item.summary}</span>}
                {item.meta && <small>{item.meta}</small>}
              </span>
              <ChevronRight className="panel-arrow" size={20} aria-hidden="true" />
            </>
          )}
        </button>
      ))}
    </div>
  )
}

function ProjectActions({ item, email }) {
  const [result, setResult] = useState('')
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.href)
      setResult('Link copied')
    } catch {
      setResult('Copy the link from your address bar')
    }
  }
  return (
    <div className="project-actions">
      {item.liveUrl && (
        <a href={item.liveUrl} target="_blank" rel="noreferrer">
          {item.liveLabel || 'Live demo'} <ArrowUpRight size={16} />
        </a>
      )}
      {item.githubUrl && (
        <a href={item.githubUrl} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={16} />
        </a>
      )}
      <a href={`mailto:${email}?subject=${encodeURIComponent(`Project enquiry about ${item.name}`)}`}>
        <Mail size={16} />
        Ask about {item.name}
      </a>
      <button type="button" onClick={copyLink}>
        <Link2 size={16} />
        Copy link
      </button>
      <span role="status">{result}</span>
    </div>
  )
}

export function EntryDialog({ items, category, Icon, index, select, close, email }) {
  const dialog = useRef(null)
  const content = useRef(null)
  const titleId = useId()
  const item = items[index]
  const count = items.length
  const move = (step) => select((index + step + count) % count)

  useLayoutEffect(() => {
    dialog.current.showModal()
  }, [])

  // biome-ignore lint/correctness/useExhaustiveDependencies: Reset scroll when navigating without moving focus.
  useLayoutEffect(() => {
    content.current.scrollTop = 0
  }, [index])

  function navigate(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowRight' ? 1 : -1)
    }
  }

  return (
    <dialog
      ref={dialog}
      className="entry-dialog"
      aria-labelledby={titleId}
      onKeyDown={navigate}
      onClose={close}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close()
      }}
    >
      <div className="entry-bar">
        <span className="entry-category">
          <Icon size={17} aria-hidden="true" />
          {item.badge || category}
          {item.id && ` ${number(index)}`}
        </span>
        <button
          type="button"
          className="entry-close"
          aria-label="Close details"
          onClick={() => dialog.current.close()}
        >
          <X size={21} />
        </button>
      </div>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users need to scroll long details. */}
      <section className="entry-scroll" ref={content} tabIndex={0} aria-labelledby={titleId}>
        <div className="entry-heading">
          <div>
            {item.company && <strong>{item.company}</strong>}
            <h2 id={titleId}>{item.title}</h2>
            {item.type && <div className="entry-type">{item.type}</div>}
            {item.score && <Stat score={item.score} />}
            {item.meta && <div className="entry-meta">{item.meta}</div>}
          </div>
          {item.id && (
            <div className="entry-art">
              <img alt="" src={`/${item.id}.png`} />
            </div>
          )}
          {item.badge && <Medal name={item.badge} />}
        </div>
        {item.id && <ProjectActions key={item.id} item={item} email={email} />}
        <dl className="entry-details">
          {item.details.map(([heading, text]) => (
            <div key={heading}>
              <dt>{heading}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="entry-nav">
        <button type="button" onClick={() => move(-1)}>
          <ArrowLeft size={17} />
          Previous
        </button>
        <span aria-live="polite" aria-atomic="true">
          <span className="sr-only">{item.title}, </span>
          <b>{String(index + 1).padStart(2, '0')}</b> / {String(count).padStart(2, '0')}
        </span>
        <button type="button" onClick={() => move(1)}>
          Next
          <ArrowRight size={17} />
        </button>
      </div>
    </dialog>
  )
}
