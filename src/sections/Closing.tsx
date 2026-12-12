import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'
import { ArrowUp } from 'lucide-react'
import { demoHref, homeHref, type PageId } from '@/site.ts'

type ClosingProps = { page: PageId; h2?: string; line?: string }

export function Closing({
  page,
  h2 = 'Planning a teaching lab?',
  line = 'Talk to us about the equipment and training your department needs.',
}: ClosingProps) {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        {page !== 'home' && (
          <div className="footer-demo">
            <div><h2>{h2}</h2><p>{line}</p></div>
            <Button asChild><a href={demoHref(page)}>Book a Demo<Arrow /></a></Button>
          </div>
        )}
        <div className="footer-map">
          <a href={page === 'home' ? '#top' : '/'} className="footer-logo">
            <img src="/brand/prokits-logo-paper.svg" alt="Prokits" width={208} height={48} loading="lazy" />
          </a>
          <nav aria-label="Products">
            <a href="/hardware/">Hardware</a>
            <a href="/academy/">Academy</a>
            <a href="/platform/">Platform</a>
          </nav>
          <nav aria-label="Resources">
            <a href={homeHref(page, '#subjects')}>Subjects</a>
            <a href="/articles/">Articles</a>
            <a href={demoHref(page)}>Book a Demo</a>
          </nav>
          <a className="to-top" href="#top" aria-label="Back to top"><ArrowUp aria-hidden="true" size={20} /></a>
        </div>
        <div className="footer-fine">
          <span>© 2026 Prokits</span>
          <span>Film and photography via Pexels</span>
        </div>
      </div>
    </footer>
  )
}
