// Types for what scripts/articles/plugin.ts makes at build time. A script (no top-level import), so
// these declarations are global to the project.

/// <reference types="mdx" />

// Every article's front matter and what its body gives, sorted as the index lists them (drafts only
// in `pnpm dev`).
declare module 'virtual:articles' {
  import type { ArticleMeta } from '@/articles/meta.ts'
  export const articles: ArticleMeta[]
}

// One loader a slug: the article's compiled body, its own chunk.
declare module 'virtual:article-loaders' {
  import type { MDXContent } from 'mdx/types'
  export const loaders: Record<string, (() => Promise<{ default: MDXContent }>) | undefined>
}
