export type PageInfo = {
  path: string;
  title: string;
  description: string;
};

// Titles and descriptions of the fixed pages, shared with llms.txt so that both
// always say the same. The home page keeps the default title of Layout.astro.
export const pages = {
  home: {
    path: '/',
    title: 'No som RES!',
    description: 'No som RES!, punk rock en català des de Barcelona. Dos àlbums — «Sou tots uns fills de puta» (2022) i «Les teves merdes» (2023) — notícies, concerts i lletres.',
  },
  posts: {
    path: '/posts',
    title: 'Notícies',
    description: 'Notícies de No som RES!: anuncis, novetats i aniversaris de disc de la banda de punk rock en català de Barcelona.',
  },
  concerts: {
    path: '/concerts',
    title: 'Concerts',
    description: "Concerts de No som RES!, punk rock en català des de Barcelona. Les properes dates i l'historial de concerts des del 2021.",
  },
  music: {
    path: '/music',
    title: 'Música',
    description: "Els discos de No som RES!: «Sou tots uns fills de puta» (2022) i «Les teves merdes» (2023). Punk rock en català, escolta'ls a Spotify i Bandcamp.",
  },
  lyrics: {
    path: '/lyrics',
    title: 'Lletres',
    description: 'Totes les lletres de No som RES!, cançó per cançó, dels àlbums «Sou tots uns fills de puta» (2022) i «Les teves merdes» (2023).',
  },
  premsa: {
    path: '/premsa',
    title: 'Premsa',
    description: 'Premsa sobre No som RES!: ressenyes, entrevistes i aparicions a TV3, El 9 Nou i Enderrock. Punk rock en català des de Barcelona.',
  },
  about: {
    path: '/about',
    title: 'Qui som',
    description: 'No som RES! és una banda de punk rock en català nascuda a Barcelona el 2021. Coneix els membres, la història del grup i els seus dos àlbums.',
  },
} satisfies Record<string, PageInfo>;
