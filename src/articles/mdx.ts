import type { MDXComponents } from 'mdx/types'
import { Callout, Figure, ProseImage, ProseLink, Table } from './blocks.tsx'
import { CodeBlock } from './CodeBlock.tsx'

// What an article's MDX is drawn with (src/pages/ArticlePage.tsx passes it to the body). <Figure> and
// <Callout> are here, so an article uses them without an import (content/articles/README.md); the rest
// replace the plain elements Markdown makes: a code block gets its frame and copy button, a table its
// scrolling frame, a link its class.
export const mdxComponents: MDXComponents = {
  Figure,
  Callout,
  pre: CodeBlock,
  table: Table,
  a: ProseLink,
  img: ProseImage,
}
