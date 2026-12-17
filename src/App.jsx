import { useEffect, useRef, useState } from 'react'
import './App.css'

// Portfolio content
const email = 'puvvadanavadeep01@gmail.com'
const sections = ['Home', 'Projects', 'About', 'Skills', 'Contact']
const themes = { Paper: '#ff5a24', Night: '#9d94ff', Mint: '#03ab83' }

const projects = [
  {
    "name": "StudentHub",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "description": "A dashboard for assignments, attendance, study materials, and timetables. Students can plan a study session and use the focus room to work through it.",
    "url": "https://studentsshub.netlify.app//",
    "color": "#c9c6ff"
  },
  {
    "name": "IQ Arena",
    "stack": [
      "JavaScript",
      "Django",
      "HTML",
      "CSS"
    ],
    "description": "A quiz app for practicing with multiple-choice questions. I used JavaScript for the interactive interface and Django for backend development.",
    "url": "https://iqarenaa.netlify.app/",
    "color": "#ffc6a6"
  },
  {
    "name": "Smart College Portal",
    "stack": [
      "React",
      "Node.js",
      "HTML",
      "CSS"
    ],
    "description": "A college information and management portal. I used React to organize the interface into reusable components and Node.js for the server.",
    "url": "",
    "color": "#b2e3d4"
  }
]

const chapters = [
  {
    "label": "Education",
    "title": "KL University",
    "body": "I had completed my diploma in Computer Engineering at Aditya Polytechnic College , Where I discovered how much I enjoy solving problems with code. That interest led me to study Computer Science at KL University.",
    "steps": [
      [
        "Home",
        "M4 11 16 2l12 9v17H4Z M12 28V17h8v11"
      ],
      [
        "Aditya College",
        "M3 6Q10 4 16 9Q22 4 29 6V26Q22 24 16 28Q10 24 3 26Z M16 9V28"
      ],
      [
        "KL University",
        "M2 12 16 5 30 12 16 19Z M8 16V23Q16 29 24 23V16 M29 13V22"
      ]
    ]
  },
  {
    "label": "StudentHub",
    "title": "Why I built StudentHub",
    "body": "Between classes, I kept switching places to find notes, check attendance, and see which assignments were due. I built StudentHub to bring those tasks together. Now, when I start a project, I look for a small frustration I can solve.",
    "steps": [
      [
        "Study materials",
        "M4 6H13L16 10H28V26H4Z M5 14H27"
      ],
      [
        "Attendance",
        "M5 7H27V28H5Z M5 13H27 M10 4V9 M22 4V9 M11 20L15 24L22 17"
      ],
      [
        "Assignments",
        "M11 6H5V29H27V6H21 M11 3H21V9H11Z M10 15H22 M10 21H18"
      ]
    ]
  },
  {
    "label": "Now",
    "title": "What I’m learning now",
    "body": "I’m learning how data travels from a React interface through a Node.js API to a MySQL database. Alongside that work, I practice data structures and algorithms in Java to get better at choosing how to solve a problem.",
    "steps": [
      [
        "React",
        "M3 5H29V27H3Z M3 11H29 M8 8H9 M12 8H13 M13 15L9 19L13 23 M19 15L23 19L19 23"
      ],
      [
        "Node.js API",
        "M4 4H28V14H4Z M4 18H28V28H4Z M9 9H11 M9 23H11 M20 9H23 M20 23H23"
      ],
      [
        "MySQL",
        "M5 7C5 1 27 1 27 7S5 13 5 7V25C5 31 27 31 27 25V7 M5 16C5 22 27 22 27 16"
      ]
    ]
  }
]

const skills = {
  Programming: ['Java', 'C', 'Python', 'JavaScript'],
  Frontend: ['React', 'HTML', 'CSS'],
  Backend: ['Node.js', 'Express', 'Django', 'MySQL'],
  'Computer science': [
    'Data structures and algorithms',
    'Object-oriented programming',
    'Databases',
    'Operating systems',
  ],
  Tools: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA'],
}

function SocialLinks() {
  return (
    <div className="social">
      <a href="https://github.com/Navadeeppuvvada" target="_blank" rel="noopener" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.3-1.71-1.3-1.71-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.19 1.78 1.19 1.04 1.78 2.72 1.27 3.39.97.1-.75.4-1.27.74-1.56-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19a11.12 11.12 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.08.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.21c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>
        </svg>
      </a>
      <a href="https://www.linkedin.com/in/navadeeppuvvada/" target="_blank" rel="noopener" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.4 8.3h3.3V20H4.4ZM6 4a1.9 1.9 0 1 0 0 3.8A1.9 1.9 0 0 0 6 4Zm4 5.3h3.2v1.45c.5-.95 1.65-1.72 3.25-1.72 3.46 0 4.05 2.17 4.05 5V20h-3.3v-5.3c0-1.25-.02-2.9-1.76-2.9-1.77 0-2.12 1.38-2.12 2.8V20H10Z"/>
        </svg>
      </a>
      <a href={'mailto:' + email} aria-label="Email">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="4" width="20" height="16" rx="3"/>
          <path d="m3 6 9 7 9-7"/>
        </svg>
      </a>
    </div>
  )
}

function readTheme() {
  try {
    const saved = localStorage.getItem('np-theme')
    if (Object.hasOwn(themes, saved)) return saved
  } catch {
    // Browsers can disable storage.
  }
  return 'Paper'
}

function Header() {
  const [theme, setTheme] = useState(readTheme)
  const [menu, setMenu] = useState(null)
  const [active, setActive] = useState('Home')
  const header = useRef(null)
  const progress = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('np-theme', theme)
    } catch {
      // Keep the theme for this session.
    }
    return () => { delete document.documentElement.dataset.theme }
  }, [theme])

  useEffect(() => {
    const targets = sections.map(name => document.getElementById(name.toLowerCase()))
    function update() {
      const limit = document.documentElement.scrollHeight - window.innerHeight
      const fraction = Math.max(0, Math.min(1, window.scrollY / Math.max(1, limit)))
      progress.current.style.transform = 'scaleX(' + fraction + ')'
      const index = targets.findLastIndex(el => el.getBoundingClientRect().top <= window.innerHeight * 0.35)
      setActive(window.scrollY >= limit - 2 ? 'Contact' : sections[Math.max(0, index)])
    }
    function close(event) {
      if (event.key === 'Escape' || !header.current.contains(event.target)) setMenu(null)
    }
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [])

  function toggle(name) {
    setMenu(current => current === name ? null : name)
  }

  return (
    <header ref={header}>
      <div className="wrap bar">
        <a className="logo" href="#home" onClick={() => setMenu(null)}>NP<em>.</em></a>
        <nav id="nav" className={menu === 'nav' ? 'show' : ''}>
          {sections.map(name => (
            <a
              key={name}
              href={'#' + name.toLowerCase()}
              className={active === name ? 'active' : ''}
              aria-current={active === name ? 'location' : undefined}
              onClick={() => setMenu(null)}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="themes">
          <button
            id="palette"
            aria-label="Choose color theme"
            aria-controls="choices"
            aria-expanded={menu === 'theme'}
            onClick={() => toggle('theme')}
          >
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>
            </svg>
            ⌄
          </button>
          <div id="choices" hidden={menu !== 'theme'}>
            {Object.entries(themes).map(([name, color]) => (
              <button key={name} aria-pressed={theme === name}
                onClick={() => { setTheme(name); setMenu(null) }}>
                <i style={{ '--color': color }} />{name}
              </button>
            ))}
          </div>
          <a className="pill" href="#contact" onClick={() => setMenu(null)}>
            Let's talk <b>↗</b>
          </a>
          <button id="menu" aria-label="Menu" aria-controls="nav"
            aria-expanded={menu === 'nav'} onClick={() => toggle('nav')}>
            ☰
          </button>
        </div>
      </div>
      <div id="progress" ref={progress} />
    </header>
  )
}

const faces = [
  'matrix(.84 .47 -.84 .47 280 29)',
  'matrix(.84 .47 0 1 98.56 130.52)',
  'matrix(.84 -.47 0 1 280 232.04)',
]
const colors = ['white', 'black', 'accent']
const symbols = ['✳', '</>', '{ }']

function shuffleFace(face) {
  const tiles = [...face]
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = tiles[i]
    tiles[i] = tiles[j]
    tiles[j] = temp
  }
  return tiles.join('')
}

function CubeFace({ face, index }) {
  return (
    <g transform={faces[index]}>
      <rect width="216" height="216" fill="#141414" rx="8" />
      {[...face].map((color, i) => {
        const x = i % 3
        const y = Math.floor(i / 3)
        const style = {
          '--x': (x - 1) * 50 + 'px',
          '--y': (y - 1) * 50 + 'px',
          animationDelay: i * 17 + 'ms',
        }
        return (
          <g key={i} transform={'translate(' + x * 72 + ' ' + y * 72 + ')'}>
            <g className="tile" style={style}>
              <rect x="1.5" y="1.5" width="69" height="69" rx="10"
                fill={'url(#' + colors[color] + ')'} stroke="#101010" strokeWidth="1.4" />
              <rect x="4" y="4" width="64" height="64" rx="8"
                fill="none" stroke="white" strokeOpacity=".32" />
              {i === 4 && (
                <text x="36" y="46" textAnchor="middle" fill={color === '0' ? '#151515' : 'white'}
                  fontFamily="monospace" fontSize={index === 0 ? 42 : 28} fontWeight="bold">
                  {symbols[index]}
                </text>
              )}
            </g>
          </g>
        )
      })}
      {index === 2 && <rect width="216" height="216" rx="8" opacity=".17" />}
    </g>
  )
}

function Cube() {
  const [pattern, setPattern] = useState(['001020102', '010120001', '102010201'])
  const origin = useRef(null)

  function shuffle() {
    setPattern(pattern.map(shuffleFace))
  }

  function start(event) {
    if (!event.isPrimary || event.button !== 0) return
    origin.current = [event.clientX, event.clientY]
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function tilt(event) {
    if (!event.isPrimary || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    event.currentTarget.style.transform =
      'perspective(950px) rotateX(' + (-15 * y) + 'deg) rotateY(' + (19 * x) + 'deg)'
  }

  function release(event) {
    if (!event.isPrimary) return
    if (origin.current && event.type === 'pointerup') {
      const dx = Math.abs(event.clientX - origin.current[0])
      const dy = Math.abs(event.clientY - origin.current[1])
      if ((dx > 35 && dx > dy) || (dx < 8 && dy < 8)) shuffle()
    }
    origin.current = null
    event.currentTarget.style.transform = ''
  }

  return (
    <div className="scene">
      <svg id="cube" viewBox="0 0 560 510" aria-hidden="true"
        onPointerDown={start} onPointerMove={tilt} onPointerUp={release}
        onPointerCancel={release} onPointerLeave={release}>
        <defs>
          <radialGradient id="shade">
            <stop stopOpacity=".32"/>
            <stop offset="1" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="white" x2=".35" y2="1">
            <stop stopColor="#fff"/>
            <stop offset="1" stopColor="#d6d5d0"/>
          </linearGradient>
          <linearGradient id="black" x2=".5" y2="1">
            <stop stopColor="#484847"/>
            <stop offset="1" stopColor="#161616"/>
          </linearGradient>
          <linearGradient id="accent" x2=".35" y2="1">
            <stop stopColor="var(--light)"/>
            <stop offset=".4" stopColor="var(--pop)"/>
            <stop offset="1" stopColor="var(--deep)"/>
          </linearGradient>
          <path id="spark" d="M0 -25Q2 -2 23 0Q2 2 0 25Q-2 2 -23 0Q-2 -2 0 -25"/>
        </defs>
        <ellipse cx="280" cy="461" rx="178" ry="29" fill="url(#shade)"/>
        <g transform="rotate(-26 280 245)">
          <ellipse cx="280" cy="245" rx="287" ry="119" stroke="currentColor" strokeDasharray="5 7" opacity=".36" fill="none"/>
          <circle cx="20" cy="195" r="8" fill="var(--pop)"/>
          <circle cx="550" cy="284" r="6" fill="currentColor"/>
        </g>
        <use href="#spark" x="88" y="107" fill="currentColor"/>
        <use href="#spark" transform="translate(473 384) scale(.8)" fill="var(--pop)"/>
        <circle cx="456" cy="72" r="12" fill="none" stroke="var(--pop)" strokeWidth="5"/>
        <path d="M84 407h23m-11-12v23" stroke="currentColor" strokeWidth="4"/>
        <g id="pieces">
          {pattern.map((face, index) => (
            <CubeFace key={index + '-' + face} face={face} index={index} />
          ))}
        </g>
      </svg>
      <button id="shuffle" onClick={shuffle}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2 5h4c5 0 6 14 12 14h4m-4-4 4 4-4 4M2 19h4c5 0 6-14 12-14h4m-4-4 4 4-4 4"/>
        </svg>
        Shuffle cube
      </button>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="intro">
        <div className="hello">Hey, I'm</div>
        <h1>Navadeep<br />Puvvada<em>.</em></h1>
        <h3>Full Stack Developer <em>&amp;</em> CS Student</h3>
        <p>- currently pursuing Btech 2nd Year at KL University</p>
        <div className="actions">
          <a className="pill" href="#projects">View projects <b>↓</b></a>
          <SocialLinks />
        </div>
      </div>
      <Cube />
    </section>
  )
}

function Tags({ items }) {
  return (
    <div className="tags">
      {items.map(item => <span key={item}>{item}</span>)}
    </div>
  )
}

function ProjectArt({ project }) {
  const quiz = project.name === 'IQ Arena'
  const student = project.name === 'StudentHub'
  const stats = student
    ? [['Attendance', '92%'], ['Tasks', '04'], ['Subjects', '07']]
    : [['Courses', '06'], ['Events', '03'], ['Notices', '12']]

  return (
    <div className="art" aria-hidden="true" style={{ '--tint': project.color }}>
      <div className={quiz ? 'mock quiz' : 'mock'}>
        <strong>{project.name}</strong>
        {quiz ? (
          <>
            <b>Which structure uses FIFO?</b>
            <div>
              {['Stack', 'Queue', 'Graph', 'Tree'].map(answer => (
                <span key={answer}>{answer}</span>
              ))}
            </div>
          </>
        ) : (
          <>
            <b>{student ? 'Welcome, Navadeep!' : 'Campus overview'}</b>
            <div>
              {stats.map(([label, value]) => (
                <span key={label}>{label}<b>{value}</b></span>
              ))}
            </div>
            <div className="chart">
              {[35, 67, 45, 78, 53, 87, 48, 95, 78, 66, 87].map((height, i) => (
                <i key={i} style={{ height: height + '%' }} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)
  const visible = projects.filter(p => filter === 'All' || p.stack.includes(filter))

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal()
  }, [selected])

  return (
    <section id="projects">
      <div className="row">
        <h2>Selected projects<em>.</em></h2>
        <a target="_blank" rel="noopener" href="https://github.com/Navadeeppuvvada?tab=repositories">
          More on GitHub ↗
        </a>
      </div>
      <div className="filters" role="group" aria-label="Filter projects by technology">
        {['All', 'JavaScript', 'Django', 'React'].map(name => (
          <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="cards">
        {visible.map(project => (
          <button className="card" key={project.name} onClick={() => setSelected(project)}>
            <ProjectArt project={project} />
            <h3>{project.name}<span>↗</span></h3>
            <small>{project.stack.join(' · ')}</small>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-labelledby="projectName" onClose={() => setSelected(null)}>
        <button aria-label="Close" onClick={() => dialog.current.close()}>×</button>
        {selected && (
          <>
            <h3 id="projectName">{selected.name}</h3>
            <p>{selected.description}</p>
            <Tags items={selected.stack} />
            {selected.url && (
              <a className="pill" target="_blank" rel="noopener" href={selected.url}>
                Live demo ↗
              </a>
            )}
          </>
        )}
      </dialog>
    </section>
  )
}

function About() {
  const [current, setCurrent] = useState(0)
  const tabs = useRef([])
  const origin = useRef(null)
  const count = chapters.length

  function select(index, focus = false) {
    const next = (index + count) % count
    setCurrent(next)
    if (focus) tabs.current[next].focus({ preventScroll: true })
  }

  function navigate(event, i) {
    const keys = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: count - 1 }
    if (Object.hasOwn(keys, event.key)) {
      event.preventDefault()
      select(keys[event.key], true)
    }
  }

  function startSwipe(event) {
    if (!event.isPrimary || event.pointerType === 'mouse') return
    origin.current = [event.clientX, event.clientY]
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function endSwipe(event) {
    if (!event.isPrimary || !origin.current) return
    const dx = event.clientX - origin.current[0]
    const dy = event.clientY - origin.current[1]
    origin.current = null
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      select(current + (dx < 0 ? 1 : -1))
    }
  }

  return (
    <section id="about" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">About me<em>.</em></h2>
        <div className="chapters" role="tablist" aria-label="My story">
          {chapters.map(({ label }, i) => (
            <button
              key={label}
              ref={el => { tabs.current[i] = el }}
              role="tab"
              id={'chapter' + i}
              aria-controls={'story' + i}
              aria-selected={current === i}
              tabIndex={current === i ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={event => navigate(event, i)}
            >
              <b>{String(i + 1).padStart(2, '0')}</b>{label}
            </button>
          ))}
        </div>
      </div>
      <div className="story">
        <div className="pages" onPointerDown={startSwipe} onPointerUp={endSwipe}
          onPointerCancel={() => { origin.current = null }}>
          {chapters.map(({ label, title, steps, body }, i) => (
            <article key={label} role="tabpanel" tabIndex={0} id={'story' + i}
              aria-labelledby={'chapter' + i} hidden={i !== current}>
              <div className="pathway" aria-hidden="true">
                {steps.map(([name, path]) => (
                  <div key={name}>
                    <svg viewBox="0 0 32 32"><path d={path} /></svg>
                    {name}
                  </div>
                ))}
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <div className="story-foot">
          <span role="status" id="story-index">
            {String(current + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} · {chapters[current].label}
          </span>
          <button id="story-back" aria-label="Previous chapter" onClick={() => select(current - 1)}>←</button>
          <button id="story-next" aria-label="Next chapter" onClick={() => select(current + 1)}>→</button>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="split" id="skills">
      <h2>Skills<em>.</em></h2>
      <div id="groups">
        {Object.entries(skills).map(([name, items], i) => (
          <details key={name} open={i === 0}>
            <summary>{name}</summary>
            <Tags items={items} />
          </details>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('')
  const address = useRef(null)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Email copied')
    } catch {
      if (!address.current) return
      const range = document.createRange()
      range.selectNodeContents(address.current)
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      setStatus('Email selected. Use Copy to save it.')
    }
  }

  return (
    <footer id="contact">
      <h2>Let's talk<em>.</em></h2>
      <div className="contactline">
        <a className="address" href={'mailto:' + email}>
          <span ref={address}>{email}</span> ↗
        </a>
        <button id="copy" onClick={copyEmail}>Copy email</button>
        <span id="copyStatus" role="status">{status}</span>
      </div>
      <div className="row">
        <div id="networks"><SocialLinks /></div>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main className="wrap">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
    </>
  )
}