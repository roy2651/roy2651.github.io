import { createContentLoader } from 'vitepress'

export default createContentLoader('{articles,examples,notes,threejs}/**/*.md', {
  transform(pages) {
    return pages.map(({ url, frontmatter }) => {
      const { title = url.split('/').pop().replace(/\.html$/, ''), category = '杂记', tag = category, pick } = frontmatter
      const date = frontmatter.date instanceof Date
        ? frontmatter.date.toISOString().slice(0, 10)
        : String(frontmatter.date ?? '')
      return { url, title, date, category, tag, pick }
    }).sort((a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url))
  },
})
