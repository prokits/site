import { COMPANY, CONTACT, GRIEVANCE, LEGAL_UPDATED } from '@/company.ts'
import type { LegalDoc } from './types.ts'

// The Privacy Policy for the website (/privacy/). It describes what the site does today: a static,
// prerendered site with no cookies, no local storage, no analytics, no third-party requests; server logs
// kept by the host; the Book a Demo form (src/sections/Demo.tsx), which either posts to a form-handling
// service or opens a mailto draft; email to the company; job applications by email.
//
// The law it is written against, as of 15 December 2026 (sources in .taste-skill/copy-legal.md):
// - DPDP Act, 2023 and DPDP Rules, 2025, notified 13 November 2025. Definitions and the Board are in
//   force; the substantive duties (notice, grounds, rights, grievances, breach, children, transfers)
//   commence 13 May 2027. The text says "as its provisions come into force" and never claims more.
// - IT Act s.43A and the SPDI Rules, 2011 still apply until 13 May 2027 (DPDP Act s.44(2) omits s.43A
//   from that date). SPDI Rule 5(9): a named Grievance Officer on the website, redress within one month.
//   Hence the one-month response time below, which also meets DPDP Rule 14(3) (at most ninety days).
// - CERT-In Directions of 28 April 2022: logs of ICT systems kept for a rolling 180 days.

const privacyMail = (
  <a className="plink" href={`mailto:${CONTACT.privacy}`}>
    {CONTACT.privacy}
  </a>
)
const generalMail = (
  <a className="plink" href={`mailto:${CONTACT.general}`}>
    {CONTACT.general}
  </a>
)
const careersMail = (
  <a className="plink" href={`mailto:${CONTACT.careers}`}>
    {CONTACT.careers}
  </a>
)
const grievanceMail = (
  <a className="plink" href={`mailto:${GRIEVANCE.email}`}>
    {GRIEVANCE.email}
  </a>
)

export const privacy: LegalDoc = {
  slug: 'privacy',
  title: 'Privacy Policy',
  description: `How ${COMPANY.name} handles personal data on its website: what we collect when you visit, book a demo, email us or apply for a job, who we share it with, how long we keep it and your rights.`,
  updated: LEGAL_UPDATED.privacy,
  summary: [
    'We don’t use cookies, analytics, advertising or tracking of any kind.',
    'Our hosting provider keeps standard server logs, such as your IP address and the pages you open, and we use them only to run and protect the site.',
    'When you book a demo, email us or apply for a job, we use what you send to deal with it, and we never sell it.',
    'Data in the Prokits Platform and from our campus programmes is handled for your institution under its agreement with us, so ask your institution about it first.',
    `You can ask to see, correct or delete your personal data by writing to ${CONTACT.privacy}, and we’ll reply within one month.`,
  ],
  intro: (
    <>
      <p>
        This policy explains how {COMPANY.legalName} (“{COMPANY.name}”, “we” or “us”) handles personal data when you use this
        website or write to us. “You” means anyone who visits the site or contacts us.
      </p>
      <p>
        It describes what the site actually does today, and we’ll update it before that changes. Our{' '}
        <a className="plink" href="/terms/">
          Terms of Service
        </a>{' '}
        cover the rest of your use of the site.
      </p>
    </>
  ),
  sections: [
    {
      id: 'who-we-are',
      title: 'Who we are and how to reach us',
      body: (
        <>
          <p>
            The website is run by {COMPANY.legalName}, whose registered office is at {COMPANY.address}. We decide why and how the
            personal data described in this policy is used, which makes us responsible for it. Indian data protection law calls this
            role the “Data Fiduciary”.
          </p>
          <p>
            For anything about your personal data, write to {privacyMail}. For anything else, write to {generalMail}. If you have a
            complaint, you can also write to our Grievance Officer (see{' '}
            <a className="plink" href="#complaints">
              Questions and complaints
            </a>
            ).
          </p>
        </>
      ),
    },
    {
      id: 'what-this-covers',
      title: 'What this policy covers, and what it doesn’t',
      body: (
        <>
          <p>
            This policy covers personal data we collect through this website and when you email us: visits to the site, demo
            requests, enquiries and job applications.
          </p>
          <p>
            It doesn’t cover personal data we handle for colleges, universities and schools under a written agreement with them. That
            includes the Prokits Platform (student names and groups, lab bookings, station status, recorded runs, lab reports and
            marks) and the records of workshops, faculty programmes and other sessions we run on campus. For that data, the
            institution decides why and how it is used, and we act on its instructions. Under the Digital Personal Data Protection
            Act, 2023 (the “DPDP Act”), the institution is the Data Fiduciary and we are its Data Processor.
          </p>
          {/* TODO(company): confirm that every institution agreement (Platform and on-campus programmes) names the
              institution as Data Fiduciary and Prokits as Data Processor, and lets Prokits forward requests as below. */}
          <p>
            If you’re a student or a member of staff with a question about that data, please contact your institution first. It is
            responsible for answering you, and we’ll help it do so. If you write to us instead, we’ll pass your message to your
            institution so that it can reply, and tell you we’ve done so.
          </p>
          <p>It doesn’t cover other websites we link to. They have their own privacy policies.</p>
        </>
      ),
    },
    {
      id: 'what-we-collect',
      title: 'What we collect, and why',
      body: (
        <>
          <p>
            We collect personal data in the four ways below, and only from you, or occasionally from a colleague who passes us your
            details, for example by copying you into an email. We don’t buy contact lists or gather information about you from other
            sources.
          </p>
          <h3>When you visit the site</h3>
          <p>
            Like every website, ours runs on a server that records each request it receives. Our hosting provider keeps these server
            logs: your IP address, your browser and device type, the page you asked for, the page that linked you to it, and the date
            and time.
          </p>
          <p>
            We use server logs only to deliver pages, keep the site working, spot misuse or attacks, and meet our legal duty to keep
            security logs. We don’t use them to build a profile of you. A visit records nothing else (see{' '}
            <a className="plink" href="#cookies">
              Cookies and tracking
            </a>
            ).
          </p>
          <h3>When you book a demo</h3>
          <p>
            The Book a Demo form asks for your name, work email, institution and role, what you’d like to see (Hardware, Academy,
            Platform or all three), and an optional message. If you use the lab planner, it adds your class size, group size and the
            number of stations to the message, and you can change them before sending.
          </p>
          {/* TODO(company): the form runs in one of two modes (VITE_DEMO_ENDPOINT set or not). Keep both paragraphs
              until the mode is fixed for launch, then delete the one that no longer applies. */}
          <p>
            Depending on how the form is set up, it either sends your request to a form-handling service that passes it to us, or
            opens your own email app with a draft addressed to us, which you then send yourself. A form-handling service also receives
            the technical details any website receives, such as your IP address. An email you send travels through your email
            provider and ours.
          </p>
          <p>
            We use what you send to arrange the demo, answer your questions, prepare a quotation for your institution and follow up
            on that enquiry. We won’t add you to a mailing list or send you marketing unless you ask us to.
          </p>
          {/* TODO(company): confirm there is no newsletter, CRM or sales-automation tool. If one is added, name its
              category under "Who we share it with" and ask for consent before any marketing email. */}
          <h3>When you email us</h3>
          <p>
            If you write to {generalMail} or any other {COMPANY.name} address, we receive your name, your email address and whatever
            you choose to include, such as your institution, your role and your questions. We use it to reply and to deal with what
            you’ve asked about.
          </p>
          <h3>When you apply for a job</h3>
          <p>
            If you apply by email to {careersMail}, we receive your CV, your covering message, any links you send (such as a
            portfolio or code repository) and anything else you include. We use them to consider your application, contact you,
            arrange interviews and make a decision. We’ll contact referees or check your background only if you agree first.
          </p>
          {/* TODO(company): confirm that references and background checks happen only with the applicant's agreement. */}
          <p>
            Please leave out details we don’t need, such as your health, religion, caste, bank details or identity document numbers.
            If we need anything like that later, for example to make an offer, we’ll ask for it and explain why.
          </p>
        </>
      ),
    },
    {
      id: 'why-we-use-it',
      title: 'Why we’re allowed to use it',
      body: (
        <>
          <p>
            Indian law lets an organisation use personal data with the person’s consent, or for certain “legitimate uses” that the
            law sets out. This is how that applies here:
          </p>
          <ul>
            <li>
              <strong>Demo requests, emails and job applications.</strong> You choose to send us these details for a particular
              purpose, and we use them for that purpose. The DPDP Act treats this as a legitimate use (section 7(a)). You can tell us
              to stop at any time (see{' '}
              <a className="plink" href="#your-rights">
                Your rights
              </a>
              ).
            </li>
            {/* TODO(company): lawyer to confirm the DPDP ground for server logs. Section 7 has no general
                "legitimate interests" ground; this relies on the legal duty to keep logs (CERT-In Directions now,
                DPDP Rules 6(1)(e) and 8(3) from 13 May 2027). */}
            <li>
              <strong>Server logs.</strong> Every visit to a website creates them. We keep them to run and secure the site, and
              because Indian law requires organisations to keep logs of their systems for security purposes, for example under
              directions issued by CERT-In, the national agency for cyber security.
            </li>
            <li>
              <strong>Legal duties.</strong> We may also use or keep personal data when the law requires it, for example to keep
              business records, to answer a lawful request from an authority or to deal with a legal claim.
            </li>
          </ul>
          <p>
            If we ever want to use your personal data for something new, such as sending you news about our products, we’ll ask for
            your consent first, in a clear request that you’re free to refuse.
          </p>
        </>
      ),
    },
    {
      id: 'who-we-share-it-with',
      title: 'Who we share it with',
      body: (
        <>
          <p>We don’t sell personal data, rent it out or share it for advertising. We share it only with:</p>
          <ul>
            {/* TODO(company): the hosting, form-handling and email providers are not chosen yet. Before launch, sign
                each one's data processing terms (with security obligations: DPDP Rule 6(1)(f)) and check where it
                stores data. The policy names them by category on purpose. */}
            <li>
              <strong>Service providers.</strong> Our hosting provider, which serves the site and keeps its logs; our form-handling
              provider, if the demo form uses one; and our email provider, which stores the emails we send and receive. They may use
              the data only to provide their service to us, under contracts that require them to keep it secure.
            </li>
            <li>
              <strong>Professional advisers.</strong> Lawyers and accountants, when they need it to advise us. They are bound to keep
              it confidential.
            </li>
            <li>
              <strong>Authorities.</strong> Courts, regulators, CERT-In or the police, when the law requires us to share it, or when
              the law allows us to share it to protect people, the site or our legal rights.
            </li>
            {/* TODO(company): confirm the business-transfer clause. */}
            <li>
              <strong>A new owner.</strong> If {COMPANY.name} or its business is reorganised, merged or sold, the new owner would
              have to go on using the data as this policy describes.
            </li>
          </ul>
          <p>You can ask us which providers we use, and we’ll tell you.</p>
        </>
      ),
    },
    {
      id: 'outside-india',
      title: 'Data outside India',
      body: (
        <>
          {/* TODO(company): confirm who reads enquiries from outside India. If anyone at the founders' other company
              (San Francisco) can see Prokits enquiries or applications, that company is a separate recipient and must
              be named here, with what it receives and why. */}
          <p>
            Some of our service providers, such as our email provider, may store or process data on servers outside India. Some of
            the people who work with us are also based outside India, for example in the United States, and may read enquiries from
            there.
          </p>
          <p>
            Personal data stays covered by this policy wherever it is processed. We choose providers that commit, in their contracts
            with us, to keep it secure, and we won’t send personal data to any country to which the Government of India has
            restricted transfers.
          </p>
        </>
      ),
    },
    {
      id: 'how-long-we-keep-it',
      title: 'How long we keep it',
      body: (
        <>
          <p>
            We keep personal data only as long as we need it for the purpose you gave it for, or as long as the law requires, and
            then delete it.
          </p>
          <ul>
            {/* TODO(company): set the host's log retention to match. One year covers the CERT-In 180-day rule now and
                DPDP Rules 6(1)(e) and 8(3) from 13 May 2027. */}
            <li>
              <strong>Server logs.</strong> One year, then deleted.
            </li>
            {/* TODO(company): two years suits a college's annual budget cycle. The eight years follows Companies Act,
                2013 s.128(5) (books of account) and tax record rules; lawyer to confirm which records it covers. */}
            <li>
              <strong>Demo requests and other enquiries.</strong> Two years after our last exchange with you, so we can pick up where
              we left off in your institution’s next budget cycle. If your institution becomes a customer, the correspondence becomes
              part of its account records and is kept for the length of the relationship and then for as long as company and tax law
              require, generally eight years.
            </li>
            {/* TODO(company): confirm one year for applications and that there is no talent pool without consent. */}
            <li>
              <strong>Job applications.</strong> One year after we tell you our decision. If you join us, your application becomes
              part of your staff record. We won’t keep it longer for future roles unless you agree.
            </li>
          </ul>
          <p>
            Indian law sets some minimum periods, for example for security logs and business records. If you ask us to delete
            something before such a period ends, we’ll stop using it for anything except that legal purpose and delete it when the
            period ends.
          </p>
        </>
      ),
    },
    {
      id: 'security',
      title: 'How we keep it secure',
      body: (
        <>
          {/* TODO(company): confirm before launch: HTTPS only (with redirects from HTTP), two-step sign-in on every
              mailbox and provider account, and access limited to the people who handle enquiries and hiring. */}
          <p>
            We take reasonable steps to protect personal data. The site is served over an encrypted connection (HTTPS). Only the
            people who need personal data for their work can see it. We use providers with sound security practices and require
            them, by contract, to protect it.
          </p>
          <p>
            No system is perfectly secure. If a breach affects your personal data, we’ll tell you without delay what happened, what
            it could mean for you, what we’re doing about it and what you can do to protect yourself. We’ll also report it to the
            authorities Indian law requires us to tell, such as CERT-In and the Data Protection Board of India.
          </p>
        </>
      ),
    },
    {
      id: 'your-rights',
      title: 'Your rights',
      body: (
        <>
          <p>You can:</p>
          <ul>
            <li>
              <strong>See your data.</strong> Ask for a summary of the personal data we hold about you, what we do with it and who
              we’ve shared it with.
            </li>
            <li>
              <strong>Correct it.</strong> Ask us to correct, complete or update it if it’s wrong, incomplete or out of date.
            </li>
            <li>
              <strong>Delete it.</strong> Ask us to erase it once we no longer need it for the purpose you gave it for, unless the law
              requires us to keep it.
            </li>
            <li>
              <strong>Name a nominee.</strong> Choose someone who can use these rights for you if you die or become unable to act.
            </li>
            <li>
              <strong>Complain.</strong> Tell us if you’re unhappy with how we’ve handled your data (see{' '}
              <a className="plink" href="#complaints">
                Questions and complaints
              </a>
              ).
            </li>
          </ul>
          {/* TODO(company): confirm that we honour these rights now, before the DPDP provisions commence on
              13 May 2027. Recommended: the volume is small and the SPDI Rules already give review, correction and
              withdrawal. */}
          <p>
            Several of these rights come from the DPDP Act, whose provisions are coming into force in stages. We’ll act on all of
            these requests now, whether or not the relevant provision has started.
          </p>
          <h3>How to ask</h3>
          <p>
            Email {privacyMail} from the address you used with us, or write to us at our registered office, and tell us what you’d
            like. If we can’t confirm that the request comes from you, we may ask for a little more information, only enough to
            identify you. There’s no charge.
          </p>
          <p>We’ll reply within one month of receiving your request. If we can’t do what you ask, we’ll explain why.</p>
          <h3>Withdrawing consent</h3>
          <p>
            Where we use your data because you chose to send it to us, or because you gave your consent, you can tell us to stop at
            any time. It’s as easy as it was to give: one email to {privacyMail} is enough. We’ll stop within a reasonable time and
            delete the data unless the law requires us to keep it. Stopping doesn’t affect what we did before you told us, though it
            may mean we can’t go on with your demo request or application.
          </p>
        </>
      ),
    },
    {
      id: 'children',
      title: 'Children',
      body: (
        <>
          <p>
            This website is meant for the staff of colleges, universities and schools, not for children. We treat anyone under 18 as
            a child, as the DPDP Act does, and we don’t knowingly collect a child’s personal data without verifiable consent from a
            parent.
          </p>
          <p>
            If you’re under 18, please don’t send us your personal data through this site. Ask a teacher or a parent to contact us
            instead. If we learn that we’ve received a child’s personal data without a parent’s consent, we’ll delete it unless the
            law requires us to keep it.
          </p>
          <p>
            Students who take part in programmes we run with their institution are covered by the institution’s arrangements (see{' '}
            <a className="plink" href="#what-this-covers">
              What this policy covers
            </a>
            ).
          </p>
        </>
      ),
    },
    {
      id: 'cookies',
      title: 'Cookies and tracking',
      body: (
        <>
          <p>
            The site sets no cookies and stores nothing in your browser. It has no analytics, no advertising or tracking pixels, no
            social media buttons and no videos or maps embedded from other services. Its fonts, photographs and video come from the
            site itself, so apart from our hosting provider, no other company learns that you visited.
          </p>
          <p>
            If we ever add cookies or analytics, we’ll update this policy before we do. Where the law requires your consent, we’ll
            ask for it first and make it as easy to refuse as to accept.
          </p>
        </>
      ),
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: (
        <>
          <p>
            We’ll update this policy when the site or the law changes. The date at the top shows when it last changed. If a change
            affects how we use personal data you’ve already given us, we’ll tell you by email where we can before it applies.
          </p>
          <p>If you’d like to see an earlier version, ask us at {privacyMail}.</p>
        </>
      ),
    },
    {
      id: 'complaints',
      title: 'Questions and complaints',
      body: (
        <>
          {/* TODO(company): the SPDI Rules (Rule 5(9)) require the Grievance Officer's name on the website. Fill in
              GRIEVANCE.name in src/company.ts with a named person before launch. */}
          <p>If you have a question or a complaint about how we handle personal data, please write to our Grievance Officer first:</p>
          <ul>
            <li>
              <strong>{GRIEVANCE.name}</strong>
            </li>
            <li>Email: {grievanceMail}</li>
            <li>
              Post: {COMPANY.legalName}, {COMPANY.address}
            </li>
          </ul>
          <p>We’ll acknowledge your complaint promptly and send you our answer within one month of receiving it.</p>
          <p>
            If you’re not satisfied with our answer, you can complain to the Data Protection Board of India under the DPDP Act, as
            its provisions on complaints come into force. The Act asks you to raise your complaint with us first. You may also have
            other remedies under Indian law.
          </p>
        </>
      ),
    },
  ],
}
