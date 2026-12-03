import React, { useState } from 'react';
import { Award, Loader2 } from 'lucide-react';
import { issueCertificate, fetchCertificateDocument } from '../api/certificates';

/**
 * Opens the ownership certificate for a paid purchase in a new tab, where it can be printed or
 * saved as PDF. The first click issues it; later clicks open the same certificate.
 */
export default function CertificateButton({ investmentId }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const open = async () => {
    setError('');
    setBusy(true);
    // Opened before the requests, while the click still counts as a user gesture — opened after
    // an await, a popup blocker would swallow it.
    const tab = window.open('', '_blank');
    try {
      const certificate = await issueCertificate(investmentId);
      const response = await fetchCertificateDocument(certificate.id);
      const url = URL.createObjectURL(await response.blob());
      if (tab) tab.location.href = url;
      else window.location.href = url;
    } catch (err) {
      tab?.close();
      setError(
        err?.status === 409
          ? 'Свидетельство выдаётся после подтверждения личности и оплаты.'
          : err?.message || 'Не удалось открыть свидетельство. Попробуйте ещё раз.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-[#A38D6D]/30 bg-[#A38D6D]/5 px-3 py-2 text-xs text-gray-700">
      <span className="flex-1 min-w-[180px]">
        <b className="text-gray-900">Свидетельство о владении</b> — документ с QR-кодом: распечатайте или
        сохраните в PDF, подлинность проверяется по коду.
      </span>
      <button
        type="button"
        onClick={open}
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-lg bg-[#A38D6D] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white hover:bg-[#8f7a5c] disabled:opacity-50 cursor-pointer"
      >
        {busy ? <Loader2 size={12} className="animate-spin" /> : <Award size={12} />}
        Открыть
      </button>
      {error && <span className="w-full text-rose-600">{error}</span>}
    </div>
  );
}
