import { Arrow } from '@/components/Arrow'
import { ROLES } from './roles.ts'

// The open roles (roles.ts), one row a role: the title, its team, where and how, and the email to
// apply. Not drawn at all while there are none.
export function Roles() {
  if (!ROLES.length) return null
  return (
    <section className="cr-roles" id="roles" aria-labelledby="roles-h">
      <div className="wrap">
        <div className="co-head">
          <h2 id="roles-h">Open Roles</h2>
        </div>
        <ul className="cr-roles__list">
          {ROLES.map((r) => (
            <li key={r.title} className="cr-role">
              <h3 className="cr-role__title">{r.title}</h3>
              <p className="cr-role__team">{r.team}</p>
              <p className="cr-role__where">{r.location} · {r.kind}</p>
              <a className="cr-role__apply" href={r.href}>
                Apply<span className="sr-only"> for {r.title}</span>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
