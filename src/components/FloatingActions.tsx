import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FloatingActionsProps {
  onOpenOrderModal: () => void;
}

export function FloatingActions({ onOpenOrderModal }: FloatingActionsProps) {
  const adminWaUrl = buildWhatsAppUrl(
    'Halo Admin JOKAS.BDG., saya ingin bertanya seputar layanan dan jadwal pengerjaan.',
  );

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-30 grid grid-cols-2 items-center gap-2 sm:bottom-6 sm:left-auto sm:right-6 sm:flex sm:flex-col sm:items-end sm:gap-2.5"
      role="region"
      aria-label="Aksi cepat pemesanan"
    >
      <button
        type="button"
        onClick={onOpenOrderModal}
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#0F4C5C]/20 bg-[#FDE047] px-4 py-2.5 text-xs font-extrabold text-[#0F4C5C] shadow-lg shadow-[#0F4C5C]/12 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C] sm:px-5 sm:text-sm"
      >
        <span>Buat Format Order</span>
        <span aria-hidden="true">+</span>
      </button>

      <a
        href={adminWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#0F4C5C] bg-[#0F4C5C] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#0F4C5C]/18 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#0A3642] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C] sm:px-5 sm:text-sm"
      >
        <span>WhatsApp Admin</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
