import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  filterProofItems,
  formatOrderMessage,
  hasFormErrors,
  validateOrderForm,
} from './whatsapp';
import { proofs, WHATSAPP_NUMBER } from '../data/jokasData';

test('buildWhatsAppUrl targets 6285137270793 with encoded text', () => {
  const url = buildWhatsAppUrl('Halo JOKAS & tim!');
  assert.equal(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`), true);
  assert.equal(url.includes(encodeURIComponent('Halo JOKAS & tim!')), true);
});

test('formatOrderMessage includes category, deadline, and trimmed notes', () => {
  const msg = formatOrderMessage({
    category: '/02 Web Development',
    deadline: '  Besok malam  ',
    notes: '  Landing page UMKM kopi Bandung  ',
  });
  assert.equal(msg.includes('Kategori Layanan: /02 Web Development'), true);
  assert.equal(msg.includes('Target Deadline: Besok malam'), true);
  assert.equal(msg.includes('Catatan Singkat: Landing page UMKM kopi Bandung'), true);
});

test('validateOrderForm detects empty and too-short fields', () => {
  const emptyErrors = validateOrderForm({ category: '', deadline: '', notes: '' });
  assert.equal(hasFormErrors(emptyErrors), true);
  assert.ok(emptyErrors.category);
  assert.ok(emptyErrors.deadline);
  assert.ok(emptyErrors.notes);

  const shortErrors = validateOrderForm({
    category: '/01 Tugas Kuliah & Skripsi',
    deadline: 'OK',
    notes: 'pendek',
  });
  assert.equal(shortErrors.category, undefined);
  assert.ok(shortErrors.deadline);
  assert.ok(shortErrors.notes);
});

test('validateOrderForm passes valid input', () => {
  const errors = validateOrderForm({
    category: '/04 UI/UX Design',
    deadline: '3 Hari Lagi',
    notes: 'Desain Figma 8 halaman untuk tugas akhir aplikasi booking.',
  });
  assert.equal(hasFormErrors(errors), false);
});

test('filterProofItems filters accurately by category', () => {
  assert.equal(filterProofItems(proofs, 'Semua').length, 6);
  const paymentItems = filterProofItems(proofs, 'Payment');
  assert.equal(paymentItems.length, 2);
  assert.equal(
    paymentItems.every((item) => item.category === 'Payment'),
    true,
  );
  const chatItems = filterProofItems(proofs, 'Chat');
  assert.equal(chatItems.length, 2);
  assert.equal(
    chatItems.every((item) => item.category === 'Chat'),
    true,
  );
  const processItems = filterProofItems(proofs, 'Process');
  assert.equal(processItems.length, 2);
  assert.equal(
    processItems.every((item) => item.category === 'Process'),
    true,
  );
});
