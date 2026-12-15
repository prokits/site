import { COMPANY, CONTACT, GRIEVANCE, LEGAL_UPDATED } from '@/company.ts'
import type { LegalDoc } from './types.ts'

// The Terms of Service for the website (/terms/). Proportionate to a brochure site with no accounts, no
// payments and no purchases: no arbitration, no class-action waiver, no indemnity. Purchases are made under
// written quotations and agreements, which prevail over these terms.
//
// Indian law it is written against (sources in .taste-skill/copy-legal.md): the Consumer Protection Act,
// 2019 (a free service is not a "service" under s.2(42), but the unfair trade practice rules in s.2(47)
// still apply to what the site says, so no disclaimer here excuses an inaccurate claim); the Indian
// Contract Act, 1872 (s.23 public policy, s.28 restraint of legal proceedings, s.73 remoteness); an
// exclusive jurisdiction clause is upheld only for a court that already has jurisdiction, so
// COMPANY.courts must be the city of the registered office.

const generalMail = (
  <a className="plink" href={`mailto:${CONTACT.general}`}>
    {CONTACT.general}
  </a>
)
const privacyMail = (
  <a className="plink" href={`mailto:${CONTACT.privacy}`}>
    {CONTACT.privacy}
  </a>
)

export const terms: LegalDoc = {
  slug: 'terms',
  title: 'Terms of Service',
  description: `The terms for using the ${COMPANY.name} website: what its information means, how you may use our articles and code samples, and the limits of our responsibility.`,
  updated: LEGAL_UPDATED.terms,
  summary: [
    'These terms cover your use of this website, and anything your institution buys from us is covered by its own quotation or agreement.',
    'Product descriptions, sample screens and exercises on the site are a guide, and specifications and prices are confirmed only in a written quotation.',
    'You may use the code samples in our articles in your own projects and teaching material, at your own risk.',
    'Please don’t republish our articles, figures or photographs without asking, though short quotations with a link are welcome.',
    'Indian law governs these terms, and nothing in them takes away rights the law gives you.',
  ],
  intro: (
    <>
      <p>
        These terms apply to your use of this website, which is run by {COMPANY.legalName} (“{COMPANY.name}”, “we” or “us”). By
        using the site, you agree to them. If you don’t agree, please don’t use the site.
      </p>
      <p>
        We’ve kept them short because the site is simple: it has no accounts, takes no payments and sells nothing directly. How we
        handle personal data is explained in our{' '}
        <a className="plink" href="/privacy/">
          Privacy Policy
        </a>
        .
      </p>
    </>
  ),
  sections: [
    {
      id: 'what-these-terms-cover',
      title: 'Who we are and what these terms cover',
      body: (
        <>
          <p>
            {COMPANY.legalName} provides lab hardware, training programmes and lab software to colleges, universities and schools. Our
            registered office is at {COMPANY.address}.
          </p>
          <p>
            These terms cover the website only: reading its pages and articles, using the lab planner, and sending us a demo request
            or any other message. They don’t cover anything your institution buys from us. Hardware, programmes and software
            subscriptions are supplied under a written quotation or agreement, and where that document differs from these terms, the
            quotation or agreement applies.
          </p>
        </>
      ),
    },
    {
      id: 'using-the-site',
      title: 'Using the site, and things you shouldn’t do',
      body: (
        <>
          <p>You’re welcome to read and browse the site and to share links to any page. It’s free, and you don’t need an account.</p>
          <p>When you use the site, please don’t:</p>
          <ul>
            <li>break the law, or help anyone else to;</li>
            <li>
              try to get into parts of the site or our systems that aren’t public, or test them for weaknesses without our written
              permission;
            </li>
            <li>disrupt or overload the site, or send it anything harmful, such as malware;</li>
            <li>copy the site in bulk with automated tools, apart from search engines indexing it;</li>
            <li>send us false information, someone else’s details without their permission, or messages meant to harass, deceive or spam;</li>
            <li>pretend to be {COMPANY.name}, or suggest that we endorse you or your work when we don’t.</li>
          </ul>
          {/* TODO(company): decide where security reports go (a security@ address, or the general one). */}
          <p>
            If you find a security problem, please tell us at {generalMail} so that we can fix it. We may block access for anyone who
            misuses the site.
          </p>
        </>
      ),
    },
    {
      id: 'information-on-the-site',
      title: 'What the site’s information is, and isn’t',
      body: (
        <>
          <p>
            The site describes what we offer in general terms. Product descriptions, specifications, sample software screens,
            illustrated exercises and the lab planner’s results are a guide to help you plan. They aren’t a promise that a particular
            product, feature or result will be supplied, or that it will suit your lab.
          </p>
          <p>
            Exact specifications, quantities, prices, delivery dates and terms are confirmed only in a written quotation or agreement
            from us. Our products and programmes change over time, so details on the site may be out of date.
          </p>
          {/* TODO(company): confirm how a sale is formed (for example, the institution's purchase order accepting
              our quotation) and keep this sentence in step with the quotation template. */}
          <p>
            Nothing on the site is an offer to sell. Sending a demo request or an enquiry doesn’t create a contract or commit you or
            us to anything. A contract exists only when your institution accepts our written quotation or signs an agreement with us.
          </p>
        </>
      ),
    },
    {
      id: 'articles-and-code',
      title: 'Our articles and code samples',
      body: (
        <>
          <p>
            Unless we say otherwise, we own or license the content of the site, including its text, design, diagrams, sample screens
            and articles. It is protected by copyright and other laws.
          </p>
          <h3>Code samples</h3>
          {/* TODO(company): confirm the permission for code samples. Recommended: allow commercial use too, and
              consider naming a standard licence (MIT No Attribution) so there is no doubt. */}
          <p>
            Our articles include code samples, mostly in C. You may copy, change and use them in your own projects and in teaching
            material without asking us or paying us. They’re written to explain an idea and aren’t finished products. They come
            with no warranty, and you use them at your own risk. Test them before you rely on them, especially on hardware that moves
            or carries current.
          </p>
          <h3>Articles, figures and photographs</h3>
          {/* TODO(company): confirm that showing an article on screen in a class is allowed (recommended for an
              audience of lecturers), and the rest of this paragraph. */}
          <p>
            Apart from the code samples, please don’t republish our articles, figures, diagrams or photographs, in whole or in large
            part, without our written permission. You’re welcome to link to an article, print a copy for yourself, show it on screen
            in a class, and quote short passages with credit to {COMPANY.name} and a link to the original. To ask for permission for
            anything else, write to {generalMail}.
          </p>
        </>
      ),
    },
    {
      id: 'photographs-and-trade-marks',
      title: 'Photographs, names and logos',
      body: (
        <>
          <p>
            Many of the photographs and video clips on the site are licensed from their owners through stock libraries, and a few are
            used under Creative Commons licences and credited where they appear. They aren’t ours to license to you. If you’d like to
            use one, find it at its source and follow that licence.
          </p>
          <p>
            The photographs show the kind of work our subjects involve. Unless we say otherwise, the people, places and equipment in
            them are not our students, customers or products.
          </p>
          {/* TODO(company): confirm the trade mark position for the name and logo. Use ® only once a mark is registered. */}
          <p>
            “{COMPANY.name}”, our logo and our product names are our trade marks. Please don’t use them in a way that suggests we
            endorse you or are connected with you, unless we’ve agreed in writing. Other companies’ names and products mentioned on
            the site, for example in our articles, belong to their owners. Mentioning them doesn’t mean they endorse us, or that we
            endorse them.
          </p>
        </>
      ),
    },
    {
      id: 'links',
      title: 'Links to other sites',
      body: (
        <>
          <p>
            Our pages and articles link to datasheets, documentation and other websites we think are useful. We don’t control those
            sites and aren’t responsible for their content, their availability or how they handle personal data. A link isn’t an
            endorsement.
          </p>
          <p>You’re welcome to link to our site, as long as you don’t suggest a connection or endorsement that doesn’t exist.</p>
        </>
      ),
    },
    {
      id: 'disclaimers',
      title: 'What we can’t promise',
      body: (
        <>
          <p>
            We work to keep the site accurate and available, but we provide it as it is. To the extent the law allows, we don’t
            promise that it will always be available or free of errors or viruses, or that its information is complete, current or
            right for your purpose.
          </p>
          <p>
            Our articles explain engineering ideas for teaching and learning. They aren’t professional advice for a particular
            project. Robots, motors, batteries and mains equipment carry real risks: follow the manufacturer’s instructions and your
            institution’s safety rules, and supervise students when they work with them.
          </p>
        </>
      ),
    },
    {
      id: 'liability',
      title: 'Limits on our responsibility',
      body: (
        <>
          <p>The site is free to use, so our responsibility for it is limited. To the extent Indian law allows:</p>
          <ul>
            <li>
              we aren’t responsible for loss that was not a reasonably foreseeable result of something we did wrong, or for lost
              profits, revenue, data or opportunities;
            </li>
            <li>
              we aren’t responsible for loss caused by your use of the code samples or other material from the site, or by decisions
              made on the strength of the site’s examples without a written quotation;
            </li>
            {/* TODO(company): confirm the cap. A modest fixed sum suits a free site; the lawyer may prefer another
                figure or none. */}
            <li>our total liability to you for anything arising from your use of the site is limited to ₹5,000.</li>
          </ul>
          <p>
            Nothing in these terms limits or excludes liability that Indian law doesn’t allow to be limited or excluded, including
            liability for fraud, for wilful misconduct, or for death or personal injury caused by our negligence, or any right you
            have under the Consumer Protection Act, 2019. Anything your institution buys is governed by the liability terms in the
            quotation or agreement that covers it.
          </p>
        </>
      ),
    },
    {
      id: 'privacy',
      title: 'Your privacy',
      body: (
        <>
          <p>
            Our{' '}
            <a className="plink" href="/privacy/">
              Privacy Policy
            </a>{' '}
            explains what personal data the site collects, why, and what your rights are. In short, the site sets no cookies and has no
            analytics or trackers, and we use what you send us only to deal with your request.
          </p>
        </>
      ),
    },
    {
      id: 'changes',
      title: 'Changes to the site and to these terms',
      body: (
        <>
          <p>
            We may change, add to or remove any part of the site at any time, including products, articles and features, and we may
            suspend or close it.
          </p>
          <p>
            We may also update these terms. The date at the top shows when they last changed. A change applies from the day we
            publish it and doesn’t affect anything that happened before. If you go on using the site after a change, the new terms
            apply.
          </p>
        </>
      ),
    },
    {
      id: 'law-and-courts',
      title: 'Which law applies, and where disputes go',
      body: (
        <>
          <p>These terms are governed by the laws of India.</p>
          {/* TODO(company): COMPANY.courts must be the city of the registered office, so that the chosen courts
              already have jurisdiction over us. */}
          <p>
            If you have a concern about the site, please write to us first. Most problems can be sorted out quickly. If a dispute
            can’t be resolved, the courts at {COMPANY.courts} will have exclusive jurisdiction, except where Indian law gives you the
            right to bring a claim elsewhere, for example before a consumer commission.
          </p>
          <p>
            If a court decides that part of these terms can’t be enforced, the rest still applies. If we don’t enforce a term straight
            away, we can still enforce it later.
          </p>
        </>
      ),
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: (
        <>
          <ul>
            <li>Questions about these terms, and requests to use our content: {generalMail}</li>
            <li>
              Questions or complaints about personal data: {privacyMail}, or our Grievance Officer, {GRIEVANCE.name}
            </li>
            <li>
              By post: {COMPANY.legalName}, {COMPANY.address}
            </li>
          </ul>
        </>
      ),
    },
  ],
}
