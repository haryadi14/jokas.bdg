import { SERVICES } from '../data/jokasData';
import { buildServiceWhatsAppUrl } from '../utils/whatsapp';

export function ServicesBento() {
  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      {/* Section Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#0F4C5C]">
            Layanan /01 — /06
          </p>
          <h2
            id="layanan-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-4xl"
          >
            Solusi Digital &amp; Akademik Terpadu
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#4B5563]">
          Pilih bidang yang sesuai kebutuhanmu. Klik tombol konsultasi untuk
          langsung terhubung ke WhatsApp dengan format pesan otomatis.
        </p>
      </div>

      {/* 12-Column Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 lg:gap-5">
        {SERVICES.map((service) => {
          const isFeatured = Boolean(service.featured);
          const isHorizontal = Boolean(service.horizontal);
          const waHref = buildServiceWhatsAppUrl(service.waPrompt);

          if (isHorizontal) {
            return (
              <article
                key={service.code}
                className={`bento-card flex flex-col justify-between gap-6 rounded-3xl border border-[#E5E7EB] bg-white p-6 hover:border-[#0F4C5C]/40 sm:p-8 lg:flex-row lg:items-center lg:gap-10 ${service.colSpanClass}`}
              >
                <div className="lg:max-w-md">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#0F4C5C] tabular-nums">
                      {service.code}
                    </span>
                    <span className="text-[#D1D5DB]" aria-hidden="true">
                      •
                    </span>
                    <span className="text-xs font-medium text-[#6B7280]">
                      Format Akademik &amp; Bisnis
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {service.description}
                  </p>
                </div>

                <ul className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#1F2937]"
                    >
                      <span
                        className="mt-0.5 font-mono text-xs font-bold text-[#0F4C5C]"
                        aria-hidden="true"
                      >
                        +
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="shrink-0">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#0F4C5C] bg-[#0F4C5C] px-5 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#0A3642] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C] lg:w-auto"
                  >
                    <span>Konsul Layanan Ini</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          }

          return (
            <article
              key={service.code}
              className={`bento-card flex flex-col justify-between rounded-3xl border p-6 sm:p-8 ${
                isFeatured
                  ? 'border-[#0F4C5C] bg-[#0F4C5C] text-white'
                  : 'border-[#E5E7EB] bg-white text-[#111827] hover:border-[#0F4C5C]/40'
              } ${service.colSpanClass}`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isFeatured ? 'text-[#FDE047]' : 'text-[#0F4C5C]'
                    }`}
                  >
                    {service.code}
                  </span>

                  {service.badge && (
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                        isFeatured
                          ? 'bg-[#FDE047] text-[#0F4C5C]'
                          : 'border border-[#E5E7EB] bg-[#FAF9F6] text-[#0F4C5C]'
                      }`}
                    >
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-5 font-extrabold tracking-tight ${
                    isFeatured
                      ? 'text-2xl text-white sm:text-3xl'
                      : 'text-xl text-[#111827] sm:text-2xl'
                  }`}
                >
                  {service.title}
                </h3>

                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    isFeatured ? 'max-w-lg text-[#E7F0F2]' : 'text-[#4B5563]'
                  }`}
                >
                  {service.description}
                </p>

                <ul
                  className={`mt-6 space-y-2.5 border-t pt-5 ${
                    isFeatured ? 'border-white/15' : 'border-[#E5E7EB]'
                  }`}
                >
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className={`flex items-start gap-2.5 text-sm font-medium ${
                        isFeatured ? 'text-white' : 'text-[#1F2937]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 font-mono text-xs font-bold ${
                          isFeatured ? 'text-[#FDE047]' : 'text-[#0F4C5C]'
                        }`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] w-full items-center justify-between gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto ${
                    isFeatured
                      ? 'bg-[#FDE047] text-[#0F4C5C] hover:bg-[#FACC15] focus-visible:outline-[#FDE047]'
                      : 'border border-[#E5E7EB] bg-[#FAF9F6] text-[#0F4C5C] hover:border-[#0F4C5C] hover:bg-[#0F4C5C] hover:text-white focus-visible:outline-[#0F4C5C]'
                  }`}
                >
                  <span>Konsul Layanan Ini</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
