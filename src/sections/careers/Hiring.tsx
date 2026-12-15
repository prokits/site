import { ShieldAlert } from 'lucide-react'
import { CONTACT, MAIL_DOMAIN } from '@/company.ts'
import { CopyEmail } from './CopyEmail.tsx'
import { careersMail } from './mail.ts'

type Step = { name: string; text: string }

// How we hire, four steps along a line; then what to send and where, with the address to copy, beside
// the warning about fake offers (common enough in India to say plainly).
const STEPS: Step[] = [
  { name: 'You Write to Us', text: 'You email your CV and a link to your work. If it fits one of the teams, we write back to arrange a call.' },
  { name: 'A Conversation', text: 'We talk about something you built or taught and what you’d like to work on. Ask us anything about the work.' },
  { name: 'A Working Session', text: 'You and one of us take on a problem we’ve had, such as a joint that overshoots or a practical that needs writing.' },
  { name: 'Meet the Team', text: `You meet the people you’d work with day to day. If we both want to go ahead, the offer comes in writing from an @${MAIL_DOMAIN} address.` },
]

export function Hiring() {
  return (
    <section className="cr-hire" id="hire" aria-labelledby="hire-h">
      <div className="wrap">
        <div className="co-head">
          <h2 id="hire-h">How We Hire</h2>
        </div>
        <ol className="cr-steps">
          {STEPS.map((s, i) => (
            <li key={s.name} className="cr-step">
              <span className="cr-step__n" aria-hidden="true">{i + 1}</span>
              <h3 className="cr-step__name">{s.name}</h3>
              <p className="cr-step__text">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="cr-apply">
          <div className="cr-apply__card">
            <h3>How to Apply</h3>
            <p>
              Write to us with the team in the subject line. Attach your CV and link to something you built or taught:
              a repository, a video of a robot or a lesson plan. If you’re not sure which team fits, say so.
            </p>
            <div className="cr-apply__address">
              <a className="cr-apply__email" href={careersMail()}>{CONTACT.careers}</a>
              <CopyEmail email={CONTACT.careers} />
            </div>
          </div>
          <aside className="cr-warn" aria-labelledby="warn-h">
            <ShieldAlert className="cr-warn__icon" aria-hidden="true" size={22} strokeWidth={1.7} />
            <h3 id="warn-h">Fake Job Offers</h3>
            <p>
              Offers from Prokits come only from an @{MAIL_DOMAIN} email address. We never ask for money at any stage:
              no application fee, deposit or training charge. If you’re unsure about a message, forward it to{' '}
              <a className="cr-warn__link" href={careersMail('Is this offer real?')}>{CONTACT.careers}</a> before you
              reply or pay anything.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
