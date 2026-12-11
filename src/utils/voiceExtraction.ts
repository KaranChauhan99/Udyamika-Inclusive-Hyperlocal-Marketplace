import type {VoiceExtractionDraft} from '../types/failureRecovery';

/**
 * Extracts optional checkout details from a voice transcript without ever
 * auto-submitting or auto-saving financial records. Marks uncertain results
 * so the UI always requires user review or manual fallback.
 */
export function extractCheckoutDetailsFromSpeech(
  transcript: string,
  confidence?: number,
): VoiceExtractionDraft {
  const raw = transcript.trim();
  if (!raw) {
    return {rawTranscript: '', confident: false};
  }

  const phoneMatch = raw.match(/(?:\+91[\s-]?)?([6-9]\d{9})/);
  const hasUpi = /\b(upi|bhim|gpay|phonepe|paytm)\b/i.test(raw);
  const hasCod = /\b(cod|cash(?:\s+on\s+delivery)?)\b/i.test(raw);

  // Extract explicit "name is ..." or leading name before phone/address separator
  const explicitNameMatch = raw.match(/(?:name\s+is|i\s+am|this\s+is)\s+([a-zA-Z\s]{2,35})/i);
  const explicitAddressMatch = raw.match(/(?:address\s+is|at|near|village)\s+(.{4,80})$/i);

  let remainder = raw;
  if (phoneMatch) remainder = remainder.replace(phoneMatch[0], ' ');
  remainder = remainder
    .replace(/\b(upi|bhim|gpay|phonepe|paytm|cash on delivery|cod|cash)\b/gi, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  const customerName = explicitNameMatch?.[1]?.trim();
  const villageAddress =
    explicitAddressMatch?.[1]?.trim() ||
    (!customerName && remainder.length >= 4 ? remainder : undefined);

  const lowConfidence = typeof confidence === 'number' && confidence > 0 && confidence < 0.7;
  const extractedAny = Boolean(phoneMatch || customerName || villageAddress || hasUpi || hasCod);

  return {
    rawTranscript: raw,
    customerName,
    customerPhone: phoneMatch?.[1],
    villageAddress,
    paymentMethod: hasCod ? 'cod' : hasUpi ? 'upi' : undefined,
    confident: extractedAny && !lowConfidence,
  };
}
