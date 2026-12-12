import '../index.css'
import '../page.css'
import '../pages/articles.css'
import { mount } from '../mount.tsx'
import ArticlesPage from '../pages/ArticlesPage.tsx'

// /articles/ (articles/index.html): the shared CSS first (Tailwind's theme for the mocks, then the
// site's page CSS), then the article pages' own, then the index. It imports the list of articles
// (virtual:articles), never a body.
mount(<ArticlesPage />)
