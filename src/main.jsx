import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  Copy,
  Database,
  Droplet,
  Flame,
  Layers,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/dm-sans'
import './style.css'
import ExploreList, { EntryDialog } from './ExploreList'
import { profile as p } from './profile'
import { useDetails } from './useDetails.js'

const partners = [
  [501, 'Oshawott', Droplet, '#70e2f3'],
  [4, 'Charmander', Flame, '#ff8746'],
  [7, 'Squirtle', Droplet, '#62ceff'],
  [1, 'Bulbasaur', Leaf, '#53e5ac'],
]
const sections = ['Home', 'Projects', 'Experience', 'About', 'Skills', 'Badges', 'Contact']
const collections = {
  experience: { items: p.experience, category: 'Experience', Icon: BriefcaseBusiness },
  projects: { items: p.projects, category: 'Pokédex', Icon: BookOpen },
  skills: { items: p.skills, category: 'Skills', Icon: Layers },
  badges: { items: p.badges, category: 'Gym badges', Icon: Award },
}
let audio
function chime(index) {
  if (!window.AudioContext) return
  audio ??= new AudioContext()
  audio.resume().catch(() => {})
  ;[0, 4, 7, 12].forEach((note, i) => {
    const o = audio.createOscillator(),
      gain = audio.createGain()
    const t = audio.currentTime + i * 0.065
    o.type = 'triangle'
    o.frequency.value = 330 * 2 ** ((note + index * 2) / 12)
    gain.gain.setValueAtTime(0.07, t)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25)
    o.connect(gain).connect(audio.destination)
    o.start(t)
    o.stop(t + 0.26)
  })
}

function Header({ sound, toggle, active }) {
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const menu = useRef(null)
  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        menu.current.focus()
      }
    }
    function closeOnLink(event) {
      if (event.target.closest('a')) setOpen(false)
    }
    const node = header.current
    node.addEventListener('click', closeOnLink)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', handleEscape)
    return () => {
      node.removeEventListener('click', closeOnLink)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])
  return (
    <header ref={header}>
      <div className="wrap header-inner">
        <a className="brand" href="#Home">
          <img width="45" height="45" src="/oshawott.png" alt="" />
          {p.name}
        </a>
        <div className="header-tools">
          <button
            type="button"
            className="audio-toggle"
            disabled={!window.AudioContext}
            aria-label="Pokémon selector sound effects"
            aria-pressed={sound}
            onClick={toggle}
          >
            {sound ? <Volume2 size={19} /> : <VolumeX size={19} />}
          </button>
          <a href="#Contact" className="contactLink">
            Contact <ArrowUpRight size={17} />
          </a>
          <button
            type="button"
            className="menu-toggle"
            ref={menu}
            aria-controls="navigation"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" aria-label="Portfolio" className={open ? 'open' : ''}>
          {sections.map((s) => (
            <a key={s} aria-current={active === s ? 'location' : undefined} href={`#${s}`}>
              {s === 'Badges' ? 'Education' : s}
            </a>
          ))}
        </nav>
      </div>
      <div className="reading-progress" aria-hidden="true" />
    </header>
  )
}

function Partner({ sound }) {
  const [index, select] = useState(0)
  const [id, name, Icon, color] = partners[index]
  function change(step) {
    const next = (index + step + partners.length) % partners.length
    select(next)
    if (sound) chime(next)
  }
  return (
    <div className="partner" style={{ '--tone': color }}>
      <div className="art">
        <img src={id === 501 ? '/oshawott.png' : `/${id}.png`} alt={name} />
      </div>
      <div className="switch flex items-center justify-center gap-5">
        <button type="button" aria-label="Previous Pokémon" onClick={() => change(-1)}>
          <ChevronLeft size={19} />
        </button>
        <span aria-live="polite" className="flex items-center justify-center gap-2.5 min-w-43">
          <small>#{String(id).padStart(3, '0')}</small>
          {name}
          <Icon size={17} fill={color} color={color} />
        </span>
        <button type="button" aria-label="Next Pokémon" onClick={() => change(1)}>
          <ChevronRight size={19} />
        </button>
      </div>
    </div>
  )
}

function TrainerInfo() {
  return (
    <div className="meta">
      <span>
        <MapPin size={15} />
        {p.location}
      </span>
      {p.workRights && (
        <span>
          <BadgeCheck size={15} />
          {p.workRights}
        </span>
      )}
    </div>
  )
}

function Journey({ active }) {
  const position = sections.indexOf(active)
  const previous = sections[position - 1]
  const next = sections[position + 1]
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node.getContext('webgl2', { alpha: true, antialias: true })) {
      node.hidden = true
      node.parentElement.querySelector('img').hidden = false
      return
    }
    let stopped = false,
      dispose
    import('./journey')
      .then(({ startJourney }) => {
        if (!stopped) dispose = startJourney(node)
      })
      .catch(() => {
        node.hidden = true
        node.parentElement.querySelector('img').hidden = false
      })
    return () => {
      stopped = true
      dispose?.()
    }
  }, [])
  return (
    <aside className={active === 'Home' ? 'journey' : 'journey compact'}>
      <canvas ref={ref} role="img" aria-label="Trainer and Oshawott travelling through Unova" />
      <div className="route">
        {previous ? (
          <a href={`#${previous}`} aria-label={`Previous section, ${previous}`} title={previous}>
            <ChevronLeft size={18} />
          </a>
        ) : (
          <span />
        )}
        <div className="location">
          <MapPin size={15} />
          <span>Unova</span>
          <b />
        </div>
        <a
          href={`#${next || 'Home'}`}
          aria-label={next ? `Next section, ${next}` : 'Back to top'}
          title={next || 'Back to top'}
        >
          {next ? <ChevronRight size={18} /> : <ArrowUp size={18} />}
        </a>
      </div>
      <img hidden src="/oshawott.png" alt="Oshawott" />
    </aside>
  )
}

function Repositories() {
  return (
    <div className="repositories" id="Code">
      <div className="repo-heading">
        <h3>Code samples</h3>
        <a href={p.github} target="_blank" rel="noreferrer">
          All on GitHub <ArrowUpRight size={16} />
        </a>
      </div>
      {p.repositories.map((repo, i) => (
        <a key={repo.url} href={repo.url} target="_blank" rel="noreferrer" className="repo">
          {i === 0 ? <Database size={21} /> : <CodeXml size={21} />}
          <span>
            <strong>{repo.name}</strong>
            <span>{repo.description}</span>
          </span>
          <ArrowUpRight size={19} />
        </a>
      ))}
    </div>
  )
}

function CopyEmail() {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 3000)
    return () => clearTimeout(timer)
  }, [message])
  async function copy() {
    try {
      await navigator.clipboard.writeText(p.email)
      setMessage('Email copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('email'))
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setMessage('Email selected. Use Copy to save it.')
    }
  }
  return (
    <div className="email-row">
      <a className="plain-email" href={`mailto:${p.email}`}>
        <Mail size={18} />
        <span id="email">{p.email}</span>
      </a>
      <button type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        {message === 'Email copied' ? <Check size={19} /> : <Copy size={19} />}
      </button>
      <span role="status">{message}</span>
    </div>
  )
}

function Highlights({ open }) {
  return (
    <div className="highlights">
      {['experience', 'projects'].map((group) =>
        collections[group].items.map(
          (item, i) =>
            item.highlight && (
              <button
                type="button"
                key={item.title}
                aria-haspopup="dialog"
                onClick={() => open(group, i)}
              >
                <strong>{item.highlight[0]}</strong>
                <span>{item.highlight[1]}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            ),
        ),
      )}
    </div>
  )
}

function App() {
  const [firstName, ...surname] = p.name.split(' ')
  const [active, setActive] = useState('Home')
  const { entry, open, select, close } = useDetails()
  useEffect(() => {
    const nodes = sections.map((id) => document.getElementById(id))
    const progress = document.querySelector('.reading-progress')
    function track() {
      const threshold = innerHeight * (innerWidth < 768 ? 0.32 : 0.4)
      const current = nodes.findLast((node) => node.getBoundingClientRect().top <= threshold)
      setActive(current?.id || 'Home')
      const distance = document.documentElement.scrollHeight - innerHeight
      progress.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / Math.max(1, distance)))})`
    }
    const observer = new ResizeObserver(track)
    observer.observe(document.body)
    track()
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
      observer.disconnect()
    }
  }, [])
  const [sound, setSound] = useState(false)
  return (
    <>
      <Header
        active={active}
        sound={sound}
        toggle={() => {
          if (!sound) chime(0)
          setSound(!sound)
        }}
      />
      <Journey active={active} />
      <main className="wrap">
        <section id="Home" data-stop>
          <div className="intro">
            <div className="label">{p.role}</div>
            <h1>
              {firstName}
              <br /> <em>{surname.join(' ')}</em>
            </h1>
            <div className="specialty">{p.roleTag}</div>
            <p>{p.intro}</p>
            <TrainerInfo />
            <div className="actions">
              <a className="btn" href="#Projects">
                <BookOpen size={18} />
                View projects
              </a>
              <a className="challenge" href="#Contact">
                Discuss a project <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <a className="scroll" href="#Projects">
            <ChevronDown size={18} />
            Explore my work
          </a>
        </section>
        <section id="Projects" data-stop>
          <div className="label">01 / Project Pokédex</div>
          <div className="section-heading">
            <h2>Projects</h2>
            <a href="#Code">
              Code samples <ArrowUpRight size={16} />
            </a>
          </div>
          <ExploreList items={p.projects} open={(index) => open('projects', index)} />
          <Repositories />
        </section>
        <section id="Experience" data-stop>
          <div className="label">02 / Career timeline</div>
          <div className="section-heading">
            <h2>Experience</h2>
            <a href={p.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
          <ExploreList items={p.experience} open={(index) => open('experience', index)} />
        </section>
        <section id="About">
          <div className="label">03 / Trainer bio</div>
          <h2>About me</h2>
          <p>{p.about}</p>
          <p>{p.tools}</p>
          <Highlights open={open} />
          <Partner sound={sound} />
        </section>
        <section id="Skills" data-stop>
          <div className="label">04 / Base stats</div>
          <h2>Skills</h2>
          <ExploreList items={p.skills} open={(index) => open('skills', index)} />
        </section>
        <section id="Badges">
          <div className="label">05 / Badges &amp; awards</div>
          <h2>Education</h2>
          <ExploreList items={p.badges} open={(index) => open('badges', index)} />
        </section>
        <section id="Contact" data-stop>
          <div className="label">06 / Contact</div>
          <h2>
            Let’s work <em>together.</em>
          </h2>
          <p>
            Tell me about the app, dashboard or workflow you have in mind. If you’re hiring, I’d love to
            hear about the role and your team.
          </p>
          <div className="actions enquiries">
            <a className="btn" href={`mailto:${p.email}?subject=Project%20enquiry`}>
              <Mail size={18} />
              Discuss a project
            </a>
            <a
              className="challenge"
              href={`mailto:${p.email}?subject=Hiring%20enquiry%20for%20Sumit%20Sharma`}
            >
              <Briefcase size={17} />
              Hiring enquiry
            </a>
          </div>
          <CopyEmail />
          <div className="contactLinks">
            {p.phone && (
              <a href={`tel:${p.phone.replace(/\s+/g, '')}`} className="flex items-center gap-1.5">
                <Phone size={16} className="aqua" />
                {p.phone}
              </a>
            )}
            <a href={p.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1">
              LinkedIn <ArrowUpRight size={16} />
            </a>
            <a href={p.github} target="_blank" rel="noreferrer" className="flex items-center gap-1">
              GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </main>
      {entry && (
        <EntryDialog
          {...collections[entry.group]}
          index={entry.index}
          select={select}
          close={close}
          email={p.email}
        />
      )}
      <footer className="wrap flex justify-between items-center py-8">
        {p.name}
        <a href="#Home" className="flex gap-2">
          Back to top <ArrowUp size={20} />
        </a>
      </footer>
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
