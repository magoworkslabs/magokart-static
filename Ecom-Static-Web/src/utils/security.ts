import { SECURITY_CONFIG } from '../constants/security.constants';
import type { ContactFormErrors, ContactFormState } from '../types/site.types';

/**
 * Strips ASCII control characters and collapses excessive whitespace
 * to ensure safe plain-text handling without mutating visible intent.
 */
export function sanitizeText(value: string, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }

  let cleaned = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    const isControlChar = (code >= 0 && code <= 31 && code !== 10 && code !== 13) || code === 127;
    if (!isControlChar) {
      cleaned += value[i];
    }
  }

  return cleaned.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

/**
 * Allowlists safe URL protocols to eliminate javascript:, data:, or vbscript: links.
 */
export function getSafeHref(rawHref: string, fallback = '#top'): string {
  if (typeof rawHref !== 'string' || rawHref.trim().length === 0) {
    return fallback;
  }

  const trimmed = rawHref.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('/')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (SECURITY_CONFIG.allowedProtocols.includes(parsed.protocol)) {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

/**
 * Validates and returns inline errors for the contact inquiry form.
 */
export function validateContactForm(values: ContactFormState): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const { limits, errorMessages, emailRegex } = SECURITY_CONFIG;

  const cleanName = sanitizeText(values.name, limits.nameMax);
  const cleanEmail = sanitizeText(values.email, limits.emailMax);
  const cleanBusiness = sanitizeText(values.businessType, limits.businessTypeMax);
  const cleanMessage = sanitizeText(values.message, limits.messageMax);

  if (cleanName.length === 0) {
    errors.name = errorMessages.nameRequired;
  } else if (cleanName.length < limits.nameMin) {
    errors.name = errorMessages.nameLength;
  }

  if (cleanEmail.length === 0 || !emailRegex.test(cleanEmail)) {
    errors.email = errorMessages.emailRequired;
  }

  if (cleanBusiness.length === 0) {
    errors.businessType = errorMessages.businessRequired;
  }

  if (cleanMessage.length === 0) {
    errors.message = errorMessages.messageRequired;
  } else if (cleanMessage.length < limits.messageMin) {
    errors.message = errorMessages.messageLength;
  }

  return errors;
}

/**
 * Constructs a properly URL-encoded mailto: link from validated form values.
 */
export function buildSafeMailtoUrl(toEmail: string, values: ContactFormState): string {
  const { limits } = SECURITY_CONFIG;
  const safeName = sanitizeText(values.name, limits.nameMax);
  const safeEmail = sanitizeText(values.email, limits.emailMax);
  const safeBusiness = sanitizeText(values.businessType, limits.businessTypeMax);
  const safeMessage = sanitizeText(values.message, limits.messageMax);

  const subject = encodeURIComponent(`E-Commerce Platform Inquiry — ${safeBusiness || 'General'}`);
  const body = encodeURIComponent(
    `Name: ${safeName}\nEmail: ${safeEmail}\nBusiness Type: ${safeBusiness}\n\nProject Details:\n${safeMessage}`,
  );

  return getSafeHref(`mailto:${encodeURIComponent(toEmail)}?subject=${subject}&body=${body}`, `mailto:${toEmail}`);
}
