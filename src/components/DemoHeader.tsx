import { useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, Menu, X } from 'lucide-react'
import { Link } from 'react-router'

export type NavItem = {
  label: string
  href: string
}

type DemoHeaderProps = {
  brand: ReactNode
  navItems: NavItem[]
  actionLabel: string
  actionHref: string
  className?: string
}

export default function DemoHeader({
  brand,
  navItems,
  actionLabel,
  actionHref,
  className = '',
}: DemoHeaderProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <div className="demo-ribbon">
        <div className="demo-ribbon-inner">
          <Link className="demo-back" to="/" aria-label="Voltar à vitrine de projetos">
            <ArrowLeft size={15} aria-hidden="true" />
            Voltar ao portfólio
          </Link>
          <span className="demo-badge">Projeto conceitual</span>
        </div>
      </div>
      <header className={`site-header ${className}`}>
        <a className="site-brand" href="#top" onClick={() => setOpen(false)}>
          {brand}
        </a>
        <nav className="site-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <a className="nav-action primary-button" href={actionHref}>{actionLabel}</a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        {open && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegação móvel">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
            ))}
            <a href={actionHref} onClick={() => setOpen(false)}>{actionLabel}</a>
          </nav>
        )}
      </header>
    </>
  )
}
