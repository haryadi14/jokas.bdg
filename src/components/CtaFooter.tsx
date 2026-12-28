import { useEffect, useState } from 'react';
import {
  BRAND_LOGO_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_QR_URL,
  INSTAGRAM_URL,
  NAV_LINKS,
} from '../data/jokasData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function CtaFooter() {
  const [logoError, setLogoError] = useState(false);
  const [qrZoomOpen, setQrZoomOpen] = useState(false);

  useEffect(() => {
    if (!qrZoomOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setQrZoomOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [qrZoomOpen]);

  const waUrl = buildWhatsAppUrl(
    'Halo Admin JOKAS.BDG., saya punya tugas/project yang sedang menumpuk dan butuh bantuan estimasi serta pengerjaan.',
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-8 lg:pb-28">
      {/* 12-Column Bottom Bento: Deep Teal CTA (8 col) + Find Me on Instagram QR (4 col) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch lg:gap-5">
        {/* Bottom CTA Banner (8 col) */}
        <section
          aria-labelledby="bottom-cta-heading"
          className="flex flex-col justify-between rounded-3xl border border-[#0F4C5C] bg-[#0F4C5C] px-6 py-10 text-white sm:px-10 sm:py-12 lg:col-span-8 lg:px-12 lg:py-14"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#FDE047]">
              Konsultasi Gratis • Respon Cepat
            </p>
            <h2
              id="bottom-cta-heading"
              className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Punya Tugas atau Project Yang Menumpuk?
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#E7F0F2] sm:text-base">
              Kirimkan brief atau materi tugasmu sekarang. Admin bantu hitungkan
              estimasi biaya transparan dan jadwal pengerjaan paling aman.
            </p>
          </div>

          <div className="mt-8">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FDE047] px-7 py-3.5 text-sm font-extrabold text-[#0F4C5C] transition-colors duration-150 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047]"
            >
              <span>Chat via WhatsApp</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        {/* Find Me on Instagram Bento Card (4 col) */}
        <aside
          id="instagram"
          aria-labelledby="instagram-heading"
          className="bento-card flex flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-6 text-center hover:border-[#0F4C5C]/40 sm:p-7 lg:col-span-4"
        >
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-wider text-[#0F4C5C]">
              Find Me on Instagram
            </p>
            <h3
              id="instagram-heading"
              className="mt-1.5 text-xl font-extrabold tracking-tight text-[#111827]"
            >
              {INSTAGRAM_HANDLE}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
              Scan QR untuk cek update slot, promo pelajar &amp; info terbaru.
            </p>

            <button
              type="button"
              onClick={() => setQrZoomOpen(true)}
              aria-label="Perbesar QR code Instagram jokas.bdg"
              className="mx-auto mt-5 block w-full max-w-[200px] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2.5 transition-colors hover:border-[#0F4C5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
            >
              <img
                src={INSTAGRAM_QR_URL}
                alt="QR Code Instagram JOKAS.BDG"
                className="aspect-square w-full object-contain"
              />
            </button>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#0F4C5C] bg-[#FAF9F6] px-5 py-2.5 text-xs font-extrabold text-[#0F4C5C] transition-colors duration-150 hover:bg-[#0F4C5C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
          >
            <span>Follow {INSTAGRAM_HANDLE}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>

      {/* Footer */}
      <footer className="mt-10 border-t border-[#E5E7EB] pt-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            {!logoError && (
              <img
                src={BRAND_LOGO_URL}
                alt="Logo JOKAS.BDG."
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-9 w-9 shrink-0 rounded-full border border-[#E5E7EB] bg-white object-cover"
              />
            )}
            <div>
              <p className="text-sm font-bold text-[#111827]">
                &copy; 2026 JOKAS.BDG. All Rights Reserved.
              </p>
              <p className="mt-0.5 text-xs text-[#6B7280]">
                Bandung, Jawa Barat • Layanan Akademik &amp; Pengembangan Web
              </p>
            </div>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#4B5563]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#0F4C5C]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#0F4C5C] transition-colors hover:text-[#0A3642]"
            >
              Instagram ↗
            </a>
          </nav>
        </div>
      </footer>

      {/* QR Code Lightbox Modal */}
      {qrZoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          onClick={() => setQrZoomOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-[#E5E7EB] bg-white p-6 text-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4 text-left">
              <div>
                <p className="font-mono text-xs font-semibold text-[#0F4C5C]">
                  Find Me on Instagram
                </p>
                <h3
                  id="qr-modal-title"
                  className="mt-0.5 text-xl font-extrabold tracking-tight text-[#111827]"
                >
                  {INSTAGRAM_HANDLE}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQrZoomOpen(false)}
                aria-label="Tutup QR code Instagram"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FAF9F6] text-lg font-medium text-[#111827] hover:border-[#0F4C5C]"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-3">
              <img
                src={INSTAGRAM_QR_URL}
                alt="QR Code Instagram JOKAS.BDG"
                className="aspect-square w-full object-contain"
              />
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-full bg-[#FDE047] px-5 py-2.5 text-xs font-extrabold text-[#0F4C5C] hover:bg-[#FACC15]"
            >
              <span>Buka Instagram {INSTAGRAM_HANDLE}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
