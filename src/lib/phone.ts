/** Telefones brasileiros: DDD (2 dígitos) + 8 dígitos (fixo) ou 9 dígitos começando em 9 (celular). */

export function onlyDigits(value: string) {
  return value.replace(/\D/g, '');
}

/** Máscara progressiva: (48) 99999-9999 ou (48) 3333-3333. Ignora o +55 digitado no início. */
export function formatBrazilianPhone(value: string) {
  let digits = onlyDigits(value);
  if (digits.length > 11 && digits.startsWith('55')) digits = digits.slice(2);
  digits = digits.slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  if (rest.length <= 4) return `(${ddd}) ${rest}`;
  const split = rest.length === 9 ? 5 : 4;
  return `(${ddd}) ${rest.slice(0, split)}-${rest.slice(split)}`;
}

export function isValidBrazilianPhone(value: string) {
  let digits = onlyDigits(value);
  if (digits.length > 11 && digits.startsWith('55')) digits = digits.slice(2);
  if (digits.length !== 10 && digits.length !== 11) return false;
  const ddd = Number(digits.slice(0, 2));
  if (ddd < 11 || ddd > 99 || digits[1] === '0') return false;
  if (digits.length === 11 && digits[2] !== '9') return false;
  if (digits.length === 10 && !/[2-5]/.test(digits[2] ?? '')) return false;
  return true;
}
