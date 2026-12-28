import { useEffect, useState } from 'react';
import { BRAND_LOGO_URL, NAV_LINKS } from '../data/jokasData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const waUrl = buildWhatsAppUrl(
    'Halo Admin JOKAS.BDG., saya ingin konsultasi layanan akademik atau web development.',
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E7EB]/80 bg-[#FAF9F6]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Brand Zone */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-extrabold tracking-tight text-[#0F4C5C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C5C]"
          aria-label="JOKAS.BDG. Beranda"
        >
          {!logoError ? (
            <img
              src={BRAND_LOGO_URL}
              alt="Logo JOKAS.BDG."
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-8 w-8 shrink-0 rounded-full border border-[#E5E7EB] bg-white object-cover"
            />
          ) : (
            <span
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F4C5C] text-[10px] font-extrabold text-[#FDE047]"
              aria-hidden="true"
            >
              JB
            </span>
          )}
          <span>JOKAS.BDG.</span>
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#10B981] ring-4 ring-[#10B981]/20"
            aria-hidden="true"
            title="Slot aktif hari ini"
          />
        </a>

        {/* Navigation Links Zone */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 text-sm font-semibold text-[#374151] transition-colors duration-150 hover:border-[#0F4C5C] hover:text-[#0F4C5C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C5C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Zone */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0F4C5C] px-4 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#0A3642] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C] sm:px-5 sm:text-sm"
          >
            <span>Hubungi Kami</span>
            <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-lg font-medium text-[#111827] transition-colors hover:border-[#0F4C5C] md:hidden"
          >
            <span aria-hidden="true">{mobileOpen ? '×' : '+'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Navigasi mobile"
          className="border-t border-[#E5E7EB] bg-[#FAF9F6] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link, idx) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-[#111827] transition-colors hover:bg-white hover:text-[#0F4C5C]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#6B7280] tabular-nums">
                    /0{idx + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
