import { expect, test } from '@playwright/test';
import { formatBrazilianPhone, isValidBrazilianPhone } from '../../src/lib/phone';

test.describe('formatBrazilianPhone', () => {
  test('formata celular com nove dígitos', () => {
    expect(formatBrazilianPhone('48999998888')).toBe('(48) 99999-8888');
  });

  test('formata fixo com oito dígitos', () => {
    expect(formatBrazilianPhone('4833334444')).toBe('(48) 3333-4444');
  });

  test('formata enquanto a pessoa digita', () => {
    expect(formatBrazilianPhone('4')).toBe('(4');
    expect(formatBrazilianPhone('489')).toBe('(48) 9');
    expect(formatBrazilianPhone('4899999')).toBe('(48) 9999-9');
  });

  test('ignora +55 e caracteres que não são dígitos', () => {
    expect(formatBrazilianPhone('+55 (48) 99999-8888')).toBe('(48) 99999-8888');
  });

  test('corta excesso de dígitos', () => {
    expect(formatBrazilianPhone('489999988887777')).toBe('(48) 99999-8888');
  });
});

test.describe('isValidBrazilianPhone', () => {
  for (const ok of ['(48) 99999-8888', '(11) 3333-4444', '+55 48 99999-8888', '(48) 3999-8888']) {
    test(`aceita ${ok}`, () => {
      expect(isValidBrazilianPhone(ok)).toBe(true);
    });
  }

  for (const bad of [
    '',
    '(48) 9999-888',
    '(01) 99999-8888',
    '(48) 89999-8888',
    '(48) 9999-8888',
    '(10) 3333-4444',
  ]) {
    test(`recusa "${bad}"`, () => {
      expect(isValidBrazilianPhone(bad)).toBe(false);
    });
  }
});
