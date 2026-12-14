import '../index.css'
import '../page.css'
import '../opener.css'
import '../pages/academy.css'
import { mount } from '../mount.tsx'
import AcademyPage from '../pages/AcademyPage.tsx'

// /academy/ (academy/index.html): the shared CSS first (Tailwind's theme for the mocks, then the
// site's page CSS), then this page's own, then the page itself.
mount(<AcademyPage />)
