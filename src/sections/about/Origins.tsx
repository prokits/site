type Company = { tag: string; name: string; line: string }

// Who the team is (the deck's slide 06). Type only: no photograph here would be of these companies'
// own robots or people.
const COMPANIES: Company[] = [
  { tag: 'Y Combinator W18 · Founded 2017', name: 'Orangewood Labs', line: 'AI-powered robotic arms. San Francisco and Noida.' },
  { tag: 'Y Combinator S26 · Founded 2026', name: 'Aktoria Robotics', line: 'Trained operators who run robots remotely. India, Mexico and the USA.' },
]

export function Origins() {
  return (
    <section className="ab-origins" data-nav-tone="dark" aria-labelledby="origins-h">
      <div className="wrap grid">
        <div className="ab-origins__words">
          <h2 id="origins-h">Where We Come From</h2>
          <p>
            Prokits is a small team. We come from Orangewood Labs, and some of us also work at Aktoria Robotics. The
            people who plan your lab and train your faculty build and run robots for a living.
          </p>
        </div>
        <ul className="ab-origins__cards">
          {COMPANIES.map((c) => (
            <li key={c.name} className="ab-co">
              <p className="ab-co__tag">{c.tag}</p>
              <h3 className="ab-co__name">{c.name}</h3>
              <p className="ab-co__line">{c.line}</p>
            </li>
          ))}
        </ul>
        <div className="ab-origins__close">
          <p>Prokits is how we bring our work with industrial robots into classrooms in India.</p>
        </div>
      </div>
    </section>
  )
}
