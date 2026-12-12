// The HTML side of an article's body, run at build time (and by the dev server) on every article:
// code highlighted by Shiki into plain coloured spans (no highlighter reaches the browser), KaTeX's
// MathML trimmed to the bare <math>, a "#" link in each heading, and the kit's placeholder guard kept
// off code.
import { createHighlighter, type Highlighter, type ThemeRegistrationRaw } from 'shiki'
import type { Element, ElementContent, Root, RootContent, Text } from 'hast'

// the part of a VFile a plugin writes to: a message ends up in the build's output (plugin.ts)
type File = { message: (reason: string) => unknown }

// ---------------------------------------------------------------- code
// The ink code block's colours (.taste-skill/plan-articles.md, "Code blocks"). The ground comes from
// the page (var(--p-inv-bg)), so the theme's background is only Shiki's own default.
const INK_THEME: ThemeRegistrationRaw = {
  name: 'prokits-ink',
  type: 'dark',
  colors: { 'editor.background': '#171213', 'editor.foreground': '#f1e9e9' },
  settings: [
    { settings: { foreground: '#f1e9e9' } },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator', 'punctuation.separator', 'punctuation.terminator'], settings: { foreground: '#b9b0b1' } },
    {
      scope: [
        'keyword',
        'storage',
        'storage.type',
        'storage.modifier',
        'keyword.operator.sizeof',
        'keyword.operator.logical.python',
        'keyword.operator.word',
        'keyword.operator.new',
        'keyword.operator.expression',
        'variable.language',
      ],
      settings: { foreground: '#ff7a85' },
    },
    { scope: ['string', 'punctuation.definition.string', 'constant.character.escape', 'string.quoted.other.lt-gt.include'], settings: { foreground: '#e8c9a0' } },
    {
      scope: ['entity.name.function', 'support.function', 'meta.function-call.generic', 'entity.name.function.decorator', 'entity.name.command'],
      settings: { foreground: '#c6d3df' },
    },
    { scope: ['entity.name.type', 'support.type', 'entity.name.class', 'support.class', 'entity.other.inherited-class', 'storage.type.class.python'], settings: { foreground: '#cdd6c6' } },
    {
      scope: [
        'constant.numeric',
        'constant.language',
        'constant.character',
        'support.constant',
        'variable.other.constant',
        'variable.other.enummember',
        'keyword.control.directive',
        'punctuation.definition.directive',
        'entity.name.function.preprocessor',
        'meta.preprocessor.macro entity.name.function',
      ],
      settings: { foreground: '#f2b8a2' },
    },
    { scope: ['comment', 'punctuation.definition.comment', 'string.quoted.docstring'], settings: { foreground: '#8f8687', fontStyle: '' } },
  ],
}

// The languages the guide names, and what a fence may call them. Anything else is shown as plain text,
// with a warning in the build's output.
const LANGS = ['c', 'cpp', 'python', 'bash'] as const
const ALIASES: Record<string, string> = { c: 'c', h: 'c', cpp: 'cpp', 'c++': 'cpp', python: 'python', py: 'python', bash: 'bash', sh: 'bash', shell: 'bash', text: 'text', txt: 'text', plaintext: 'text' }

let highlighter: Promise<Highlighter> | undefined
const getHighlighter = () => (highlighter ??= createHighlighter({ themes: [INK_THEME], langs: [...LANGS] }))

// `title="encoder.c" {4-6}`: the file name, and the lines to mark (1-based, ranges and lists).
export function parseMeta(meta: string): { title?: string; marked: Set<number> } {
  const title = /\btitle=(?:"([^"]*)"|'([^']*)')/.exec(meta)
  const marked = new Set<number>()
  const ranges = /\{([\d\s,-]+)\}/.exec(meta)
  if (ranges) {
    for (const part of ranges[1].split(',')) {
      const [a, b] = part.split('-').map((n) => parseInt(n, 10))
      if (Number.isNaN(a)) continue
      for (let i = a; i <= (Number.isNaN(b) || b === undefined ? a : b); i++) marked.add(i)
    }
  }
  return { title: title ? (title[1] ?? title[2]) : undefined, marked }
}

const textOf = (node: ElementContent | RootContent): string =>
  node.type === 'text' ? node.value : 'children' in node ? node.children.map(textOf).join('') : ''

const isElement = (node: RootContent | ElementContent, tag?: string): node is Element =>
  node.type === 'element' && (tag === undefined || node.tagName === tag)

const classes = (el: Element): string[] => {
  const c: unknown = el.properties.className
  return Array.isArray(c) ? c.map(String) : typeof c === 'string' ? c.split(/\s+/) : []
}

// <pre><code class="language-c">..</code></pre> -> <pre data-lang data-title><code><span class="line">..
// src/articles/CodeBlock.tsx draws the head row and the copy button around it.
export function rehypeCode() {
  return async (tree: Root, file: File) => {
    const hl = await getHighlighter()
    const swap = (parent: Root | Element) => {
      parent.children.forEach((node, i) => {
        if (!isElement(node)) return
        const code = node.tagName === 'pre' ? node.children.find((c): c is Element => isElement(c, 'code')) : undefined
        if (!code) return swap(node)
        const given = classes(code).find((c) => c.startsWith('language-'))?.slice('language-'.length) ?? 'text'
        const lang = ALIASES[given.toLowerCase()] ?? 'text'
        if (!(given.toLowerCase() in ALIASES)) file.message(`a code block in "${given}" is shown as plain text: name one of c, cpp, python, bash, text`)
        const { title, marked } = parseMeta(String((code.data as { meta?: string } | undefined)?.meta ?? ''))
        const source = textOf(code).replace(/\n$/, '')
        const out = hl.codeToHast(source, {
          lang,
          theme: 'prokits-ink',
          transformers: [
            {
              line(line, n) {
                if (marked.has(n)) this.addClassToHast(line, 'line--mark')
              },
            },
          ],
        })
        const pre = out.children.find((c): c is Element => isElement(c, 'pre'))
        const shikiCode = pre?.children.find((c): c is Element => isElement(c, 'code'))
        if (!pre || !shikiCode) return
        // the page draws the ground and the type; Shiki's inline background and tabindex go
        parent.children[i] = {
          type: 'element',
          tagName: 'pre',
          properties: { dataLang: given, ...(title ? { dataTitle: title } : {}) },
          children: [{ type: 'element', tagName: 'code', properties: {}, children: shikiCode.children }],
        }
      })
    }
    swap(tree)
  }
}

// ---------------------------------------------------------------- maths
// KaTeX's MathML output, trimmed: the <math> alone (no .katex wrapper spans, no TeX annotation), and a
// display formula in a div.math-display of its own, which the page indents and lets scroll sideways.
export function rehypeMathTidy() {
  const tidyMath = (math: Element): Element => {
    const unwrap = (nodes: ElementContent[]): ElementContent[] =>
      nodes.flatMap((n) => {
        if (!isElement(n)) return [n]
        if (n.tagName === 'annotation' || n.tagName === 'annotation-xml') return []
        if (n.tagName === 'semantics') return unwrap(n.children).slice(0, 1)
        return [{ ...n, children: unwrap(n.children) }]
      })
    return { ...math, children: unwrap(math.children) }
  }
  const findMath = (el: Element): Element | undefined => {
    for (const c of el.children) {
      if (!isElement(c)) continue
      if (c.tagName === 'math') return c
      const found = findMath(c)
      if (found) return found
    }
  }
  return (tree: Root) => {
    const walk = (parent: Root | Element) => {
      parent.children.forEach((node, i) => {
        if (!isElement(node)) return
        const cls = classes(node)
        if (node.tagName === 'span' && (cls.includes('katex-display') || cls.includes('katex'))) {
          const math = findMath(node)
          if (!math) return
          const tidy = tidyMath(math)
          // with output: 'mathml' KaTeX writes display maths as span.katex > math[display=block], with no
          // span.katex-display around it
          parent.children[i] = cls.includes('katex-display') || math.properties.display === 'block'
            ? { type: 'element', tagName: 'div', properties: { className: ['math-display'] }, children: [tidy] }
            : tidy
          return
        }
        walk(node)
      })
    }
    walk(tree)
  }
}

// ---------------------------------------------------------------- headings
// A muted "#" before each h2 and h3, a link to the heading itself (shown on hover from 1024 up). The
// contents list is the keyboard's way to a section, so the "#" stays out of the tab order and the
// accessibility tree.
export function rehypeHeadingLinks() {
  return (tree: Root) => {
    const walk = (parent: Root | Element) => {
      for (const node of parent.children) {
        if (!isElement(node)) continue
        if ((node.tagName === 'h2' || node.tagName === 'h3') && typeof node.properties.id === 'string') {
          node.children.unshift({
            type: 'element',
            tagName: 'a',
            properties: { className: ['h-anchor'], href: `#${node.properties.id}`, ariaHidden: 'true', tabIndex: -1 },
            children: [{ type: 'text', value: '#' }],
          })
          continue
        }
        walk(node)
      }
    }
    walk(tree)
  }
}

// ---------------------------------------------------------------- the kit's placeholder guard
// public/assets/system.js outlines in red any text node that looks like a forgotten placeholder: a
// "[bracketed]" run, "(sample ...)", "placeholder", an .example address. In code that is ordinary
// (buf[16], x[0], "[ok]"), so inside <pre> and <code> a text node that would trip it is split in two
// at the match, the second half in a <span>: no single node matches, the text reads and copies the
// same. Running text is left alone, so a real placeholder in a sentence is still caught.
// (The pattern is the kit's PLACEHOLDER, copied from system.js.)
const PLACEHOLDER =
  /\[[^\]\n]{1,60}\]|\((?:sample|placeholder|example)[^)]{0,30}\)|\bsample (?:figure|price|name|quote|number|photo|page)s?\b|\bplaceholder\b|\bnames and figures\b|\b(?:are|is) (?:examples?|illustrative|invented)\b|\bfor illustration\b|\b(?:made|drawn|rendered) in code\b|\bphotographs? (?:follow|to follow|coming)\b|\bto be replaced\b|[\w.+-]+@[\w-]+\.example\b|\bwww\.[\w-]+\.example\b/i

function splitText(node: Text): ElementContent[] {
  const m = PLACEHOLDER.exec(node.value)
  if (!m) return [node]
  // split inside the match (after its first character), so neither half holds the whole of it
  const at = m.index + Math.max(1, Math.floor(m[0].length / 2))
  const head: Text = { type: 'text', value: node.value.slice(0, at) }
  const tail: Element = { type: 'element', tagName: 'span', properties: {}, children: splitText({ type: 'text', value: node.value.slice(at) }) }
  return [...splitText(head), tail]
}

export function rehypeGuardSafe() {
  return (tree: Root) => {
    const walk = (parent: Root | Element, inCode: boolean) => {
      parent.children = (parent.children as ElementContent[]).flatMap((node) => {
        if (node.type === 'text') return inCode ? splitText(node) : [node]
        if (isElement(node)) walk(node, inCode || node.tagName === 'pre' || node.tagName === 'code')
        return [node]
      }) as typeof parent.children
    }
    walk(tree, false)
  }
}
