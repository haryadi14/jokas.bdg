import {
  DEFAULT_WA_MESSAGE,
  ProofCategory,
  ProofItem,
  WHATSAPP_NUMBER,
} from '../data/jokasData';

export interface OrderFormValues {
  category: string;
  deadline: string;
  notes: string;
}

export interface OrderFormErrors {
  category?: string;
  deadline?: string;
  notes?: string;
}

export function buildWhatsAppUrl(
  message: string = DEFAULT_WA_MESSAGE,
  phoneNumber: string = WHATSAPP_NUMBER,
): string {
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  const cleanMessage = message.trim() || DEFAULT_WA_MESSAGE;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(cleanMessage)}`;
}

export function buildServiceWhatsAppUrl(servicePrompt: string): string {
  return buildWhatsAppUrl(servicePrompt);
}

export function formatOrderMessage(values: OrderFormValues): string {
  const category = values.category.trim();
  const deadline = values.deadline.trim();
  const notes = values.notes.trim();

  const lines = [
    'Halo Admin JOKAS.BDG., saya ingin membuat pesanan baru:',
    '',
    `Kategori Layanan: ${category || '-'}`,
    `Target Deadline: ${deadline || '-'}`,
    `Catatan Singkat: ${notes || '-'}`,
    '',
    'Mohon info estimasi biaya dan ketersediaan slot. Terima kasih.',
  ];

  return lines.join('\n');
}

export function validateOrderForm(values: OrderFormValues): OrderFormErrors {
  const errors: OrderFormErrors = {};

  if (!values.category.trim()) {
    errors.category = 'Pilih salah satu kategori layanan.';
  }

  if (!values.deadline.trim()) {
    errors.deadline = 'Isi target deadline pengerjaan.';
  } else if (values.deadline.trim().length < 3) {
    errors.deadline = 'Tulis deadline lebih jelas (minimal 3 karakter).';
  }

  if (!values.notes.trim()) {
    errors.notes = 'Tuliskan gambaran singkat tugas atau project Anda.';
  } else if (values.notes.trim().length < 10) {
    errors.notes = 'Catatan singkat minimal 10 karakter agar admin mudah memberi estimasi.';
  }

  return errors;
}

export function hasFormErrors(errors: OrderFormErrors): boolean {
  return Boolean(errors.category || errors.deadline || errors.notes);
}

export function filterProofItems(
  items: ProofItem[],
  activeCategory: ProofCategory,
): ProofItem[] {
  if (activeCategory === 'Semua') {
    return items;
  }
  return items.filter((item) => item.category === activeCategory);
}
