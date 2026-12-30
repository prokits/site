// Reads content/articles/: one article per folder that holds an index.mdx (so _lib/ and a folder with
// only figures are never articles). For each: the front matter, checked against the guide
// (content/articles/README.md), and what the body gives (the reading time and the "On this page"
// list). The result is the index's data and every page's "More articles"; no body leaves here.
import fs from 'node:fs'
import path from 'node:path'
import { createProcessor } from '@mdx-js/mdx'
import { parse as parseYaml } from 'yaml'
import type { Root as MdastRoot, Yaml } from 'mdast'
import { TAGS, WORDS_PER_MINUTE, sortArticles, type ArticleMeta, type Tag } from '../../src/articles/meta.ts'
import { bodyWarnings, countWords, headingIds, syntaxPlugins } from './markdown.ts'

export const CONTENT_DIR = 'content/articles'

export type Problem = { file: string; message: string }
export type Scan = {
  // sorted, as the index lists them; drafts only when the scan was asked for them (the dev server)
  articles: ArticleMeta[]
  errors: Problem[]
  warnings: Problem[]
}

const FIELDS = ['title', 'description', 'date', 'author', 'tag', 'cover', 'coverAlt', 'featured', 'draft']
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const parser = createProcessor({ remarkPlugins: syntaxPlugins })

// A smaller copy of a cover: (/media/articles/x-cover.webp, 960) -> /media/articles/x-cover-960.webp
const sizedOf = (cover: string, width: number) => cover.replace(/(\.[a-z0-9]+)$/i, `-${width}$1`)

export function readArticle(
  root: string,
  slug: string,
  problems: { errors: Problem[]; warnings: Problem[] },
  { drafts }: { drafts: boolean },
): ArticleMeta | null {
  const rel = `${CONTENT_DIR}/${slug}/index.mdx`
  const file = path.join(root, rel)
  const source = fs.readFileSync(file, 'utf8')
  // a draft is left out of the build, so what is still wrong with it is a warning there, not a failure
  const quiet = !drafts && /^---\r?\n[\s\S]*?^draft:\s*true\s*$[\s\S]*?^---/m.test(source)
  const warn = (message: string) => problems.warnings.push({ file: rel, message })
  const error = (message: string) => (quiet ? warn(message) : problems.errors.push({ file: rel, message }))

  if (!SLUG.test(slug)) {
    error(`the folder's name is the address, so it takes lower-case letters, digits and hyphens only ("${slug}")`)
    return null
  }

  let tree: MdastRoot
  try {
    tree = parser.parse({ path: file, value: source }) as MdastRoot
  } catch (e) {
    error(`the file does not parse as MDX: ${(e as Error).message}`)
    return null
  }

  const yamlNode = tree.children.find((n): n is Yaml => n.type === 'yaml')
  if (!yamlNode) {
    error('no front matter: the file starts with a --- block (content/articles/README.md, "The top of the file")')
    return null
  }
  let fm: Record<string, unknown>
  try {
    const parsed: unknown = parseYaml(yamlNode.value)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('it is not a list of fields')
    fm = parsed as Record<string, unknown>
  } catch (e) {
    error(`the front matter does not read: ${(e as Error).message}`)
    return null
  }

  for (const key of Object.keys(fm)) if (!FIELDS.includes(key)) warn(`unknown field "${key}" in the front matter (it is ignored)`)

  const str = (key: string): string => {
    const v = fm[key]
    if (typeof v === 'string' && v.trim()) return v.trim()
    error(`"${key}" is missing or empty`)
    return ''
  }
  const bool = (key: string): boolean => {
    const v = fm[key]
    if (v === undefined || v === null) return false
    if (typeof v === 'boolean') return v
    error(`"${key}" is true or false`)
    return false
  }

  const title = str('title')
  const description = str('description')
  const author = str('author')
  const cover = str('cover')
  const coverAlt = str('coverAlt')
  const featured = bool('featured')
  const draft = bool('draft')

  // YAML reads 2026-12-12 as text (the yaml package's core schema), or as a Date if written so
  const rawDate = fm.date instanceof Date ? fm.date.toISOString().slice(0, 10) : typeof fm.date === 'string' ? fm.date.trim() : ''
  const date = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) && !Number.isNaN(Date.parse(rawDate)) ? rawDate : ''
  if (!date) error(`"date" is a day written YYYY-MM-DD (2026-12-12)`)

  const tag = str('tag')
  if (tag && !(TAGS as readonly string[]).includes(tag)) error(`"tag" is one of the seven subject areas: ${TAGS.join(', ')} (it was "${tag}")`)

  if (title.length > 60) warn(`the title is ${title.length} characters; the guide asks for 60 at most`)
  if (description.length > 160) warn(`the description is ${description.length} characters; the guide asks for 160 at most`)

  // the pages show the WebP copies scripts/optimise-media.sh writes beside the cover; the share image
  // and the JSON-LD get the cover as written
  let shown = cover
  let cover640: string | undefined
  let cover960 = cover
  if (cover) {
    const inPublic = (file: string) => fs.existsSync(path.join(root, 'public', file))
    if (!cover.startsWith('/')) error(`"cover" is a path from the site's root, such as /media/articles/${slug}-cover.jpg`)
    else if (!inPublic(cover)) error(`the cover ${cover} is not in public/`)
    else {
      const webp = cover.replace(/\.[a-z0-9]+$/i, '.webp')
      if (inPublic(webp)) shown = webp
      else warn(`no ${webp} beside the cover: run sh scripts/optimise-media.sh, or the pages load the full ${cover}`)
      cover960 = shown
      const thumb = sizedOf(shown, 640)
      if (inPublic(thumb)) cover640 = thumb
      const small = sizedOf(shown, 960)
      if (inPublic(small)) cover960 = small
      else warn(`no ${small} beside the cover: the index's rows and phones load the full ${shown} instead`)
    }
  }

  for (const message of bodyWarnings(tree)) warn(message)
  const toc = headingIds(tree)
  const minutes = Math.max(1, Math.ceil(countWords(tree) / WORDS_PER_MINUTE))

  return { slug, title, description, date, author, tag: tag as Tag, cover: shown, cover640, cover960, share: cover, coverAlt, featured, draft, minutes, toc }
}

// The slugs of every folder that holds an article, whether or not it reads.
export function articleSlugs(root: string): string[] {
  const dir = path.join(root, CONTENT_DIR)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'index.mdx')))
    .map((d) => d.name)
    .sort()
}

export function scanArticles(root: string, { drafts }: { drafts: boolean }): Scan {
  const problems = { errors: [] as Problem[], warnings: [] as Problem[] }
  const list: ArticleMeta[] = []
  for (const slug of articleSlugs(root)) {
    const before = problems.errors.length
    const meta = readArticle(root, slug, problems, { drafts })
    if (meta && problems.errors.length === before && (drafts || !meta.draft)) list.push(meta)
  }
  return { articles: sortArticles(list), ...problems }
}
