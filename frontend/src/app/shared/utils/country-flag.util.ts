const COUNTRY_CODE_ALIASES: Record<string, string> = {
  UK: 'GB',
};

/** Normalize an ISO 3166-1 alpha-2 country code for flag-icons CSS classes. */
export function normalizeCountryCode(code: string | null | undefined): string {
  const normalized = (code ?? '').trim().toUpperCase();
  if (!normalized) {
    return 'xx';
  }

  return COUNTRY_CODE_ALIASES[normalized] ?? normalized;
}

/** Country-specific flag-icons class (e.g. "fi-de"). Pair with base class "fi". */
export function countryFlagIconClass(code: string | null | undefined): string {
  const isoCode = normalizeCountryCode(code).toLowerCase();
  const suffix = /^[a-z]{2}$/.test(isoCode) ? isoCode : 'xx';
  return `fi-${suffix}`;
}

/** Full flag-icons class list (e.g. "fi fi-de"). */
export function countryFlagClasses(code: string | null | undefined): string {
  return `fi ${countryFlagIconClass(code)}`;
}
