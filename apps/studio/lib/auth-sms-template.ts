/** Config keys that store user-editable SMS body templates in GoTrue. */
export const SMS_TEMPLATE_CONFIG_KEYS = ['SMS_TEMPLATE', 'MFA_PHONE_TEMPLATE'] as const

/** Auth config property name for an SMS or MFA phone message template. */
export type SmsTemplateConfigKey = (typeof SMS_TEMPLATE_CONFIG_KEYS)[number]

/**
 * Converts literal `\n` sequences in SMS templates to real line breaks.
 *
 * Older Studio configs stored escaped newlines from single-line inputs. WebOTP
 * expects an actual newline after the OTP line.
 *
 * @param template - Raw template from auth config or form state.
 * @returns The template with escaped newlines replaced, or an empty string for nullish input.
 */
export function normalizeSmsTemplateNewlines(template: string | null | undefined): string {
  if (template == null || template === '') {
    return template ?? ''
  }

  return template.replace(/\\n/g, '\n')
}

/**
 * Normalizes SMS template fields in an auth config payload before persisting.
 *
 * @param payload - Auth config object being saved to the API.
 * @returns A shallow copy of the payload with SMS template fields normalized.
 */
export function normalizeSmsTemplateFieldsInPayload<T extends Record<string, unknown>>(
  payload: T
): T {
  const normalized: Record<string, unknown> = { ...payload }

  for (const key of SMS_TEMPLATE_CONFIG_KEYS) {
    const value = normalized[key]
    if (typeof value === 'string') {
      normalized[key] = normalizeSmsTemplateNewlines(value)
    }
  }

  return normalized as T
}
