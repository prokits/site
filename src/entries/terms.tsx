import '../index.css'
import '../page.css'
import '../articles/prose.css'
import '../articles/toc.css'
import '../pages/legal.css'
import { mount } from '../mount.tsx'
import LegalPage from '../pages/LegalPage.tsx'
import { terms } from '../legal/terms.tsx'

// /terms/ (terms/index.html): the shared CSS, the article body's type and contents list (the legal text is
// set like an article), the legal pages' own, then the document.
mount(<LegalPage doc={terms} />)
