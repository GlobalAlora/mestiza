import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { getContentMap, c } from '@/lib/content';

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: `Historia | ${siteConfig.name}`,
  description:
    'La historia detrás de Soy Mestiza: un vino nacido del escenario, del flamenco, la música árabe y el folclore de Argentina.',
  path: '/historia',
});

export default async function HistoriaPage() {
  const content = await getContentMap();
  const award = c(content, 'general.award', siteConfig.brand.award);

  const openingDefault = `"Soy Mestiza" es una superproducción teatral y musical ideada y protagonizada por la artista Mariana Clemensó. La obra entrelaza una potente narrativa teatral con una propuesta de fusión que integra el folclore y tango argentino, el flamenco y la música árabe, inspirada en la propia historia de identidad de su creadora.`;
  const quoteDefault = '';
  const body1Default = `Su propuesta integra interpretación vocal, actuación, danza, música y recursos visuales en una puesta concebida como una multiexperiencia sensorial, capaz de despertar en el público un sinnúmero de emociones. Con una puesta en escena de nivel internacional que congrega a más de 20 artistas y músicos en vivo, siendo el fenómeno definitivo de la temporada teatral.\n\nMariana Clemensó: cantante oriunda de San Juan, creadora, autora y protagonista absoluta de "Soy Mestiza" y "Soy Mestiza Evolución". Con una carrera musical que comenzó desde su niñez que la llevó a España donde vivió por más de 12 años recorriendo dicha tierra en distintos y grandes escenarios. Lleva recorrido con giras en el país más de 80 teatros.`;
  const body2Default = `Y esa misma esencia que Mariana llevó al escenario a través de la música, la danza y la emoción, hoy encuentra una nueva forma de expresarse: el vino.\n\nDesde San Juan, tierra de sol, montaña y tradición vitivinícola, nace Soy Mestiza vinos — una colección que busca despertar los sentidos y convertir cada copa en una experiencia. Porque detrás de cada botella hay una tierra que habla, una historia que contar y una emoción esperando ser descubierta.`;
  const regionDefault = `Premios y reconocimientos: Ganadora del ${award} de la temporada 2026 de Villa Carlos Paz, Mejor Show Musical 2025 y 2026, galardón "Grandes del Teatro", nominada al Martín Fierro Latino Miami 2026. Declarada de Interés Cultural por la Legislatura de la Provincia de Córdoba y el Consejo Deliberante de la ciudad de San Juan.`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-20">
      <header className="mb-14 text-center">
        <p className="text-muted mb-3 font-serif text-sm italic">
          {c(content, 'historia.section_label', 'La obra')}
        </p>
        <h1 className="text-primary font-serif text-4xl md:text-5xl">
          {c(content, 'historia.title', 'Como el vino, Soy Mestiza')}
        </h1>
      </header>

      <div className="prose prose-neutral text-ink mx-auto space-y-8 text-base leading-relaxed">
        <p className="text-muted text-lg leading-relaxed">
          {c(content, 'historia.opening', openingDefault)}
        </p>

        {c(content, 'historia.quote', quoteDefault) && (
          <div className="border-primary/30 my-10 border-l-2 pl-6">
            <p className="text-primary/80 font-serif text-xl italic">
              &ldquo;{c(content, 'historia.quote', quoteDefault)}&rdquo;
            </p>
          </div>
        )}

        <p>{c(content, 'historia.body1', body1Default)}</p>

        <p>{c(content, 'historia.body2', body2Default)}</p>

        <div className="bg-primary/5 border-primary/15 my-8 border p-6">
          <p className="text-muted mb-2 font-serif text-sm italic">
            {c(content, 'historia.region_label', 'Premios y Reconocimientos')}
          </p>
          <p className="text-ink text-sm leading-relaxed">
            {c(content, 'historia.region_body', regionDefault)}
          </p>
        </div>
      </div>

      <div className="mt-16 flex flex-col items-center gap-4 text-center">
        <Link
          href="/tienda"
          className="bg-primary text-surface inline-block px-8 py-3 text-xs font-semibold tracking-[0.2em] uppercase transition-opacity hover:opacity-85"
        >
          {c(content, 'historia.cta_tienda', 'Ver productos')}
        </Link>
        <Link
          href="/contacto"
          className="text-muted hover:text-ink text-sm font-medium underline underline-offset-4 transition-colors"
        >
          {c(content, 'historia.cta_contacto', 'Contactanos')}
        </Link>
      </div>
    </div>
  );
}
