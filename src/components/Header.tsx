import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

const sections = [
  ['overview', 'Overview'],
  ['financials', 'Financials'],
  ['journey', 'Journey'],
  ['quality', 'Data quality'],
  ['sources', 'Source records'],
] as const

function currentSection() {
  const fragment = window.location.hash.slice(1)
  return /^record-\d+$/.test(fragment) ? 'sources' : fragment || 'overview'
}

export function Header() {
  const [active, setActive] = useState(currentSection)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    function syncHash() {
      setActive(currentSection())
      setOpen(false)
    }

    function closeOutside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    const desktop = window.matchMedia('(min-width: 56rem)')
    window.addEventListener('hashchange', syncHash)
    desktop.addEventListener('change', syncHash)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      window.removeEventListener('hashchange', syncHash)
      desktop.removeEventListener('change', syncHash)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [])

  return (
    <header ref={header} className="site-header" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="wrap header-row">
        <a href="#overview" className="brand" onClick={() => setOpen(false)}>
          <img src="/mark.svg" alt="" width="34" height="34" />
          <span>FileSure<span className="accent">.</span></span>
        </a>
        <button ref={toggle} className="menu-toggle" aria-controls="sections"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav id="sections" aria-label="Company sections" className={open ? 'is-open' : ''}>
          {sections.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)} className={id === 'sources' ? 'source-link' : ''}>
              {label}
              {id === 'sources' && <Icon name="documents" />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
