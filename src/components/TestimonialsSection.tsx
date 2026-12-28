import { TESTIMONIALS } from '../data/jokasData';

export function TestimonialsSection() {
  return (
    <section
      id="testimoni"
      aria-labelledby="testimoni-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end lg:mb-10">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#0F4C5C]">
            Ulasan Klien • 500+ Pelanggan Puas
          </p>
          <h2
            id="testimoni-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-4xl"
          >
            Apa Kata Mereka?
          </h2>
        </div>

        {/* Rating Badge */}
        <div className="inline-flex w-fit items-center gap-3 rounded-full border border-[#E5E7EB] bg-white px-4 py-2">
          <span className="text-sm font-extrabold text-[#0F4C5C] tabular-nums">
            4.9 / 5.0 <span className="text-[#D97706]">★</span>
          </span>
          <span className="h-3.5 w-px bg-[#E5E7EB]" aria-hidden="true" />
          <span className="text-xs font-medium text-[#4B5563]">
            Rata-rata ulasan terverifikasi
          </span>
        </div>
      </div>

      {/* Bento Reviews Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 lg:gap-5">
        {TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className={`bento-card flex flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-6 hover:border-[#0F4C5C]/40 sm:p-7 ${
              item.spanClass ?? 'md:col-span-6 lg:col-span-4'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    item.category === 'Academic'
                      ? 'bg-[#E7F0F2] text-[#0F4C5C]'
                      : 'bg-[#FDE047]/65 text-[#0F4C5C]'
                  }`}
                >
                  {item.category}
                </span>
                <span className="font-mono text-xs font-semibold text-[#4B5563] tabular-nums">
                  {item.rating}
                </span>
              </div>

              <blockquote className="mt-5 text-sm leading-relaxed text-[#1F2937] sm:text-[0.95rem]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
            </div>

            <footer className="mt-6 flex items-center gap-3.5 border-t border-[#E5E7EB] pt-5">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F4C5C] text-xs font-extrabold tracking-wide text-[#FDE047]"
                aria-hidden="true"
              >
                {item.initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#111827]">
                  {item.name}
                </p>
                <p className="truncate text-xs text-[#6B7280]">{item.role}</p>
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
