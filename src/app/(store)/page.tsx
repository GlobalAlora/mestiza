import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { siteConfig } from '@/config/site';
import { buildMetadata, websiteJsonLd, organizationJsonLd } from '@/lib/seo';
import { getFeaturedWines, getFeaturedRegionales } from '@/features/catalog/queries/get-products';
import { ProductCard } from '@/features/catalog/components/product-card';
import { Reveal } from '@/components/ui/reveal';
import { getContentMap, c } from '@/lib/content';

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: '/',
});

export default async function HomePage() {
  const [wines, regionales, content] = await Promise.all([
    getFeaturedWines(3),
    getFeaturedRegionales(3),
    getContentMap(),
  ]);

  const obraBodyDefault = `"Soy Mestiza" es una superproducción teatral y musical ideada y protagonizada por Mariana Clemensó. La obra entrelaza una potente narrativa teatral con una propuesta de fusión que integra el folclore y tango argentino, el flamenco y la música árabe. Con más de 20 artistas y músicos en vivo, es el fenómeno definitivo de la temporada teatral.`;
  const obraImageUrl = c(content, 'home.obra_image_url', '');
  const quote2 = c(content, 'home.quote2_text', '');
  const videoUrl = c(content, 'home.video_url', '/videos/soy-mestiza-presentacion-h264.mp4');
  const certificateSrc = c(
    content,
    'home.certificate_image_url',
    '/images/mariana/certificado-nominacion-martin-fierro-latino.png',
  );
  const hasObraImage = obraImageUrl.startsWith('http');

  return (
    <>
      <Script
        id="ld-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />
      <Script
        id="ld-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
      />

      {/* Hero — foto Mariana + texto de la obra */}
      <section
        className="grid min-h-[90svh] grid-cols-1 overflow-hidden lg:grid-cols-2"
        aria-labelledby="hero-heading"
      >
        {/* Foto */}
        <div className="relative min-h-[55vw] lg:min-h-0">
          <Image
            src="/images/mariana/hero-reloj-alado.png"
            alt="Mariana Clemensó — Soy Mestiza"
            fill
            className="object-cover object-top"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Texto — fondo oscuro teatral */}
        <div className="bg-primary flex flex-col justify-center px-8 py-16 lg:px-16 xl:px-20">
          <p className="animate-hero-in mb-5 font-serif text-sm text-white/60 italic [animation-delay:0s]">
            {c(content, 'home.hero_presenter', 'Mariana Clemensó presenta')}
          </p>

          <h1
            id="hero-heading"
            className="animate-hero-soy font-serif leading-none [animation-delay:0.2s]"
          >
            <span className="block text-[1.4rem] font-light tracking-[0.08em] text-white/60 italic md:text-[1.8rem]">
              Soy
            </span>
            <span className="block text-[5rem] tracking-[-0.03em] text-white md:text-[7rem] lg:text-[8rem]">
              Mestiza
            </span>
          </h1>

          <p className="animate-hero-in mt-1 mb-8 text-xs font-medium tracking-[0.35em] text-white/50 uppercase [animation-delay:0.4s]">
            {c(content, 'home.hero_subtitle', 'Evolución')}
          </p>

          <p className="animate-hero-in mb-8 max-w-md text-base leading-relaxed text-white/70 [animation-delay:0.6s]">
            {c(
              content,
              'home.hero_tagline',
              'Una superproducción teatral y musical que fusiona folclore, tango, flamenco y música árabe. El fenómeno definitivo de la temporada.',
            )}
          </p>

          {/* Award — credencial con acento dorado */}
          <div className="animate-hero-in mb-10 self-start [animation-delay:0.8s]">
            <div className="border-l-2 border-amber-400/60 pl-4">
              <p className="mb-1 text-[9px] font-medium tracking-[0.3em] text-amber-400/70 uppercase">
                Premio
              </p>
              <p className="font-serif text-sm leading-tight font-semibold text-white">
                {c(content, 'home.award_hero_title', 'Carlos de Oro 2026')}
              </p>
              <p className="mt-0.5 text-[10px] tracking-[0.15em] text-white/50 uppercase">
                {c(content, 'home.award_hero_detail', 'Villa Carlos Paz')}
              </p>
            </div>
          </div>

          <div className="animate-hero-in flex flex-wrap gap-3 [animation-delay:1s]">
            <Link
              href="/tienda"
              className="text-primary inline-block bg-white px-8 py-3 text-xs font-semibold tracking-[0.12em] uppercase transition-opacity hover:opacity-85"
            >
              {c(content, 'home.hero_cta', 'Ver la tienda')}
            </Link>
            <Link
              href="/historia"
              className="inline-block border border-white/40 px-8 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-all hover:bg-white/10"
            >
              {c(content, 'home.hero_obra_cta', 'La obra')}
            </Link>
          </div>
        </div>
      </section>

      {/* Vinos destacados */}
      {wines.length > 0 && (
        <section className="border-border border-t px-4 py-20" aria-labelledby="featured-heading">
          <div className="mx-auto max-w-6xl">
            <div className="border-border mb-12 flex items-end justify-between border-b pb-6">
              <div>
                <p className="text-muted font-serif text-sm italic">
                  {c(content, 'home.featured_label', 'Desde San Juan, tierra de sol y tradición')}
                </p>
                <h2
                  id="featured-heading"
                  className="text-primary mt-1 font-serif text-3xl md:text-4xl"
                >
                  {c(content, 'home.featured_title', 'Soy Mestiza Vinos')}
                </h2>
              </div>
              <Link
                href="/tienda?categoria=vinos"
                className="text-primary mb-1 hidden text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70 md:block"
              >
                {c(content, 'home.featured_all_cta', 'Ver todos los vinos')}
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-8">
              {wines.map((p) => (
                <div
                  key={p.id}
                  className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.35rem)]"
                >
                  <ProductCard product={p} />
                </div>
              ))}
            </div>

            <div className="mt-12 text-center md:hidden">
              <Link
                href="/tienda?categoria=vinos"
                className="text-primary text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                {c(content, 'home.featured_all_cta', 'Ver todos los vinos')}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Productos de la región — sección opcional */}
      {regionales.length > 0 && (
        <section className="border-border border-t px-4 py-20" aria-labelledby="regional-heading">
          <div className="mx-auto max-w-6xl">
            <div className="border-border mb-12 flex items-end justify-between border-b pb-6">
              <div>
                <p className="text-muted font-serif text-sm italic">
                  {c(content, 'home.regional_label', 'De nuestra región')}
                </p>
                <h2
                  id="regional-heading"
                  className="text-primary mt-1 font-serif text-3xl md:text-4xl"
                >
                  {c(content, 'home.regional_title', 'Productos de Calingasta')}
                </h2>
              </div>
              <Link
                href="/tienda"
                className="text-primary mb-1 hidden text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70 md:block"
              >
                {c(content, 'home.regional_all_cta', 'Ver toda la tienda')}
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-8">
              {regionales.map((p) => (
                <div
                  key={p.id}
                  className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.35rem)]"
                >
                  <ProductCard product={p} />
                </div>
              ))}
            </div>

            <div className="mt-12 text-center md:hidden">
              <Link
                href="/tienda"
                className="text-primary text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                {c(content, 'home.regional_all_cta', 'Ver toda la tienda')}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Regalos */}
      <section className="border-border border-t px-4 py-20" aria-labelledby="regalos-heading">
        <div className="mx-auto max-w-6xl">
          {/* Header row: title left, text + CTA right */}
          <div className="border-border mb-14 grid grid-cols-1 gap-8 border-b pb-10 md:grid-cols-2 md:items-end">
            <Reveal>
              <p className="text-muted font-serif text-sm italic">
                {c(content, 'home.regalos_label', 'Kits de regalo')}
              </p>
              <h2
                id="regalos-heading"
                className="text-primary mt-2 font-serif text-4xl leading-tight md:text-5xl"
              >
                {c(content, 'home.regalos_title', 'El regalo perfecto')}
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-muted text-base leading-relaxed">
                {c(
                  content,
                  'home.regalos_body',
                  'Kits exclusivos con nuestros vinos de altura, copas personalizadas y packaging premium. Una experiencia para regalar y recordar.',
                )}
              </p>
            </Reveal>
          </div>

          {/* 4 photos: 2 cols on mobile, 4 cols on desktop, alternating stagger */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <div className="overflow-hidden">
              <Image
                src="/images/regalos/kit-vino-tinto.jpg"
                alt="Kit de regalo Soy Mestiza"
                width={400}
                height={533}
                className="block h-auto w-full transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <div className="mt-10 overflow-hidden">
              <Image
                src="/images/regalos/kit-vino-blanco.jpg"
                alt="Kit de regalo Soy Mestiza con copas"
                width={400}
                height={533}
                className="block h-auto w-full transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <div className="overflow-hidden">
              <Image
                src="/images/regalos/regalo-4.jpg"
                alt="Packaging premium Soy Mestiza"
                width={400}
                height={533}
                className="block h-auto w-full transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <div className="mt-10 overflow-hidden">
              <Image
                src="/images/regalos/regalo-5.jpg"
                alt="Caja regalo Soy Mestiza"
                width={400}
                height={533}
                className="block h-auto w-full transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pilares / copy de vinos */}
      <section className="border-border border-t px-4 py-20">
        <div className="mx-auto max-w-5xl">
          {/* Frase destacada */}
          <Reveal className="mb-16 text-center">
            <p className="text-primary font-serif text-2xl leading-relaxed italic md:text-3xl">
              &ldquo;
              {c(
                content,
                'home.vinos_frase',
                'Soy Mestiza es encuentro. Es memoria, es presente. Lo nuevo que nace de cuando distintas historias se abrazan.',
              )}
              &rdquo;
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            <Reveal>
              <p className="text-primary font-serif text-6xl leading-none tracking-[-0.02em] md:text-7xl">
                {c(content, 'home.pilar1_stat', '2.000')}
              </p>
              <p className="text-muted mt-3 font-serif text-sm italic">
                {c(content, 'home.pilar1_title', 'metros sobre el mar')}
              </p>
              <p className="text-muted mt-3 text-sm leading-relaxed">
                {c(
                  content,
                  'home.pilar1_body',
                  'Desde San Juan, tierra de sol, montaña y tradición vitivinícola, nace una colección que busca despertar los sentidos.',
                )}
              </p>
            </Reveal>

            <Reveal delay={120} className="border-border md:border-x md:px-8">
              <p className="text-primary font-serif text-6xl leading-none tracking-[-0.02em] md:text-7xl">
                {c(content, 'home.pilar2_stat', '4')}
              </p>
              <p className="text-muted mt-3 font-serif text-sm italic">
                {c(content, 'home.pilar2_title', 'raíces musicales')}
              </p>
              <p className="text-muted mt-3 text-sm leading-relaxed">
                {c(
                  content,
                  'home.pilar2_body',
                  'Flamenco, árabe, folclore y tango fundidos en la obra que da nombre e identidad a cada etiqueta.',
                )}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <p className="text-primary font-serif text-6xl leading-none tracking-[-0.02em] md:text-7xl">
                {c(content, 'home.pilar3_stat', '20+')}
              </p>
              <p className="text-muted mt-3 font-serif text-sm italic">
                {c(content, 'home.pilar3_title', 'artistas en escena')}
              </p>
              <p className="text-muted mt-3 text-sm leading-relaxed">
                {c(
                  content,
                  'home.pilar3_body',
                  'Detrás de cada botella hay una tierra que habla, una historia que contar y una emoción esperando ser descubierta.',
                )}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* La obra — foto de premios + copy */}
      <section className="border-border border-t" aria-labelledby="obra-heading">
        <div className="grid grid-cols-1 lg:min-h-[560px] lg:grid-cols-2">
          {/* Foto de Mariana con premios */}
          <div className="relative min-h-[340px] overflow-hidden">
            {hasObraImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={obraImageUrl}
                alt="Mariana Clemensó — Premios Carlos de Oro"
                className="absolute inset-0 h-full w-full object-cover object-top"
                loading="lazy"
              />
            ) : (
              <Image
                src="/images/mariana/mariana-amarilla.jpg"
                alt="Mariana Clemensó — Soy Mestiza"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            )}
          </div>

          <div className="bg-primary/5 flex flex-col justify-center px-8 py-16 lg:px-16">
            <div className="max-w-lg">
              <Reveal>
                <p className="text-muted mb-4 font-serif text-sm italic">
                  {c(content, 'home.obra_label', 'La obra')}
                </p>
                <h2
                  id="obra-heading"
                  className="text-primary font-serif text-4xl leading-tight md:text-5xl"
                >
                  {c(content, 'home.obra_title', 'Soy Mestiza — Evolución')}
                </h2>
                <p className="text-muted mt-6 text-base leading-[1.85]">
                  {c(content, 'home.obra_body', obraBodyDefault)}
                </p>
              </Reveal>

              {/* Premios — numerados, tipografía jerarquizada */}
              <ul className="divide-border/60 mt-8 divide-y">
                {(
                  [
                    c(content, 'home.obra_premio1', 'Carlos de Oro 2026 — Villa Carlos Paz'),
                    c(content, 'home.obra_premio2', 'Mejor Show Musical — 2025 y 2026'),
                    c(content, 'home.obra_premio3', 'Martín Fierro Latino Miami — Nominación 2026'),
                    c(content, 'home.obra_premio4', 'Interés Cultural — Córdoba y San Juan'),
                  ] as string[]
                ).map((raw, i) => {
                  const dash = raw.indexOf(' — ');
                  const title = dash > -1 ? raw.slice(0, dash) : raw;
                  const detail = dash > -1 ? raw.slice(dash + 3) : '';
                  return (
                    <Reveal key={raw} delay={i * 90}>
                      <li className="flex items-start gap-5 py-4 last:pb-0">
                        <span className="text-primary/30 mt-0.5 shrink-0 font-serif text-[10px] tracking-[0.2em]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <p className="text-primary font-serif text-sm leading-snug font-semibold">
                            {title}
                          </p>
                          {detail && <p className="text-muted mt-0.5 text-xs">{detail}</p>}
                        </div>
                      </li>
                    </Reveal>
                  );
                })}
              </ul>

              <Reveal delay={400}>
                <Link
                  href="/historia"
                  className="mt-10 inline-flex items-center gap-2 text-sm font-medium tracking-wide transition-opacity hover:opacity-70"
                >
                  <span className="bg-primary block h-px w-6 shrink-0" />
                  <span className="text-primary">
                    {c(content, 'home.obra_cta', 'Conocé la historia completa')}
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Video de presentación — layout split con video portrait */}
      {videoUrl && (
        <section className="border-border border-t bg-zinc-950" aria-label="Video de presentación">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center lg:grid-cols-2">
            {/* Texto */}
            <Reveal className="px-8 py-16 lg:px-16">
              <p className="font-serif text-sm text-white/50 italic">
                {c(content, 'home.video_label', 'La experiencia')}
              </p>
              <h2 className="mt-3 font-serif text-4xl text-white md:text-5xl">
                {c(content, 'home.video_title', 'Viví Soy Mestiza')}
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-white/60">
                {c(
                  content,
                  'home.video_body',
                  'Una superproducción que hay que vivir. Más de 20 artistas en escena, música en vivo y una emoción que no se olvida.',
                )}
              </p>
              <Link
                href="/historia"
                className="mt-8 inline-block border border-white/30 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-all hover:bg-white/10"
              >
                {c(content, 'home.video_cta', 'Conocé la obra')}
              </Link>
            </Reveal>

            {/* Video portrait */}
            <div className="flex justify-center px-8 py-10 lg:px-10 lg:py-12">
              <div
                className="relative w-full max-w-[280px] overflow-hidden"
                style={{ aspectRatio: '9/16' }}
              >
                <video
                  src={videoUrl}
                  controls
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                  poster="/images/mariana/afiche-obra.jpg"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mariana Clemensó — sección biográfica */}
      <section className="border-border border-t px-4 py-20" aria-labelledby="mariana-heading">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="text-muted mb-4 font-serif text-sm italic">
                {c(content, 'home.mariana_label', 'La artista')}
              </p>
              <h2
                id="mariana-heading"
                className="text-primary font-serif text-4xl leading-tight md:text-5xl"
              >
                {c(content, 'home.mariana_title', 'Mariana Clemensó')}
              </h2>
              <p className="text-muted mt-6 text-base leading-[1.85]">
                {c(
                  content,
                  'home.mariana_body1',
                  'Cantante oriunda de San Juan, creadora, autora y protagonista absoluta de "Soy Mestiza" y "Soy Mestiza Evolución". Con una carrera musical que comenzó desde su niñez y que la llevó a España donde vivió por más de 12 años recorriendo grandes escenarios. Lleva más de 80 teatros recorridos en giras por el país.',
                )}
              </p>
              <p className="text-muted mt-4 text-base leading-[1.85]">
                {c(
                  content,
                  'home.mariana_body2',
                  'Con una versatilidad escénica y vocal única, Mariana ha convertido su historia personal de identidad en un profundo mensaje universal de superación, tendiendo puentes indestructibles entre generaciones y culturas.',
                )}
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/mariana/martin-fierro.png"
                  alt="Mariana Clemensó — Premios Martín Fierro Latino"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reconocimientos */}
      <section className="bg-primary px-4 py-24" aria-labelledby="prensa-heading">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p
              id="prensa-heading"
              className="mb-14 text-center font-serif text-sm tracking-widest text-white/60 uppercase"
            >
              {c(content, 'home.prensa_label', 'Premios y Reconocimientos')}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2">
            {(
              [
                {
                  year: c(content, 'home.award1_year', '2026'),
                  title: c(content, 'home.award1_title', 'Carlos de Oro'),
                  detail: c(content, 'home.award1_detail', 'Villa Carlos Paz'),
                },
                {
                  year: c(content, 'home.award2_year', '2025 · 2026'),
                  title: c(content, 'home.award2_title', 'Mejor Show Musical'),
                  detail: c(content, 'home.award2_detail', ''),
                },
                {
                  year: c(content, 'home.award3_year', '2026'),
                  title: c(content, 'home.award3_title', 'Nominación Martín Fierro Latino'),
                  detail: c(content, 'home.award3_detail', 'Miami'),
                },
                {
                  year: c(content, 'home.award4_year', '2024 · 2025'),
                  title: c(content, 'home.award4_title', 'Interés Cultural'),
                  detail: c(content, 'home.award4_detail', 'Córdoba y San Juan'),
                },
              ] as { year: string; title: string; detail: string }[]
            ).map((a, i) => (
              <Reveal key={a.title} delay={i * 80}>
                <div className="bg-primary h-full p-8">
                  <p className="mb-2 font-serif text-xs tracking-widest text-amber-400/60">
                    {a.year}
                  </p>
                  <p className="font-serif text-lg leading-tight text-white">{a.title}</p>
                  {a.detail && (
                    <p className="mt-1 text-xs tracking-wide text-white/50 uppercase">{a.detail}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <figure className="mt-14 flex flex-col items-center gap-5">
              <figcaption className="font-serif text-xs tracking-widest text-white/50 uppercase">
                {c(content, 'home.certificate_label', 'Certificado de Nominación')}
              </figcaption>
              <a
                href={certificateSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full max-w-2xl"
              >
                <Image
                  src={certificateSrc}
                  alt="Certificado de nominación a los Premios Martín Fierro Latino Miami 2026: Mariana Clemensó, Soy Mestiza, categoría Actuación en Teatro, Comedia y Musical"
                  width={1600}
                  height={1236}
                  sizes="(max-width: 768px) calc(100vw - 2rem), 672px"
                  className="h-auto w-full shadow-2xl"
                />
              </a>
            </figure>
          </Reveal>

          {quote2 && (
            <Reveal delay={400}>
              <div className="mt-16 text-center">
                <blockquote>
                  <p className="font-serif text-xl leading-relaxed text-white/90 italic md:text-2xl">
                    &ldquo;{quote2}&rdquo;
                  </p>
                  <footer className="mt-6 font-serif text-sm text-white/70 italic">
                    — {c(content, 'home.quote2_source', '')}
                  </footer>
                </blockquote>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
