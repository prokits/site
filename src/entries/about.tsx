import '../index.css'
import '../page.css'
import '../opener.css'
import '../pages/company.css'
import '../pages/about.css'
import { mount } from '../mount.tsx'
import AboutPage from '../pages/AboutPage.tsx'

// /about/ (about/index.html): the shared CSS, the opener Home, Hardware and Academy share, the company
// pages' own, then the page itself.
mount(<AboutPage />)
