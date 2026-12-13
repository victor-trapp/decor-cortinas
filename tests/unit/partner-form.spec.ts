import { expect, test } from '@playwright/test';
import {
  partnerSchema,
  submitPartnerApplication,
  type PartnerFormValues,
} from '../../src/lib/partner-form';

const valid: PartnerFormValues = {
  empresa: 'Loja Exemplo',
  responsavel: 'Nome Exemplo',
  cargo: 'Proprietário(a) / Sócio(a)',
  whatsapp: '(48) 99999-8888',
  segmento: 'Loja de decoração e interiores',
  comercializa: 'Não, mas temos interesse',
  instalacao: 'Equipe própria',
  cidade: 'Criciúma e região',
};

test('aceita um cadastro completo', () => {
  expect(partnerSchema.safeParse(valid).success).toBe(true);
});

test('explica cada campo obrigatório que falta', () => {
  const result = partnerSchema.safeParse({});
  expect(result.success).toBe(false);
  const messages = result.error?.issues.map((i) => i.message) ?? [];
  expect(messages).toContain('Informe o nome da empresa.');
  expect(messages).toContain('Escolha o seu cargo na empresa.');
  expect(messages).toContain('Informe a cidade ou região de atuação.');
});

test('recusa WhatsApp inválido com mensagem útil', () => {
  const result = partnerSchema.safeParse({ ...valid, whatsapp: '9999' });
  expect(result.error?.issues[0]?.message).toMatch(/DDD/);
});

test('recusa opção fora da lista do briefing', () => {
  expect(partnerSchema.safeParse({ ...valid, segmento: 'Outra coisa' }).success).toBe(false);
});

test('sem destino configurado, nada é enviado', async () => {
  expect(await submitPartnerApplication(valid, '')).toBe('not-configured');
});
