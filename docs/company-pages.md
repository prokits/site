# The company pages: what to confirm before launch

About (`/about/`), Careers (`/careers/`), the Privacy Policy (`/privacy/`) and the Terms of Service (`/terms/`). The copy was drafted on 15 December 2026. Its working sheets are in `.taste-skill/` (`copy-about.md`, `copy-careers.md`, `copy-legal.md`), which git ignores, so this file is the shared list of what still has to be settled.

## Placeholders

Every company fact that isn't settled lives in `src/company.ts`, marked `[to be confirmed]`, or as an address at `prokits.example`. While any of them is on a page:

- `pnpm build` prints `prerender /<page>/: still prints a placeholder from src/company.ts` for that page.
- The kit draws a red dashed outline round it on the page itself (`system.js`, `[data-placeholder]`), so it shows in every screenshot.

| Value | What it is | Where it shows |
| --- | --- | --- |
| `COMPANY.legalName` | The registered name of the company | Privacy Policy, Terms of Service |
| `COMPANY.address` | The registered office, also the postal address for complaints | Privacy Policy, Terms of Service |
| `COMPANY.courts` | The city whose courts hear disputes. It must be the city of the registered office, so those courts already have jurisdiction | Terms of Service |
| `GRIEVANCE.name` | A named person. The SPDI Rules require the Grievance Officer's name on the website | Privacy Policy, Terms of Service |
| `VITE_CONTACT_GENERAL`, `VITE_CONTACT_PRIVACY`, `VITE_CONTACT_CAREERS` | Live mailboxes, set in the build environment. The careers address also gives the domain the fake-offer warning and hiring step 4 name | Careers, Privacy Policy, Terms of Service |
| `LEGAL_UPDATED` | The day the final legal text is published | The "Last updated" date on both legal pages |

The demo form's own address is separate (`VITE_DEMO_ENDPOINT` or `VITE_DEMO_EMAIL`, see [Before it goes live](maintenance.md#before-it-goes-live)).

## About: facts to confirm

- **Y Combinator.** Orangewood Labs (W18, founded 2017, San Francisco and Noida) and Aktoria Robotics (S26, founded 2026; India, Mexico and the USA) match the YC directory, and the site may name Y Combinator.
- **The team.** "A small team of robotics engineers", and "some of us also work at Aktoria Robotics", are true at launch.
- **Who visits.** The engineers plan the lab and train the faculty themselves, not an outside installer or trainer.
- **Practicals.** Prokits reads each college's syllabus and writes its practicals for the equipment. Confirm how much of a syllabus that covers.
- **The first practical.** Someone from Prokits is in the room for every lab's first practical, including labs far from Noida.
- **Eight weeks.** The Gantt chart is the plan for a standard lab. Prokits tells a college after the room visit if civil or electrical work will add time.
- **Platform.** The lab in-charge is alerted when a gripper fails to close, and the department can see how often each class uses the lab, in the product that ships.
- **The workshop.** The closing band offers a one-day workshop for one section on Prokits equipment. Decide whether it is paid.

## Careers: facts to confirm

- **Hiring.** The four steps are a plan, not yet a confirmed process. Step 1 promises a reply to the applications that fit a team, not to everyone. Step 3, the working session, deliberately leaves out whether it is in person, how long it runs and whether it is paid. Step 4 says offers come in writing from a Prokits address.
- **The teams.** The five teams exist, and everyone hired joins one of them. Partnerships runs the room visit; if engineers do, move that line to another team. Lab Installation and Support keeps fixing stations after the first practical. Curriculum writes each practical's brief and marking criteria.
- **How the team works.** "There's no other department to hand a problem to" is true today. New hires may publish articles on the site (every article so far carries Tushar Gaurav's byline).

**Adding an opening.** Add it to `ROLES` in `src/sections/careers/roles.ts`; the commented example there shows the fields. The list of openings appears only when it has one, above the teams.

## Privacy Policy and Terms of Service

The two documents are drafts in plain language for an Indian lawyer to review before launch. They are not legal advice. They describe the site as built: no cookies, no local storage, no analytics, no embeds and nothing loaded from another company. **If any of that changes (analytics, a chat widget, a newsletter, fonts or video from another service), update the Privacy Policy first.**

They are written against the law as it stood on 15 December 2026:

- The DPDP Act, 2023 and the DPDP Rules, 2025 (notified 13 November 2025). The main duties (notice, grounds, rights, grievances, breach reporting, children, transfers) start on **13 May 2027**. The policy never claims DPDP compliance; it commits to honouring the rights now.
- Until then, IT Act s.43A and the SPDI Rules, 2011 apply: a named Grievance Officer on the website and an answer within one month. The policy promises one month, which also meets the DPDP limit of ninety days.
- The CERT-In Directions of 28 April 2022: logs kept for 180 days. The policy keeps server logs for one year, which also covers the DPDP Rules from May 2027.

### Company decisions

Each is marked `TODO(company):` in `src/legal/privacy.tsx` or `src/legal/terms.tsx`, beside the text it affects. None appears on the page.

| # | Decision | Recommendation |
| --- | --- | --- |
| 1 | Institution agreements make Prokits the institution's Data Processor for Platform and campus programme data, and let it forward requests to the institution | Yes, in every agreement. The policy relies on it |
| 2 | Which demo form mode goes live (form service or `mailto:`) | Choose one, then delete the policy paragraph that no longer applies |
| 3 | No newsletter, CRM or sales automation | Confirm. If one is added, name its category and ask consent before any marketing email |
| 4 | References and background checks only with the applicant's agreement | Yes |
| 5 | The legal ground for server logs | For the lawyer (below) |
| 6 | Hosting, form and email providers | Sign each one's data processing terms, with security clauses, and check where it stores data |
| 7 | The business-transfer clause | Keep |
| 8 | Who reads enquiries from outside India, and whether Orangewood Labs (San Francisco) sees any Prokits enquiry or application | Confirm. If it does, it must be named in "Data outside India" |
| 9 | Server logs kept one year | Set the host to match |
| 10 | Enquiries kept two years after the last exchange; customer records "generally eight years" | The lawyer to confirm the eight years (Companies Act s.128(5)) |
| 11 | Job applications kept one year after the decision, no talent pool without consent | Confirm |
| 12 | Security: HTTPS only, two-step sign-in on every mailbox and provider account, access limited to those who need it | Confirm |
| 13 | Honour the DPDP rights before 13 May 2027 | Yes |
| 14 | A named Grievance Officer | Name a real person |
| 15 | Where security reports go | A `security@` address, or the general one |
| 16 | How a sale is formed (purchase order against quotation) | Keep the Terms in step with the quotation template |
| 17 | Permission to reuse the articles' code samples | Allow commercial use too, perhaps under MIT No Attribution |
| 18 | Showing an article on screen in class | Allow |
| 19 | Trade mark status of the name and logo | Check. Never use ® before a mark is registered |
| 20 | A liability cap of ₹5,000 on the free site | Keep a modest fixed cap; the lawyer may change it |
| 21 | Courts | The city of the registered office |

### What the lawyer should look at first

1. **The ground for server logs.** The DPDP Act has no general "legitimate interests" ground. The draft relies on the legal duty to keep logs (CERT-In now, DPDP Rules 6(1)(e) and 8(3) from May 2027).
2. **Rule 8(3) against deletion requests.** From May 2027 processing records must be kept for at least a year. The draft deletes once any legal minimum ends.
3. **Data Processor status** for the Platform and campus programmes, and forwarding students' requests to their institution.
4. **Transfers outside India** (SPDI Rule 7 now, DPDP s.16 and Rule 15 later), and how accurately the US access is described.
5. **The Terms.** Whether terms of use bind a visitor who never clicks to accept, the ₹5,000 cap, and the choice of courts (consumers keep their own forum).
6. **Product claims.** The site's product copy must be accurate on its own. A line in the Terms saying descriptions are a guide doesn't excuse a false claim (Consumer Protection Act s.2(47)).

### Sources

Checked on 15 December 2026:

- [DPDP commencement notification](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf), G.S.R. 843(E), 13 November 2025
- [Data Protection Board established](https://www.meity.gov.in/static/uploads/2025/11/cc217843dc3bcb37b2b05bcc3b4e031f.pdf), G.S.R. 844(E)
- [DPDP Rules, 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf), G.S.R. 846(E)
- [DPDP Act, 2023](https://indiankanoon.org/doc/3510545/)
- [SPDI Rules, 2011](https://prsindia.org/files/bills_acts/bills_parliament/2011/IT_Rules_2011.pdf), G.S.R. 313(E)
- [CERT-In Directions, 28 April 2022](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf) and [their FAQ](https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf)
- [Consumer Protection Act, 2019](https://egazette.gov.in/WriteReadData/2019/210422.pdf)

Not checked against the source, so to confirm: Indian Contract Act ss.23, 28 and 73; *Swastik Gases v. Indian Oil*, (2013) 9 SCC 32; Companies Act s.128(5); Consumer Protection Act s.34(2); Trade Marks Act s.107.

## Styling the company pages

In the build, `company.css` and `opener.css` are shared chunks, and their `<link>`s come after `about.css` and `careers.css`. So a page can't override them by coming later, as it does in `pnpm dev`. A page's override names its page class on `main` (`main.co.ab > section.ab-statement`) or adds `.opener` (`.opener.ab-opener h1`). Check a layout change with `pnpm build` and `pnpm preview`, not only in dev.
