// The Markdown side of an article, shared by the scan (scan.ts: the index's data) and the compile
// (plugin.ts: the page's body), so both read an article the same way: the same syntax, the same
// heading ids, the same "On this page" list.
import GithubSlugger from 'github-slugger'
import { toString } from 'mdast-util-to-string'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import type { Heading, Root as MdastRoot } from 'mdast'
import type { Node, Parent } from 'unist'
import type { TocEntry } from '../../src/articles/meta.ts'

// The syntax an article may use (content/articles/README.md): front matter, GitHub tables and LaTeX
// maths, on top of MDX itself.
export const syntaxPlugins = [remarkFrontmatter, remarkGfm, remarkMath]

// Ids the article page already uses outside the body: a heading never takes one of them ("Contact"
// becomes #contact-1), so a link to it lands on the heading and not on the footer.
const RESERVED_IDS = ['top', 'contact', 'close-h', 'toc', 'toc-h', 'more', 'more-h']

// Gives every heading of the body an id from its words (GitHub's rule: "UART vs SPI" -> uart-vs-spi,
// a repeat gets -1), stored where remark-rehype puts it on the <h2>, and returns the `##` list.
export function headingIds(tree: MdastRoot): TocEntry[] {
  const slugger = new GithubSlugger()
  for (const id of RESERVED_IDS) slugger.slug(id)
  const toc: TocEntry[] = []
  const walk = (node: Node) => {
    if (node.type === 'heading') {
      const h = node as Heading
      const text = toString(h).replace(/\s+/g, ' ').trim()
      const id = slugger.slug(text)
      h.data = { ...h.data, hProperties: { ...h.data?.hProperties, id } }
      if (h.depth === 2) toc.push({ id, text })
      return
    }
    if ('children' in node) for (const child of (node as Parent).children) walk(child)
  }
  walk(tree)
  return toc
}

export function remarkHeadingIds() {
  return (tree: MdastRoot) => {
    headingIds(tree)
  }
}

// The words a reader reads: running text, headings, lists, tables, quotes and callouts, an inline
// formula as one word. Not counted: code blocks, display maths, figures (their drawing and caption),
// the front matter and the imports.
export function countWords(tree: MdastRoot): number {
  let words = 0
  const count = (s: string) => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’.\-_/]*/gu) || []).length
  const walk = (node: Node) => {
    switch (node.type) {
      case 'code':
      case 'math':
      case 'yaml':
      case 'mdxjsEsm':
      case 'mdxFlowExpression':
      case 'mdxTextExpression':
        return
      case 'inlineMath':
        words += 1
        return
      case 'text':
      case 'inlineCode':
        words += count((node as Node & { value: string }).value)
        return
      case 'mdxJsxFlowElement':
      case 'mdxJsxTextElement':
        if ((node as Node & { name?: string | null }).name === 'Figure') return
    }
    if ('children' in node) for (const child of (node as Parent).children) walk(child)
  }
  walk(tree)
  return words
}

// What the guide asks of the body, said once in the build's output instead of failing it: no `#`
// (the title is the page's only h1) and nothing deeper than `###`.
export function bodyWarnings(tree: MdastRoot): string[] {
  const out: string[] = []
  const walk = (node: Node) => {
    if (node.type === 'heading') {
      const h = node as Heading
      const where = h.position ? ` (line ${h.position.start.line})` : ''
      if (h.depth === 1) out.push(`a "#" heading${where}: the title is the page's only h1, so the body starts its sections at "##"`)
      if (h.depth > 3) out.push(`a heading deeper than "###"${where}`)
    }
    if ('children' in node) for (const child of (node as Parent).children) walk(child)
  }
  walk(tree)
  return out
}
