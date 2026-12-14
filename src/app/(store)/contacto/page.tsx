import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { getContentMap, c } from '@/lib/content';
import { ContactForm } from './contact-form';

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: `Contacto | ${siteConfig.name}`,
  description:
    'Ponete en contacto con el equipo de Soy Mestiza. Respondemos todas las consultas sobre nuestros vinos y envíos.',
  path: '/contacto',
});

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default async function ContactoPage() {
  const content = await getContentMap();

  const instagramAccounts = [
    {
      href: c(content, 'contacto.ig_obra_url', 'https://instagram.com/mestizaobra.oficial'),
      label: '@mestizaobra.oficial',
    },
    {
      href: c(content, 'contacto.ig_vinos_url', 'https://instagram.com/vinos.soymestiza'),
      label: '@vinos.soymestiza',
    },
    {
      href: c(content, 'contacto.ig_mariana_url', 'https://instagram.com/marianaclemensooficial'),
      label: '@marianaclemensooficial',
    },
  ];

  const facebookUrl = c(content, 'contacto.facebook_url', siteConfig.social.facebook);
  const youtubeUrl = c(content, 'contacto.youtube_url', siteConfig.social.youtube);

  return (
    <div className="mx-auto max-w-2xl px-4 py-20">
      <header className="mb-12 text-center">
        <p className="text-muted mb-3 font-serif text-sm italic">{siteConfig.name}</p>
        <h1 className="text-primary font-serif text-4xl">
          {c(content, 'contacto.title', 'Contacto')}
        </h1>
        <p className="text-muted mt-4">
          {c(content, 'contacto.subtitle', 'Escribinos, con gusto te respondemos.')}
        </p>
      </header>

      <ContactForm content={content} />

      <div className="border-border mt-12 border-t pt-8 text-center">
        <p className="text-muted text-sm">
          {c(content, 'contacto.email_note', 'También podés escribirnos a')}{' '}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-ink hover:text-primary font-medium underline underline-offset-4 transition-colors"
          >
            {siteConfig.contact.email}
          </a>
        </p>
      </div>

      {/* Seguinos */}
      <div className="border-border mt-10 border-t pt-10 text-center">
        <p className="text-primary mb-6 font-serif text-xl">
          {c(content, 'contacto.seguinos_label', 'Seguinos')}
        </p>

        <div className="flex flex-col items-center gap-3">
          {instagramAccounts.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-primary inline-flex items-center gap-2 text-sm transition-colors"
            >
              <InstagramIcon />
              {label}
            </a>
          ))}
        </div>

        <div className="mt-5 flex justify-center gap-6">
          {facebookUrl ? (
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-primary inline-flex items-center gap-2 text-sm transition-colors"
            >
              <FacebookIcon />
              Facebook
            </a>
          ) : (
            <span className="text-muted inline-flex items-center gap-2 text-sm">
              <FacebookIcon />
              Facebook
            </span>
          )}
          {youtubeUrl ? (
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-primary inline-flex items-center gap-2 text-sm transition-colors"
            >
              <YouTubeIcon />
              YouTube
            </a>
          ) : (
            <span className="text-muted inline-flex items-center gap-2 text-sm">
              <YouTubeIcon />
              YouTube
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
