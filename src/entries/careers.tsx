import '../index.css'
import '../page.css'
import '../pages/company.css'
import '../pages/careers.css'
import { mount } from '../mount.tsx'
import CareersPage from '../pages/CareersPage.tsx'

// /careers/ (careers/index.html): the shared CSS, the company pages' own, then the page itself.
mount(<CareersPage />)
