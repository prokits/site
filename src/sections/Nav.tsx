import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { titleCase } from '@/lib/utils'
import { equipment, productHref, productThumbnails } from './catalogue'
import { demoHref, homeHref, type PageId } from '@/site.ts'

const DARK_FIRST: PageId[] = ['home', 'hardware', 'academy', 'about']

export function Nav({ page }: { page: PageId }) {
  const header = useRef<HTMLElement>(null)
  // The bar is white on dark while a dark section (data-nav-tone="dark") is under it. The pages that
  // open on one are rendered that way, so the bar never flashes paper before the script runs.
  const [dark, setDark] = useState(DARK_FIRST.includes(page))
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('[data-nav-tone="dark"]')]
    const update = () => {
      const y = (header.current?.offsetHeight ?? 0) / 2
      setScrolled(window.scrollY > 12)
      setDark(sections.some(section => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= y && bottom > y
      }))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // The mobile sheet covers the entire page. Keep Tab inside it until the menu closes.
  function handleMenuKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Tab' || !event.currentTarget.classList.contains('is-open')) return
    const first = event.currentTarget.querySelector<HTMLElement>('.nav__link')
    const toggle = event.currentTarget.querySelector<HTMLElement>('.nav__toggle')
    if (event.target === (event.shiftKey ? first : toggle)) {
      event.preventDefault()
      const next = event.shiftKey ? toggle : first
      next?.focus()
    }
  }

  const current = (id: PageId) => (id === page ? ('page' as const) : undefined)

  return (
    <header className="nav nav--centre" ref={header} onKeyDown={handleMenuKey}
      data-tone={dark ? 'dark' : undefined} data-scrolled={scrolled ? '' : undefined}>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href={page === 'home' ? '#top' : '/'}>
          <img src="/brand/prokits-logo-ink.svg" alt="Prokits" width={104} height={24} />
          <img src="/brand/prokits-logo-paper.svg" alt="" width={104} height={24} />
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="/hardware/" aria-current={current('hardware')}>
              {'Hardware '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                {equipment.map(({ id, title }) => (
                  <a key={id} className="menu-card span-3" href={productHref(id)}>
                    <span className="menu-photo">
                      <img src={`/media/hw-${id}-360.webp`} srcSet={productThumbnails(id)}
                        sizes="(max-width: 1023px) 48px, (min-width: 1530px) 325px, 21vw"
                        alt="" loading="lazy" width={800} height={600} />
                    </span>
                    <span className="t-card">{titleCase(title)}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="/academy/" aria-current={current('academy')}>
              Academy
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="/platform/" aria-current={current('platform')}>
              Platform
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="/shop/" aria-current={current('shop')}>
              Shop
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={homeHref(page, '#subjects')}>
              Subjects
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="/articles/" aria-current={current('articles')}>
              Articles
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <Button asChild variant="primary">
            <a href={demoHref(page)}>Book a Demo <ArrowUpRight aria-hidden="true" size={17} /></a>
          </Button>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  )
}
