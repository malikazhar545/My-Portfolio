export type SocialPost = {
  id: string
  src: string
  /** Position in the original filename order — used to detect same-batch work. */
  order: number
}

/**
 * Real client social media designs, imported straight from /src/imports/social.
 * Adding or removing a file in that folder updates every showcase automatically.
 */
const modules = import.meta.glob<string>('../imports/social/*.{jpeg,jpg,png,webp}', {
  eager: true,
  import: 'default',
})

const ordered: SocialPost[] = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src], order) => ({
    id: path.split('/').pop()!.replace(/\.\w+$/, ''),
    src,
    order,
  }))

/**
 * Designs arrive grouped by client — files captured together sit next to each
 * other — so a straight listing shows near-identical work side by side. Shuffle
 * on load, then push apart any neighbours that came from the same batch.
 */
function scatter(posts: SocialPost[]): SocialPost[] {
  const out = [...posts]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }

  const sameBatch = (a: SocialPost, b: SocialPost) => Math.abs(a.order - b.order) <= 2

  // A single sweep can strand a clash near the end, so repeat until clean.
  for (let pass = 0; pass < 6; pass++) {
    let clashes = 0
    for (let i = 1; i < out.length; i++) {
      if (!sameBatch(out[i - 1], out[i])) continue
      clashes++
      // Any slot where swapping separates this pair without creating another.
      const swap = out.findIndex(
        (candidate, k) =>
          k !== i &&
          k !== i - 1 &&
          !sameBatch(out[i - 1], candidate) &&
          (k === 0 || !sameBatch(out[k - 1], out[i])) &&
          (k === out.length - 1 || !sameBatch(out[i], out[k + 1])),
      )
      if (swap >= 0) [out[i], out[swap]] = [out[swap], out[i]]
    }
    if (clashes === 0) break
  }
  return out
}

/** Shuffled once per load, so every view shares the same running order. */
export const socialPosts: SocialPost[] = scatter(ordered)

/** Split into N interleaved rows so each marquee row shows different work. */
export function socialRows(count: number): SocialPost[][] {
  const rows: SocialPost[][] = Array.from({ length: count }, () => [])
  socialPosts.forEach((post, i) => rows[i % count].push(post))
  return rows
}
