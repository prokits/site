import '../index.css'
import '../page.css'
import '../opener.css'
import '../pages/hardware.css'
import { mount } from '../mount.tsx'
import HardwarePage from '../pages/HardwarePage.tsx'

// /hardware/ (hardware/index.html): the shared CSS first (Tailwind's theme for the mocks, then the
// site's page CSS), then this page's own, then the page itself.
mount(<HardwarePage />)
