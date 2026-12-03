/**
 * Ownership certificates: a printable page per paid purchase, with a QR code anyone can scan to
 * check it against the platform's register.
 */
import { apiFetch } from './client';

/** POST /ownership-certificates/{investmentId} — issue (or return) the purchase's certificate. */
export async function issueCertificate(investmentId, { signal } = {}) {
  return apiFetch(`/ownership-certificates/${investmentId}`, { method: 'POST', signal });
}

/**
 * GET /ownership-certificates/{id}/document — the rendered certificate. `raw` keeps the Response so
 * it can be read as a blob: a plain link would drop the bearer token.
 */
export async function fetchCertificateDocument(id, { signal } = {}) {
  return apiFetch(`/ownership-certificates/${id}/document`, { raw: true, signal });
}
