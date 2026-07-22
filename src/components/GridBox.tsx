import type { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "@quartz-community/types"

function slugify(v: string): string {
  return v.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
}

export default (() => {
  const GridBox: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
    if (fileData.slug !== "index") return null

const sourceNotes = allFiles.filter((f) => Boolean(f.frontmatter?.type))
    const kinds = Array.from(new Set(sourceNotes.map((f) => String(f.frontmatter?.kind ?? "")).filter(Boolean))).sort()
    const modes = Array.from(new Set(sourceNotes.map((f) => String(f.frontmatter?.mode ?? "")).filter(Boolean))).sort()

    if (kinds.length === 0 || modes.length === 0) return null

    const countFor = (kind: string, mode: string) =>
      sourceNotes.filter((f) => f.frontmatter?.kind === kind && f.frontmatter?.mode === mode).length

    return (
      <div class="grid-box mark-box">
        <p class="section-label">Browse by Category</p>
        <table class="index-grid">
          <tr>
            <th></th>
            {modes.map((m, i) => (
              <th key={i}><a href={`./mode/${slugify(m)}`} style="color:inherit;">{m}</a></th>
            ))}
          </tr>
          {kinds.map((k, ki) => (
            <tr key={ki}>
              <th style="text-align:left;"><a href={`./kind/${slugify(k)}`} style="color:inherit;">{k}</a></th>
              {modes.map((m, mi) => {
                const n = countFor(k, m)
                return (
                  <td key={mi}>
                    {n > 0 ? <a href={`./grid/${slugify(k)}--${slugify(m)}`}>{n}</a> : "—"}
                  </td>
                )
              })}
            </tr>
          ))}
        </table>
      </div>
    )
  }
  return GridBox
}) satisfies QuartzComponentConstructor