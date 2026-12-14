import './index.css'
import './page.css'
import './home.css'
import './opener.css'
import { mount } from './mount.tsx'
import Page from './Page.tsx'

// The home page (index.html). The three inner pages have their own entries in src/entries/.
mount(<Page />)
