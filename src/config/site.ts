export const siteConfig = {
  name: 'Soy Mestiza',
  tagline: 'Vinos de altura del corazón de Cuyo.',
  description:
    'Vinos de altura de Calingasta, San Juan. Nacidos del universo flamenco, árabe y folclórico de la obra ganadora del Carlos de Oro "Como el vino, Soy Mestiza".',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://soymestiza.com.ar',
  social: {
    instagram: 'https://instagram.com/mestizaobra.oficial',
    instagramObra: 'https://instagram.com/mestizaobra.oficial',
    instagramVinos: 'https://instagram.com/vinos.soymestiza',
    instagramMariana: 'https://instagram.com/marianaclemensooficial',
    facebook: 'https://www.facebook.com/share/1CafHyQR7F/',
    youtube: 'https://www.youtube.com/channel/UC_OBNE300BhaCwA_DkKxUlQ',
  },
  contact: {
    email: 'hola@soymestiza.com.ar',
  },
  legal: {
    minAge: 18,
    alcoholWarning: 'Beber con moderación. Prohibida su venta a menores de 18 años.',
    drinkResponsibly: 'Bebé con moderación.',
  },
  brand: {
    origin: 'Calingasta, San Juan, Argentina',
    winery: 'Mendoza, Argentina',
    altitudeMeters: 1400,
    award: 'Carlos de Oro · Villa Carlos Paz',
  },
} as const;
