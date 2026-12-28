import { FormEvent, useEffect, useState } from 'react';
import { DEADLINE_PRESETS, ORDER_CATEGORIES } from '../data/jokasData';
import {
  buildWhatsAppUrl,
  formatOrderMessage,
  hasFormErrors,
  OrderFormErrors,
  validateOrderForm,
} from '../utils/whatsapp';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OrderModal({ isOpen, onClose }: OrderModalProps) {
  const [category, setCategory] = useState<string>(ORDER_CATEGORIES[0]);
  const [deadline, setDeadline] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const formattedMessage = formatOrderMessage({ category, deadline, notes });
  const liveWaUrl = buildWhatsAppUrl(formattedMessage);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateOrderForm({ category, deadline, notes });
    setErrors(nextErrors);

    if (hasFormErrors(nextErrors)) {
      return;
    }

    const link = document.createElement('a');
    link.href = liveWaUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#111827]/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-[#E5E7EB] bg-[#FAF9F6] p-5 sm:rounded-3xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4">
          <div>
            <p className="font-mono text-xs font-semibold text-[#0F4C5C]">
              Format Pemesanan Otomatis
            </p>
            <h2
              id="order-modal-title"
              className="mt-1 text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl"
            >
              Buat Format Order
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form format order"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-lg font-medium text-[#111827] transition-colors hover:border-[#0F4C5C]"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
          {/* Kategori Layanan */}
          <div>
            <label
              htmlFor="order-category"
              className="block text-xs font-bold text-[#111827]"
            >
              Kategori Layanan
            </label>
            <div className="relative mt-2">
              <select
                id="order-category"
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value);
                  if (errors.category) {
                    setErrors((prev) => ({ ...prev, category: undefined }));
                  }
                }}
                className="min-h-[46px] w-full appearance-none rounded-2xl border border-[#E5E7EB] bg-white py-2.5 pl-4 pr-10 text-sm font-medium text-[#111827] focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/15"
              >
                {ORDER_CATEGORIES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <span
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs text-[#4B5563]"
                aria-hidden="true"
              >
                ↓
              </span>
            </div>
            {errors.category && (
              <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                {errors.category}
              </p>
            )}
          </div>

          {/* Target Deadline */}
          <div>
            <label
              htmlFor="order-deadline"
              className="block text-xs font-bold text-[#111827]"
            >
              Target Deadline
            </label>
            <input
              id="order-deadline"
              type="text"
              value={deadline}
              onChange={(event) => {
                setDeadline(event.target.value);
                if (errors.deadline) {
                  setErrors((prev) => ({ ...prev, deadline: undefined }));
                }
              }}
              placeholder="Contoh: Jumat, 29 Des jam 18.00 WIB"
              className="mt-2 min-h-[46px] w-full rounded-2xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/15"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {DEADLINE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setDeadline(preset);
                    if (errors.deadline) {
                      setErrors((prev) => ({ ...prev, deadline: undefined }));
                    }
                  }}
                  className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                    deadline === preset
                      ? 'border-[#0F4C5C] bg-[#0F4C5C] text-white'
                      : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#0F4C5C]'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
            {errors.deadline && (
              <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                {errors.deadline}
              </p>
            )}
          </div>

          {/* Catatan Singkat */}
          <div>
            <label
              htmlFor="order-notes"
              className="block text-xs font-bold text-[#111827]"
            >
              Catatan Singkat
            </label>
            <textarea
              id="order-notes"
              rows={3}
              value={notes}
              onChange={(event) => {
                setNotes(event.target.value);
                if (errors.notes) {
                  setErrors((prev) => ({ ...prev, notes: undefined }));
                }
              }}
              placeholder="Tuliskan topik, jumlah halaman/slide, atau fitur website yang dibutuhkan..."
              className="mt-2 w-full resize-none rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/15"
            />
            {errors.notes && (
              <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                {errors.notes}
              </p>
            )}
          </div>

          {/* Live Message Preview */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
            <div className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2">
              <span className="font-mono text-[11px] font-semibold text-[#0F4C5C]">
                Pratinjau Pesan WhatsApp
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="text-[11px] font-bold text-[#0F4C5C] hover:underline"
              >
                {copied ? 'Tersalin' : 'Salin Format'}
              </button>
            </div>
            <pre
              data-testid="order-preview"
              className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#374151]"
            >
              {formattedMessage}
            </pre>
          </div>

          {/* Submit Action */}
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-bold text-[#374151] transition-colors hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FDE047] px-6 py-2.5 text-sm font-extrabold text-[#0F4C5C] transition-colors hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
            >
              <span>Kirim ke WhatsApp Sekarang</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
