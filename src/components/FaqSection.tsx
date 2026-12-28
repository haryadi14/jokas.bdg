import { useState } from 'react';
import { FAQ_ITEMS } from '../data/jokasData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Title Column */}
        <div className="lg:col-span-4">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#0F4C5C]">
            Informasi Umum
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-4xl"
          >
            Pertanyaan Populer
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
            Jawaban ringkas seputar privasi dokumen, estimasi pengerjaan,
            garansi revisi, dan sistem pembayaran di JOKAS.BDG.
          </p>
        </div>

        {/* Right Accordion Column */}
        <div className="space-y-3 lg:col-span-8">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`rounded-3xl border bg-white transition-colors duration-150 ${
                  isOpen
                    ? 'border-[#0F4C5C]/45'
                    : 'border-[#E5E7EB] hover:border-[#0F4C5C]/30'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 rounded-3xl px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F4C5C]"
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs font-semibold text-[#0F4C5C] tabular-nums">
                        {item.index}
                      </span>
                      <span className="text-sm font-bold text-[#111827] sm:text-base">
                        {item.question}
                      </span>
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-base font-semibold transition-colors ${
                        isOpen
                          ? 'border-[#0F4C5C] bg-[#0F4C5C] text-[#FDE047]'
                          : 'border-[#E5E7EB] bg-[#FAF9F6] text-[#0F4C5C]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-6 pt-0 sm:pl-[3.35rem] sm:pr-10"
                  >
                    <p className="border-t border-[#E5E7EB] pt-4 text-sm leading-relaxed text-[#4B5563]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
