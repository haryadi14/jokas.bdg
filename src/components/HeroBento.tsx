import { useState } from 'react';
import { HERO_HIGHLIGHTS, HERO_MEDIA, HeroMediaItem } from '../data/jokasData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

function HeroMediaCard({ item }: { item: HeroMediaItem }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="bento-card group overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white p-2.5 hover:border-[#0F4C5C]/40 sm:p-3">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#E5E7EB]/70 bg-[#FAF9F6]">
        {!failed ? (
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.015]"
          />
        ) : (
          <div className="editorial-grid-bg flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <span className="font-mono text-xs font-semibold text-[#0F4C5C]">
              /{item.index}
            </span>
            <p className="mt-1 text-sm font-bold text-[#0F4C5C]">
              {item.caption}
            </p>
          </div>
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
        <span className="text-xs font-bold text-[#111827]">{item.caption}</span>
        <span className="font-mono text-[11px] font-semibold text-[#0F4C5C] tabular-nums">
          /{item.index}
        </span>
      </figcaption>
    </figure>
  );
}

export function HeroBento() {
  const orderWaUrl = buildWhatsAppUrl(
    'Halo Admin JOKAS.BDG., saya ingin pesan jasa sekarang. Boleh bantu cek ketersediaan slot hari ini?',
  );

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pt-10 lg:px-8 lg:pb-16"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch lg:gap-5">
        {/* Kolom Kiri (8 kolom) */}
        <div className="bento-card editorial-grid-bg relative flex flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-9 lg:col-span-8 lg:p-11">
          <div>
            {/* Status Pill */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-[#0F4C5C]/20 bg-[#FAF9F6] px-3 py-1.5 text-[11px] font-semibold leading-snug text-[#0F4C5C] sm:rounded-full sm:px-3.5 sm:text-xs">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]"
                aria-hidden="true"
              />
              <span>
                Slot Pengerjaan Tersedia Hari Ini • Bandung &amp; Online
              </span>
            </div>

            {/* Display Headline */}
            <h1
              id="hero-heading"
              className="mt-7 max-w-2xl text-[2.25rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#111827] sm:text-[3rem] lg:text-[3.65rem]"
            >
              Selesaikan Tugas &amp; Project Anda{' '}
              <span className="inline-block rounded-lg bg-[#FDE047] px-2.5 pb-1 pt-0.5 text-[#0F4C5C]">
                Sekarang.
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-[1.0625rem]">
              Jokas membantu mempermudah perjalanan akademismu dan membangun
              identitas digital bisnismu secara rapi, terukur, dan anti-ribet.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={orderWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FDE047] px-6 py-3 text-sm font-extrabold text-[#0F4C5C] transition-colors duration-150 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
              >
                <span>Pesan Jasa Sekarang</span>
                <span aria-hidden="true">→</span>
              </a>

              <a
                href="#layanan"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#0F4C5C]/25 bg-white px-6 py-3 text-sm font-bold text-[#0F4C5C] transition-colors duration-150 hover:border-[#0F4C5C] hover:bg-[#E7F0F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
              >
                <span>Lihat Layanan</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          {/* Editorial Metrics Hairline Strip */}
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E5E7EB] pt-6 sm:gap-6">
            <div className="flex flex-col justify-between">
              <dt className="text-[11px] font-medium leading-tight text-[#6B7280] sm:text-xs">
                Transaksi selesai
              </dt>
              <dd className="mt-1.5 text-xl font-extrabold tracking-tight text-[#0F4C5C] tabular-nums sm:text-2xl">
                1000+
              </dd>
            </div>
            <div className="flex flex-col justify-between">
              <dt className="text-[11px] font-medium leading-tight text-[#6B7280] sm:text-xs">
                Pelanggan puas
              </dt>
              <dd className="mt-1.5 text-xl font-extrabold tracking-tight text-[#0F4C5C] tabular-nums sm:text-2xl">
                500+
              </dd>
            </div>
            <div className="flex flex-col justify-between">
              <dt className="text-[11px] font-medium leading-tight text-[#6B7280] sm:text-xs">
                Rating rata-rata
              </dt>
              <dd className="mt-1.5 text-xl font-extrabold tracking-tight text-[#0F4C5C] tabular-nums sm:text-2xl">
                4.9 <span className="text-[#D97706]">★</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Kolom Kanan (4 kolom): 3 kartu bertumpuk */}
        <div className="flex flex-col gap-4 lg:col-span-4 lg:gap-5">
          {HERO_HIGHLIGHTS.map((item) => (
            <article
              key={item.index}
              className="bento-card flex flex-1 flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-6 hover:border-[#0F4C5C]/40"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold tracking-wide text-[#0F4C5C] tabular-nums">
                  {item.index}.
                </span>
                <span className="rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-semibold text-[#374151]">
                  {item.badge}
                </span>
              </div>

              <div className="mt-4">
                <h2 className="text-lg font-bold tracking-tight text-[#111827]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Baris Visual Bento Hero (2 Foto ImageKit) */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-5 lg:gap-5">
        {HERO_MEDIA.map((media) => (
          <HeroMediaCard key={media.id} item={media} />
        ))}
      </div>
    </section>
  );
}
