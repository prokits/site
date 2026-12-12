import { Button } from '@/components/ui/button'
import { equipment, productHref } from './catalogue'
import { demoHref, homeHref, type PageId } from '@/site.ts'

export function Nav({ page }: { page: PageId }) {
  // aria-current on the word of the page the visitor is on, and on no other
  const current = (id: PageId) => (id === page ? ('page' as const) : undefined)

  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href={page === 'home' ? '#top' : '/'}>
          <img src="/brand/prokits-logo-ink.svg" alt="Prokits" width={104} height={24} />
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
                      <img src={`/media/hw-${id}-360.webp`} srcSet={`/media/hw-${id}-800.webp 2x`} alt="" loading="lazy" width={800} height={600} />
                    </span>
                    <span className="t-card">{title}</span>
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
            <a href={demoHref(page)}>Book a Demo</a>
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
