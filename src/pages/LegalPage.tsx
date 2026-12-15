import { Children, isValidElement, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { TocList } from '@/articles/Toc.tsx'
import { useReading } from '@/articles/useReading.ts'
import { formatDate, readingLabel, WORDS_PER_MINUTE } from '@/articles/meta.ts'
import { loadKit } from '@/kit.ts'
import type { LegalDoc } from '@/legal/types.ts'
import { vars } from '@/lib/utils'
import { Closing } from '@/sections/Closing.tsx'
import { Nav } from '@/sections/Nav.tsx'

// /privacy/ and /terms/: one page, two documents (src/legal/). The head: a switch between the two
// documents, the title and the date it was last changed. Then the body in the article's grid: "On
// this page" in a sticky column from 1024 up (in a closed panel above the text under it), the short
// version in a panel, and the numbered sections set in the article body's type (prose.css). Like the
// article pages, nothing in <main> is a <section> child of main: a document is as long as it is.
//
// The two documents link to each other through the switch; the browser carries its pill from one tab
// to the other with a view transition (src/pages/legal.css).
const DOCS = [
  { slug: 'privacy', label: 'Privacy Policy', href: '/privacy/' },
  { slug: 'terms', label: 'Terms of Service', href: '/terms/' },
] as const

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  useEffect(() => {
    loadKit(doc.slug)
  }, [doc.slug])

  const toc = useMemo(() => doc.sections.map((s) => ({ id: s.id, text: s.title })), [doc])
  const minutes = useMemo(() => readingMinutes(doc), [doc])
  const { prose, bar, active } = useReading(toc)
  const details = useRef<HTMLDetailsElement>(null)
  const at = DOCS.findIndex((d) => d.slug === doc.slug)

  return (
    <>
      <Nav page={doc.slug} />
      <main id="top" className="lg">
        <div className="lg-progress" aria-hidden="true">
          <span ref={bar} />
        </div>
        <article aria-labelledby="lg-title">
          <header className="wrap lg-head">
            <nav className="lg-switch" aria-label="Legal documents" data-rise="" style={vars({ '--i': 0, '--at': at + 1 })}>
              <span className="lg-switch__pill" aria-hidden="true" />
              {DOCS.map((d) => (
                <a key={d.slug} href={d.href} aria-current={d.slug === doc.slug ? 'page' : undefined}>
                  {d.label}
                </a>
              ))}
            </nav>
            <h1 id="lg-title" className="lg-title" data-rise="" style={vars({ '--i': 1 })}>
              {doc.title}
            </h1>
            <p className="lg-meta" data-rise="" style={vars({ '--i': 2 })}>
              Last updated <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>
              <span aria-hidden="true"> · </span>
              <span className="sr-only">, </span>
              {readingLabel(minutes)}
            </p>
          </header>

          <div className="wrap grid lg-body" data-rise="" style={vars({ '--i': 3 })}>
            <aside className="lg-toc">
              <nav className="toc" aria-labelledby="lg-toc-h">
                <p className="toc__h t-label muted" id="lg-toc-h">
                  On this page
                </p>
                <TocList toc={toc} active={active} />
              </nav>
            </aside>
            <div className="lg-main">
              <details className="toc-m" ref={details}>
                <summary className="toc-m__sum">
                  On this page
                  <svg className="toc-m__chev" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3 4.5l3 3 3-3" />
                  </svg>
                </summary>
                <nav className="toc-m__list lg-toc-m" aria-label="On this page">
                  <TocList
                    toc={toc}
                    active={active}
                    onPick={() => {
                      if (details.current) details.current.open = false
                    }}
                  />
                </nav>
              </details>

              <aside className="lg-short" aria-labelledby="lg-short-h">
                <h2 className="lg-short__h" id="lg-short-h">
                  The Short Version
                </h2>
                <ul className="lg-short__list">
                  {doc.summary.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <p className="lg-short__note">The full text below is what applies.</p>
              </aside>

              <div className="prose lg-prose" ref={prose}>
                {doc.intro}
                {doc.sections.map((s, i) => (
                  <section key={s.id} className="lg-sec" aria-labelledby={s.id}>
                    <h2 id={s.id}>
                      <a className="h-anchor" href={`#${s.id}`} aria-hidden="true" tabIndex={-1}>
                        #
                      </a>
                      <span className="lg-num">{i + 1}</span>
                      {s.title}
                    </h2>
                    {s.body}
                  </section>
                ))}
              </div>
            </div>
          </div>
        </article>
      </main>
      <Closing page={doc.slug} action={null} />
    </>
  )
}

// The words a reader reads: the summary, the opening and every section's title and body, walked from
// the JSX itself (the bodies are plain elements and strings), at the articles' reading speed.
function readingMinutes(doc: LegalDoc): number {
  const words = [
    doc.summary.join(' '),
    textOf(doc.intro),
    ...doc.sections.map((s) => `${s.title} ${textOf(s.body)}`),
  ].join(' ')
  return Math.max(1, Math.round(words.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE))
}

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join(' ')
  if (isValidElement<{ children?: ReactNode }>(node)) return Children.toArray(node.props.children).map(textOf).join(' ')
  return ''
}
