export type SocialPost = {
  id: string
  src: string
  order: number
}

// Same fixed order and original assets as Vynuro's social gallery.

export const socialPosts: SocialPost[] = [
  {
    id: "post-01",

    src: "/images/social/post-01.webp",

    order: 0,
  },

  {
    id: "post-08",

    src: "/images/social/post-08.webp",

    order: 1,
  },

  {
    id: "post-15",

    src: "/images/social/post-15.webp",

    order: 2,
  },

  {
    id: "post-22",

    src: "/images/social/post-22.webp",

    order: 3,
  },

  {
    id: "post-29",

    src: "/images/social/post-29.webp",

    order: 4,
  },

  {
    id: "post-36",

    src: "/images/social/post-36.webp",

    order: 5,
  },

  {
    id: "post-43",

    src: "/images/social/post-43.webp",

    order: 6,
  },

  {
    id: "post-06",

    src: "/images/social/post-06.webp",

    order: 7,
  },

  {
    id: "post-13",

    src: "/images/social/post-13.webp",

    order: 8,
  },

  {
    id: "post-20",

    src: "/images/social/post-20.webp",

    order: 9,
  },

  {
    id: "post-27",

    src: "/images/social/post-27.webp",

    order: 10,
  },

  {
    id: "post-34",

    src: "/images/social/post-34.webp",

    order: 11,
  },

  {
    id: "post-41",

    src: "/images/social/post-41.webp",

    order: 12,
  },

  {
    id: "post-04",

    src: "/images/social/post-04.webp",

    order: 13,
  },

  {
    id: "post-11",

    src: "/images/social/post-11.webp",

    order: 14,
  },

  {
    id: "post-18",

    src: "/images/social/post-18.webp",

    order: 15,
  },

  {
    id: "post-25",

    src: "/images/social/post-25.webp",

    order: 16,
  },

  {
    id: "post-32",

    src: "/images/social/post-32.webp",

    order: 17,
  },

  {
    id: "post-39",

    src: "/images/social/post-39.webp",

    order: 18,
  },

  {
    id: "post-02",

    src: "/images/social/post-02.webp",

    order: 19,
  },

  {
    id: "post-09",

    src: "/images/social/post-09.webp",

    order: 20,
  },

  {
    id: "post-16",

    src: "/images/social/post-16.webp",

    order: 21,
  },

  {
    id: "post-23",

    src: "/images/social/post-23.webp",

    order: 22,
  },

  {
    id: "post-30",

    src: "/images/social/post-30.webp",

    order: 23,
  },

  {
    id: "post-37",

    src: "/images/social/post-37.webp",

    order: 24,
  },

  {
    id: "post-44",

    src: "/images/social/post-44.webp",

    order: 25,
  },

  {
    id: "post-07",

    src: "/images/social/post-07.webp",

    order: 26,
  },

  {
    id: "post-14",

    src: "/images/social/post-14.webp",

    order: 27,
  },

  {
    id: "post-21",

    src: "/images/social/post-21.webp",

    order: 28,
  },

  {
    id: "post-28",

    src: "/images/social/post-28.webp",

    order: 29,
  },

  {
    id: "post-35",

    src: "/images/social/post-35.webp",

    order: 30,
  },

  {
    id: "post-42",

    src: "/images/social/post-42.webp",

    order: 31,
  },

  {
    id: "post-05",

    src: "/images/social/post-05.webp",

    order: 32,
  },

  {
    id: "post-12",

    src: "/images/social/post-12.webp",

    order: 33,
  },

  {
    id: "post-19",

    src: "/images/social/post-19.webp",

    order: 34,
  },

  {
    id: "post-26",

    src: "/images/social/post-26.webp",

    order: 35,
  },

  {
    id: "post-33",

    src: "/images/social/post-33.webp",

    order: 36,
  },

  {
    id: "post-40",

    src: "/images/social/post-40.webp",

    order: 37,
  },

  {
    id: "post-03",

    src: "/images/social/post-03.webp",

    order: 38,
  },

  {
    id: "post-10",

    src: "/images/social/post-10.webp",

    order: 39,
  },

  {
    id: "post-17",

    src: "/images/social/post-17.webp",

    order: 40,
  },

  {
    id: "post-24",

    src: "/images/social/post-24.webp",

    order: 41,
  },

  {
    id: "post-31",

    src: "/images/social/post-31.webp",

    order: 42,
  },

  {
    id: "post-38",

    src: "/images/social/post-38.webp",

    order: 43,
  },
]

export function socialRows(count: number): SocialPost[][] {
  const rows: SocialPost[][] = Array.from({ length: count }, () => [])

  socialPosts.forEach((post, i) => rows[i % count].push(post))

  return rows
}
