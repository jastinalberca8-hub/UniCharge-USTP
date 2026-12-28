const STUDENT_ID_PATTERN = /^\d{10}$/;
const EMAIL_LOCAL_PATTERN =
  /^[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
const DOMAIN_LABEL_PATTERN = /^[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?$/i;
const DOMAIN_SUFFIX_PATTERN = /^(?:[A-Z]{2,}|xn--[A-Z0-9-]{2,})$/i;

const COMMON_PASSWORD_PARTS = [
  'password',
  'qwerty',
  'letmein',
  'welcome',
  'iloveyou',
  'abc123',
  '123456',
];

export function isValidStudentId(value: string): boolean {
  return STUDENT_ID_PATTERN.test(value);
}

export function isValidEmail(value: string): boolean {
  if (value.length > 254) return false;

  const atIndex = value.indexOf('@');
  if (atIndex <= 0 || atIndex !== value.lastIndexOf('@')) return false;

  const localPart = value.slice(0, atIndex);
  const domain = value.slice(atIndex + 1);
  if (localPart.length > 64 || !EMAIL_LOCAL_PATTERN.test(localPart)) return false;

  const labels = domain.split('.');
  if (labels.length < 2 || labels.some((label) => !DOMAIN_LABEL_PATTERN.test(label))) {
    return false;
  }

  return DOMAIN_SUFFIX_PATTERN.test(labels[labels.length - 1]);
}

export function getPasswordValidationError(password: string): string | null {
  if (password.length < 8) {
    return 'Password must be at least 8 characters.';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must include at least one uppercase letter.';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must include at least one lowercase letter.';
  }
  if (!/\d/.test(password)) {
    return 'Password must include at least one number.';
  }
  if (!/[^A-Za-z0-9\s]/.test(password)) {
    return 'Password must include at least one symbol.';
  }

  const normalizedPassword = password.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (COMMON_PASSWORD_PARTS.some((part) => normalizedPassword.includes(part))) {
    return 'Choose a less common password; avoid words like "password" or sequences like "123456".';
  }

  return null;
}
