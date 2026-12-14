import type { DeckDef } from '../../types'
import { BarChart, UnitChart, type Bar } from '../../charts'
import {
  Capacity, ChartFacts, Close, Columns, Compare, Cover, Funding, Intro, NumberSlide, PhotoCards, PhotoList,
  Product, Roles, Sources, Stairs, Tiles, Timeline, TitleList, type SourceRow,
} from '../../templates'
import { Experiment } from '@/sections/Experiment'
import { TAGS } from '@/articles/meta'
import { images } from './images'

// Deck 1, /presentation/1/: robotics and AI labs for schools and colleges, for principals, deans and
// trustees on a demo call. Each slide below is one object: its ground, its label, the source of any
// figure it cites, its speaker notes (one paragraph an entry, shown in the presenter view) and its copy,
// set in a template from ../../templates.tsx. To change a word, change it here.

// 03: industrial robots installed in India each year (IFR, World Robotics 2026)
const INSTALLS: Bar[] = [
  { label: '2020', value: 3216 },
  { label: '2021', value: 5142 },
  { label: '2022', value: 5353 },
  { label: '2023', value: 8510 },
  { label: '2024', value: 9123 },
  { label: '2025', value: 10487 },
]

// 10: the practical drawn for each subject area, in TAGS order (the figures are the home page's)
const PRACTICALS = ['Motor control', 'Sorting by shape', 'Part inspection', 'Wireless sensors', 'Route planning', 'Conveyor timing', 'Gripper control']

// 20: where each figure in the deck comes from, one row a source (the slide holds fourteen)
const SOURCES: SourceRow[] = [
  ['Graduate employability', 'Economic Survey 2025-26, para 12.62, citing the India Skills Report 2026 (Wheebox, CII, AICTE, AIU)'],
  ['Industry readiness, internships', 'Economic Survey 2025-26, Box XI.5, citing TeamLease EdTech, January 2026'],
  ['Robot installations and rank', 'International Federation of Robotics, World Robotics 2026'],
  ['Vocational exposure, coding, bagless days', 'National Education Policy 2020, paras 4.25, 4.26, 11.8 and 16.5'],
  ['Composite skill labs', 'CBSE circulars Skill-75/2024 (23 August 2024) and 13/2026 (20 March 2026)'],
  ['AI and computational thinking', 'Ministry of Education, 30 October 2025; CBSE curriculum for Classes 3 to 8, 1 April 2026'],
  ['Atal Tinkering Labs', 'Union Budget 2025-26, para 41; Lok Sabha unstarred questions 2886 (2025) and 3994 (2026)'],
  ['Internships', 'AICTE Internship Policy'],
  ['Kerala and Odisha', 'KITE Kerala; Office of the Chief Minister of Odisha, 12 November 2026'],
  ['NBA marks for laboratories', 'NBA Self-Assessment Report, UG Engineering Tier II, January 2025'],
  ['Grants', 'AICTE IDEA Lab and MODROBS scheme documents 2026-27; AIM grant-in-aid guidelines; Lok Sabha unstarred question 47, 21 July 2025'],
  ['Orangewood Labs, Aktoria Robotics', 'Y Combinator company directory'],
]
// 21: the photographs' credits. The Commons ones are used under Creative Commons licences, which ask for
// the title, the author, the licence and a link wherever the deck is shown, so each row links to its
// file's page. Keep this slide in step with images.ts and CREDITS.md.
const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const PHOTOS: SourceRow[] = [
  ['01 Cover', '“2013 Roboon India 15” by Jayeshjain88, CC BY-SA 3.0', `${COMMONS}2013_Roboon_India_15.JPG`],
  ['05 The lab', '“Computer Laboratory” by Kiruthikapalani, CC BY-SA 4.0', `${COMMONS}Computer_Laboratory.jpg`],
  ['08 Academy', '“2013 Roboon India 10” by Jayeshjain88, CC BY-SA 3.0', `${COMMONS}2013_Roboon_India_10.JPG`],
  ['11 Academy', '“Soldering process (1)” by Mrshaxas, CC BY-SA 4.0', `${COMMONS}Soldering_process_(1).jpg`],
  ['13 Schools', '“Students at a school in Bangalore, India learning to code on Progate” by Nayakyashraj, CC BY-SA 4.0', `${COMMONS}Students_at_a_school_in_Bangalore,_India_learning_to_code_on_Progate.jpg`],
  ['13 Colleges', '“2013 Roboon India 8” by Jayeshjain88, CC BY-SA 3.0', `${COMMONS}2013_Roboon_India_8.JPG`],
  ['08, 09 Hardware', 'Photographs from Pexels, used under the Pexels licence'],
  ['All photographs', 'Stand-ins from Wikimedia Commons and Pexels, cropped and colour-graded. They do not show Prokits labs, students or customers.'],
]


const host = typeof location === 'undefined' ? '' : location.host

const deck: DeckDef = {
  id: '1',
  title: 'Prokits: robotics and AI labs for India’s schools and colleges',
  slides: [
    // 01
    {
      title: 'Robotics and AI labs for India’s schools and colleges',
      ground: 'paper',
      furniture: 'none',
      notes: [
        'Introduce yourself and say how long this takes: about twenty minutes, then a live look at the software.',
        'One line on Prokits: we set up robotics and AI labs, train the faculty who teach in them, and give the department software to run them.',
        'Ask who is on the call and what they teach, so you can point the later slides at them.',
      ],
      content: (
        <Cover
          title="Robotics and AI labs for India’s schools and colleges"
          lead="Lab hardware, faculty training and lab software, from engineers who build industrial robots."
          kicker="Engineers from Orangewood Labs (YC W18) and Aktoria Robotics (YC S26)"
          photo={images.cover}
        />
      ),
    },
    // 02
    {
      title: '44% of India’s graduates are not ready for a job when they leave college',
      label: 'The gap',
      ground: 'dark',
      source: 'Economic Survey 2025-26, citing the India Skills Report 2026 and TeamLease EdTech',
      notes: [
        'This is the government’s own figure. The Economic Survey 2025-26 puts graduate employability at 56.3%, so 44 in every 100 graduates are not ready.',
        'The same Survey quotes TeamLease EdTech: three in four institutions are not industry-ready, and only about one in four has internships built into the course.',
        'Do not argue the number. Ask how their own placement figures compare.',
        'For an engineering dean: B.E. and B.Tech graduates do better, at about 70%. Polytechnic diploma holders are at 33%.',
      ],
      content: (
        <NumberSlide
          figure="44%"
          line="of India’s graduates are not ready for a job when they leave college."
          facts={[
            { figure: '75%', line: 'of higher-education institutions are not industry-ready' },
            { figure: '26%', line: 'build internships into their courses' },
          ]}
          aside={
            <figure className="units-figure">
              <UnitChart marked={44} label="100 dots, 44 of them red: 44 of every 100 graduates are not ready for a job" />
              <figcaption className="d-mono">44 of every 100 graduates</figcaption>
            </figure>
          }
        />
      ),
    },
    // 03
    {
      title: 'Indian factories install three times as many robots as in 2020',
      label: 'Demand',
      ground: 'paper',
      source: 'International Federation of Robotics, World Robotics 2026',
      notes: [
        'This is the demand side. India installed 10,487 industrial robots in 2025, against 3,216 in 2020.',
        'India is now sixth in the world, behind China, the US, Japan, Korea and Germany.',
        'Car plants used to take most of them. In 2025 electronics factories grew fastest, so the jobs are spreading beyond automotive.',
        'Every one of these robots needs people who can program it, maintain it and supervise it.',
      ],
      content: (
        <ChartFacts
          title="Indian factories install three times as many robots as in 2020"
          chart={<BarChart data={INSTALLS} width={998} height={460} label="Industrial robots installed in India each year" />}
          facts={[
            { figure: '6th', line: 'India’s world rank by robots installed in a year' },
            { figure: '10,487', line: 'industrial robots installed in 2025' },
            { figure: '27%', line: 'average growth a year since 2020' },
          ]}
        />
      ),
    },
    // 04
    {
      title: 'National policy already asks for hands-on labs',
      label: 'Policy',
      ground: 'surface',
      source: 'NEP 2020; CBSE circulars Skill-75/2024 and 13/2026; Union Budget 2025-26; AICTE Internship Policy; KITE Kerala; Government of Odisha',
      notes: [
        'Pick the two rows that match the audience. For a CBSE school: the composite skill lab is due by 22 August 2027, and AI and computational thinking now start in Class 3.',
        'For a college: AICTE’s internship policy asks for 14 to 20 credits, and NEP wants half of all learners to have vocational exposure.',
        'The point of the slide: nobody here needs convincing that labs are required. The hard part is running one every week.',
      ],
      content: (
        <TitleList
          title="National policy already asks for hands-on labs"
          lead="The requirement is on paper. What most institutions lack is a lab that runs every week."
          items={[
            { tag: 'NEP 2020', line: 'Vocational exposure for at least half of all learners', detail: 'Coding in Classes 6 to 8, ten bagless days and internships with local industry.' },
            { tag: 'CBSE', line: 'A composite skill lab in every affiliated school by 22 August 2027', detail: '600 sq ft, for Classes 6 to 12. AI and computational thinking from Class 3.' },
            { tag: 'Atal Innovation Mission', line: '10,000 tinkering labs set up, 50,000 more announced', detail: 'Union Budget 2025-26. ₹20 lakh for each lab.' },
            { tag: 'AICTE', line: 'Internships are mandatory for every technical student', detail: '14 to 20 credits in a B.Tech, about 600 to 700 hours.' },
            { tag: 'States', line: 'Kerala teaches robotics to every Class 10 student', detail: 'Odisha opened robotics labs in 807 government schools in November 2026.' },
          ]}
        />
      ),
    },
    // 05
    {
      title: 'Why a new lab ends up locked',
      label: 'The problem',
      ground: 'dark',
      notes: [
        'Ask before you go through it: do you have a lab on campus that is used less than you hoped? Most people say yes.',
        'Then the three reasons. They are the three parts of Prokits in reverse: training, practicals and software.',
        'Keep this short. It is their experience, and they know it better than we do.',
      ],
      content: (
        <PhotoList
          title="Why a new lab ends up locked"
          side="right"
          numbered
          photo={images.idleLab}
          items={[
            { line: 'Nobody was trained on it', detail: 'The supplier installs the equipment and leaves. The faculty get a manual.' },
            { line: 'No practical uses it', detail: 'The syllabus names the experiment. Nobody has written it for this equipment.' },
            { line: 'Nobody knows what works', detail: 'A gripper fails in week three. The station stays off for the rest of the term.' },
          ]}
        />
      ),
    },
    // 06
    {
      title: 'Engineers from two Y Combinator robotics companies',
      label: 'Who we are',
      ground: 'paper',
      source: 'Y Combinator company directory',
      notes: [
        'Say this plainly: we are a small team, and we are robotics engineers first.',
        'Orangewood Labs went through Y Combinator in Winter 2018 and builds robotic arms. Aktoria Robotics is in the Summer 2026 batch.',
        'Why it matters to them: the people who plan their lab work with this equipment every day.',
        'If they ask about size, be straightforward. Say who will visit the campus and who will train the faculty.',
      ],
      content: (
        <Intro
          title="Engineers from two Y Combinator robotics companies"
          lead="Prokits is a small team. We come from Orangewood Labs, which builds AI-powered robotic arms, and some of us also work at Aktoria Robotics, where trained operators run robots remotely."
          statement="We work with industrial robots every day. Prokits is how we bring that work into classrooms in India."
          cards={[
            { tag: 'Y Combinator W18 · Founded 2017', name: 'Orangewood Labs', line: 'AI-powered robotic arms. San Francisco and Noida.' },
            { tag: 'Y Combinator S26 · Founded 2026', name: 'Aktoria Robotics', line: 'A network of trained operators who run robots remotely, in India, Mexico and the USA.' },
          ]}
        />
      ),
    },
    // 07
    {
      title: 'Each practical starts from a job in industry',
      label: 'Our approach',
      ground: 'paper',
      notes: [
        'This is the idea behind every practical we write. Read one row aloud, left to right.',
        'On the left is a job someone is paid to do in a plant today. On the right is what a student does in one lab session.',
        'Ask the faculty which of their current experiments maps to a job like this.',
      ],
      content: (
        <Compare
          title="Each practical starts from a job in industry"
          heads={['On the factory floor', 'In the lab']}
          rows={[
            ['A robot moves parts between stations', 'Program an arm to move three blocks and record the run'],
            ['A camera rejects a faulty part', 'Find a missing hole in a plate before it leaves the bench'],
            ['A sensor counts parts on a conveyor', 'Count parts with a light sensor and stop the belt after a batch'],
            ['An engineer tunes a motor drive', 'Tune a controller until a joint stops overshooting'],
            ['A mobile robot replans around a pallet', 'Plan a path across a room, move an obstacle and replan'],
          ]}
        />
      ),
    },
    // 08
    {
      title: 'Hardware, training and software from one supplier',
      label: 'Prokits',
      ground: 'surface',
      notes: [
        'Three parts. They answer the three reasons on the earlier slide.',
        'Hardware so there is something to work on. Academy so faculty can teach on it. Platform so the department can see it being used.',
        'An institution can start with any one of the three.',
      ],
      content: (
        <PhotoCards
          title="Hardware, training and software from one supplier"
          variant="filled"
          cards={[
            { photo: images.hardware, name: 'Hardware', figure: '4 lines', text: 'Robotic arms, robotics kits, edge AI kits and lab equipment.' },
            { photo: images.academy, name: 'Academy', figure: '5 programme formats', text: 'From a one-day workshop to a semester course, with faculty training first.' },
            { photo: images.platform, name: 'Platform', figure: '5 modules', text: 'Coursework, lab bookings, hardware monitoring, assessment and department reports.' },
          ]}
        />
      ),
    },
    // 09
    {
      title: 'Four lines of lab hardware',
      label: 'Hardware',
      ground: 'paper',
      notes: [
        'Keep this quick unless they ask. Arms for colleges, kits for schools and first-year labs, edge AI kits for vision, and the benches around them.',
        'Offer to send the hardware page after the call.',
      ],
      content: (
        <PhotoCards
          title="Four lines of lab hardware"
          variant="open"
          cards={[
            { photo: images.arms, name: 'Preassembled robotic arms', text: 'Students program the arm to grip a block, lift it and set it down on a target.' },
            { photo: images.kits, name: 'Robotics development kits', text: 'Students build a line-following robot and adjust its sensors until it holds a bend.' },
            { photo: images.edge, name: 'Edge AI kits', text: 'The board runs the vision model itself, with no cloud connection.' },
            { photo: images.bench, name: 'Benches and lab equipment', text: 'For a new lab, or for a department replacing older equipment.' },
          ]}
        />
      ),
    },
    // 10
    {
      title: 'Seven subject areas, a practical for each',
      label: 'Subjects',
      ground: 'surface',
      notes: [
        'Seven subject areas. Each tile is one practical from that area.',
        'Ask which of these they already teach as theory. That is usually the first lab to set up.',
      ],
      // no-break spaces keep "subject areas", "a practical" and "for each" together in the title's cell
      content: (
        <Tiles
          title={'Seven subject\u00a0areas, a\u00a0practical for\u00a0each'}
          tiles={TAGS.map((tag, i) => ({ tag, name: PRACTICALS[i], figure: <Experiment index={i} /> }))}
        />
      ),
    },
    // 11
    {
      title: 'Faculty train on the equipment before they teach on it',
      label: 'Academy',
      ground: 'paper',
      notes: [
        'Faculty development comes first, before students see the lab.',
        'Faculty work through every practical on the equipment they will teach on.',
        'A one-day workshop is the usual first step. The slide near the end comes back to it.',
      ],
      content: (
        <PhotoList
          title="Faculty train on the equipment before they teach on it"
          side="left"
          photo={images.faculty}
          items={[
            { line: 'Faculty development programmes', detail: 'Faculty work through the practicals on the equipment they will teach on.' },
            { line: 'AI and robotics workshops', detail: 'One task in one day, such as programming an arm to move a block.' },
            { line: 'Industry bootcamps', detail: 'A pick-and-place cell, tuned until the part lands in the same spot on every run.' },
            { line: 'Semester courses', detail: 'The same problem over several practicals, one setting changed at a time.' },
            { line: 'Student projects', detail: 'Teams build and test a prototype for a final-year or school project.' },
          ]}
        />
      ),
    },
    // 12
    {
      title: 'Software that shows whether the lab is being used',
      label: 'Platform',
      ground: 'dark',
      notes: [
        'This is the part that keeps a lab in use after the installation team has left.',
        'The department report shows how often each section used the lab. It is the page a head of department opens before a review.',
        'Offer to switch to the live platform after the slides. For a school, say principal in place of head of department.',
      ],
      content: (
        <Product
          title="Software that shows whether the lab is being used"
          modules={['Coursework', 'Lab bookings', 'Hardware monitoring', 'Assessment', 'Department reports']}
          shown={4}
          note="The head of department sees how often each section used the lab this term."
          screen={images.reports}
        />
      ),
    },
    // 13
    {
      title: 'One programme, set up differently for schools and colleges',
      label: 'Where it fits',
      ground: 'paper',
      source: 'NBA Criterion 7, Facilities and Technical Support: 100 of 1,000 marks (SAR, January 2025)',
      notes: [
        'Go to the half that matches the audience.',
        'Schools: the lab is planned to fit the composite skill lab that CBSE already asks for.',
        'Colleges: NBA gives 100 of 1,000 marks to laboratories and technical support. The platform keeps the lab-use records a visiting team asks for.',
      ],
      content: (
        <Columns
          title="One programme, set up differently for schools and colleges"
          columns={[
            {
              photo: images.school,
              heading: 'Schools, Classes 6 to 12',
              lines: ['Robotics kits and edge AI kits', 'Workshops and student projects', 'Runs in the composite skill lab CBSE asks for by August 2027', 'Teachers trained before the first class'],
            },
            {
              photo: images.college,
              heading: 'Colleges and universities',
              lines: ['Robotic arms, kits and lab benches', 'Semester courses, bootcamps and faculty development', 'Final-year projects on industrial equipment', 'Lab-use records for NBA Criterion 7 and department reviews'],
            },
          ]}
        />
      ),
    },
    // 14
    {
      title: 'One lab, a full timetable',
      label: 'Capacity',
      ground: 'surface',
      notes: [
        'This answers the cost question before it is asked. One lab with ten stations gives 450 student places a week.',
        'Change the numbers for their class sizes as you talk. The station calculator on the hardware page does the same sum.',
        'The empty cells are deliberate. A lab needs free slots for projects and repairs.',
      ],
      content: (
        <Capacity
          title="One lab, a full timetable"
          factors={[['10', 'stations'], ['3', 'students'], ['3', 'sessions a day'], ['5', 'days']]}
          result="450"
          resultLine="student places a week from one lab"
          days={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
          times={['09:00', '11:30', '14:00']}
          cells={[
            ['ME Sem 5 A', 'ME Sem 5 B', 'Faculty development', 'CSE AI minor', 'ECE Sem 3 A'],
            ['ECE Sem 3 A', 'CSE AI minor', 'ME Sem 5 A', { text: 'Bootcamp', mark: true }, null],
            ['Project groups', null, 'ECE Sem 3 A', 'ME Sem 5 B', 'Project groups'],
          ]}
          caption="Example timetable for a college lab with 10 stations"
        />
      ),
    },
    // 15
    {
      title: 'From the first call to the first practical in eight weeks',
      label: 'Rollout',
      ground: 'paper',
      notes: [
        'Eight weeks is the plan for a standard lab. Say so early if their room needs civil or electrical work first.',
        'Week six matters most. Faculty and the lab in-charge work through every practical before students arrive.',
        'We stay for the first practicals.',
      ],
      content: (
        <Timeline
          title="From the first call to the first practical in eight weeks"
          total={8}
          unit="Wk"
          steps={[
            { range: 'Weeks 1 to 2', from: 1, to: 2, name: 'Plan', text: 'We visit the room, read your syllabus and size the lab for your largest class.' },
            { range: 'Weeks 3 to 5', from: 3, to: 5, name: 'Install', text: 'Hardware arrives, benches are set up and every station is tested.' },
            { range: 'Week 6', from: 6, to: 6, name: 'Train', text: 'Faculty and the lab in-charge work through every practical.' },
            { range: 'Weeks 7 to 8', from: 7, to: 8, name: 'Run', text: 'The first sections take their first practical, with us in the room.' },
          ]}
        />
      ),
    },
    // 16
    {
      title: 'What each person gets',
      label: 'By role',
      ground: 'surface',
      notes: [
        'Read the line for the most senior person on the call first.',
        'Students leave each practical with a recorded run and a report. They can show both at a placement interview.',
      ],
      content: (
        <Roles
          title="What each person gets"
          roles={[
            { name: 'Students', text: 'A recorded run and a lab report for every practical, to show at placements.' },
            { name: 'Faculty', text: 'The brief, the marking criteria and the reports for each practical in one place.' },
            { name: 'Lab in-charge', text: 'A notice when a group checks in, a station goes offline or a gripper fails.' },
            { name: 'Principal, dean or HoD', text: 'Lab use by week and results by section, for reviews and inspections.' },
          ]}
        />
      ),
    },
    // 17
    {
      title: 'Government schemes that fund teaching labs',
      label: 'Funding',
      ground: 'paper',
      source: 'AICTE scheme documents 2026-27; Atal Innovation Mission; Lok Sabha unstarred question 47, July 2025',
      notes: [
        'Use this when the conversation turns to budget. These are schemes institutions commonly use for labs.',
        'The AICTE IDEA Lab round for 2026-27 closes on 15 January 2027. Update this slide after that date.',
        'We do not file applications. We prepare the equipment list, the lab plan and the costing that a proposal needs.',
        'Never promise that a grant will be approved.',
      ],
      content: (
        <Funding
          title="Government schemes that fund teaching labs"
          rows={[
            { amount: '₹45 lakh', name: 'AICTE IDEA Lab', line: 'Grant towards a ₹90 lakh lab. Proposals for 2026-27 close on 15 January 2027.' },
            { amount: '₹30 lakh', name: 'AICTE MODROBS', line: 'Up to this amount for a project that modernises an existing lab.' },
            { amount: '₹20 lakh', name: 'Atal Tinkering Lab', line: '₹10 lakh to set up the lab and ₹10 lakh to run it over five years.' },
            { amount: '₹6.4 lakh', name: 'Samagra Shiksha ICT lab', line: 'One-time grant for government and aided schools, with up to ₹2.4 lakh a year for five years.' },
          ]}
          note="Each scheme sets its own eligibility. We prepare the equipment list and the lab plan for a proposal."
        />
      ),
    },
    // 18
    {
      title: 'Start with one workshop',
      label: 'First step',
      ground: 'paper',
      notes: [
        'Nobody has to commit to a lab today. The first step is one workshop, for one section, on our equipment.',
        'If that goes well, the next step is a week with their faculty. The lab comes after that.',
      ],
      content: (
        <Stairs
          title="Start with one workshop"
          steps={[
            { duration: '1 day', name: 'A workshop on your campus', text: 'One section, one task, on our equipment.' },
            { duration: '1 week', name: 'A faculty development programme', text: 'Your faculty run the practicals themselves.' },
            { duration: '1 semester', name: 'A lab and a course', text: 'Your own lab, with the software and our support.' },
          ]}
        />
      ),
    },
    // 19
    {
      title: 'See a lab session before you decide',
      ground: 'dark',
      furniture: 'number',
      notes: [
        'Stop talking here and ask for a date.',
        'Offer two options: a workshop on campus, or a one-hour session for faculty on a call.',
        'Send the link to this deck after the call.',
      ],
      content: (
        <Close
          title="See a lab session before you decide"
          line="We will run a practical for your faculty, on your campus or on a call."
          action={{ label: 'Book a Demo', href: '/#demo' }}
          host={host}
        />
      ),
    },
    // 20
    {
      title: 'Sources',
      label: 'Sources',
      ground: 'surface',
      notes: ['Appendix. Open it only if someone asks where a number comes from.'],
      content: <Sources title="Sources" groups={[{ rows: SOURCES }]} />,
    },
    // 21
    {
      title: 'Photographs',
      label: 'Photographs',
      ground: 'surface',
      notes: [
        'Appendix. The photographs are stand-ins from Wikimedia Commons and Pexels. Do not present them as our labs or our students.',
        'Their licences ask for this credit wherever the deck is shown or sent, so keep this slide in any copy or PDF.',
      ],
      content: <Sources title="Photographs" columns={1} groups={[{ rows: PHOTOS }]} />,
    },
  ],
}

export default deck
