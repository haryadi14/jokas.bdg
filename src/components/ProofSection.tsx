import { useEffect, useState } from 'react';
import {
  PROOF_TABS,
  ProofCategory,
  ProofItem,
  proofs,
} from '../data/jokasData';
import { filterProofItems } from '../utils/whatsapp';

function ProofImageFrame({
  item,
  full = false,
}: {
  item: ProofItem;
  full?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const label = item.title.trim() || 'Dokumentasi Klien';

  if (imgFailed) {
    return (
      <div className="editorial-grid-bg flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-6 text-center">
        <span className="font-mono text-xs font-semibold text-[#0F4C5C]">
          ARC-0{item.id}
        </span>
        <p className="mt-1.5 text-sm font-bold text-[#111827]">{label}</p>
        <p className="mt-1 text-xs text-[#6B7280]">{item.category}</p>
      </div>
    );
  }

  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] ${
        full ? 'flex max-h-[68vh] items-center justify-center p-2' : 'aspect-square p-2'
      }`}
    >
      <img
        src={item.image}
        alt={label}
        loading={full ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full rounded-xl object-contain transition-transform duration-300 ${
          full ? 'max-h-[64vh]' : 'group-hover:scale-[1.02]'
        }`}
      />
    </div>
  );
}

export function ProofSection() {
  const [activeCategory, setActiveCategory] = useState<ProofCategory>('Semua');
  const [selectedItem, setSelectedItem] = useState<ProofItem | null>(null);

  const visibleItems = filterProofItems(proofs, activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="bukti"
      aria-labelledby="bukti-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      {/* Header & Filter Tabs */}
      <div className="mb-8 flex flex-col justify-between gap-5 lg:mb-10 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#0F4C5C]">
            Transparansi &amp; Bukti Nyata
          </p>
          <h2
            id="bukti-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-4xl"
          >
            1000+ Transaksi Amanah &amp; Terpercaya
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4B5563]">
            Dokumentasi asli chat kepuasan, bukti transfer, dan proses
            pengerjaan proyek dari klien JOKAS.BDG.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter arsip bukti transaksi"
          className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-[#E5E7EB] bg-white p-1.5 sm:w-auto sm:flex-nowrap"
        >
          {PROOF_TABS.map((tab) => {
            const isActive = activeCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.value)}
                className={`min-h-[38px] flex-1 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C] sm:flex-none ${
                  isActive
                    ? 'bg-[#0F4C5C] text-white'
                    : 'text-[#4B5563] hover:bg-[#FAF9F6] hover:text-[#111827]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Count Row */}
      <div className="mb-4 flex items-center justify-between text-xs text-[#6B7280]">
        <span className="font-mono tabular-nums">
          Menampilkan {visibleItems.length} dari {proofs.length} bukti
          {activeCategory !== 'Semua' ? ` • Kategori: ${activeCategory}` : ''}
        </span>
        <span className="hidden sm:inline">
          Klik gambar untuk perbesar bukti
        </span>
      </div>

      {/* Proofs Grid */}
      <div
        data-testid="proof-grid"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
      >
        {visibleItems.map((item) => {
          const displayTitle = item.title.trim() || 'Testimoni Klien';
          return (
            <article
              key={item.id}
              data-testid="proof-card"
              data-category={item.category}
              className="bento-card group flex flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-4 hover:border-[#0F4C5C]/40 sm:p-5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Perbesar bukti ${displayTitle}`}
                  className="block w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
                >
                  <ProofImageFrame item={item} />
                </button>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      item.category === 'Chat'
                        ? 'bg-[#E7F0F2] text-[#0F4C5C]'
                        : item.category === 'Payment'
                          ? 'bg-[#FDE047]/70 text-[#0F4C5C]'
                          : 'border border-[#E5E7EB] bg-[#FAF9F6] text-[#374151]'
                    }`}
                  >
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#6B7280] tabular-nums">
                    ARC-0{item.id}
                  </span>
                </div>

                <h3 className="mt-2 text-base font-bold tracking-tight text-[#111827]">
                  {displayTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="mt-4 inline-flex w-full items-center justify-between border-t border-[#E5E7EB] pt-3.5 text-xs font-bold text-[#0F4C5C] transition-colors hover:text-[#0A3642] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
              >
                <span>Lihat Gambar Penuh</span>
                <span aria-hidden="true">↗</span>
              </button>
            </article>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl border border-[#E5E7EB] bg-white p-5 sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[#0F4C5C] tabular-nums">
                  ARC-0{selectedItem.id} • {selectedItem.category}
                </p>
                <h3
                  id="proof-modal-title"
                  className="mt-1 text-lg font-extrabold tracking-tight text-[#111827] sm:text-xl"
                >
                  {selectedItem.title.trim() || 'Testimoni Klien'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Tutup pratinjau bukti"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FAF9F6] text-lg font-medium text-[#111827] hover:border-[#0F4C5C]"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <ProofImageFrame item={selectedItem} full />
          </div>
        </div>
      )}
    </section>
  );
}
