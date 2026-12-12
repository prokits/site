import '../index.css'
import '../page.css'
import '../pages/platform.css'
import { mount } from '../mount.tsx'
import PlatformPage from '../pages/PlatformPage.tsx'

// /platform/ (platform/index.html): the shared CSS first (Tailwind's theme for the mocks, then the
// site's page CSS), then this page's own, then the page itself.
mount(<PlatformPage />)
