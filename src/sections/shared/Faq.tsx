export type FaqItem = { q: string; a: string }

type FaqProps = {
  id: string
  h2: string
  line: string
  linkLabel: string
  linkHref: string
  items: FaqItem[]
}

export function Faq({ id, h2, line, linkLabel, linkHref, items }: FaqProps) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-5">
            <h2 id={`${id}-h`}>{h2}</h2>
            <p>{line}</p>
            <a className="link" href={linkHref}>
              {linkLabel}
            </a>
          </div>
          <div className="answers span-6 start-7">
            {items.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
