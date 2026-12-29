import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'
import { ArrowUp } from 'lucide-react'
import { demoHref, homeHref, type PageId } from '@/site.ts'

// The page's closing band (every page but home, whose last section is the demo form itself) and the
// footer under it. The band's action is "Book a Demo" unless a page names its own (Careers writes to
// the careers address); `action={null}` leaves the band out (the legal documents end on their contact).
type ClosingProps = {
  page: PageId
  h2?: string
  line?: string
  action?: { label: string; href: string } | null
}

export function Closing({
  page,
  h2 = 'Planning a Teaching Lab?',
  line = 'Talk to us about the equipment and training your department needs.',
  action,
}: ClosingProps) {
  const cta = action === undefined ? { label: 'Book a Demo', href: demoHref(page) } : action
  const here = (id: PageId) => (id === page ? ('page' as const) : undefined)

  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        {page !== 'home' && cta && (
          <div className="footer-demo">
            <div><h2>{h2}</h2><p>{line}</p></div>
            <Button asChild><a href={cta.href}>{cta.label}<Arrow /></a></Button>
          </div>
        )}
        <div className="footer-map">
          <a href={page === 'home' ? '#top' : '/'} className="footer-logo">
            <img src="/brand/prokits-logo-paper.svg" alt="Prokits" width={208} height={48} loading="lazy" />
          </a>
          <nav aria-labelledby="fm-products">
            <p className="footer-map__h" id="fm-products">Products</p>
            <a href="/hardware/" aria-current={here('hardware')}>Hardware</a>
            <a href="/academy/" aria-current={here('academy')}>Academy</a>
            <a href="/platform/" aria-current={here('platform')}>Platform</a>
            <a href="/shop/" aria-current={here('shop')}>Shop</a>
          </nav>
          <nav aria-labelledby="fm-resources">
            <p className="footer-map__h" id="fm-resources">Resources</p>
            <a href={homeHref(page, '#subjects')}>Subjects</a>
            <a href="/articles/" aria-current={here('articles')}>Articles</a>
            <a href={demoHref(page)}>Book a Demo</a>
          </nav>
          <nav aria-labelledby="fm-company">
            <p className="footer-map__h" id="fm-company">Company</p>
            <a href="/about/" aria-current={here('about')}>About</a>
            <a href="/careers/" aria-current={here('careers')}>Careers</a>
          </nav>
          <a className="to-top" href="#top" aria-label="Back to top"><ArrowUp aria-hidden="true" size={20} /></a>
        </div>
        <div className="footer-fine">
          <span>© 2026 Prokits</span>
          <nav className="footer-fine__links" aria-label="Legal">
            <a href="/privacy/" aria-current={here('privacy')}>Privacy Policy</a>
            <a href="/terms/" aria-current={here('terms')}>Terms of Service</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
