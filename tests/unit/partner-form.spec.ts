import { expect, test } from '@playwright/test';
import {
  partnerSchema,
  partnerWhatsappHref,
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

test('leva o cadastro inteiro para o WhatsApp da empresa', () => {
  const url = new URL(partnerWhatsappHref({ ...valid, empresa: 'Cortinas & Cia #1 50%' }));
  expect(url.origin + url.pathname).toBe('https://wa.me/5548996346051');
  expect(url.searchParams.get('text')).toBe(
    [
      'Olá! Vim pelo site e gostaria de saber mais informações sobre o modelo de fornecimento de cortinas sob medida para empresas do setor.',
      '',
      '*Empresa:* Cortinas & Cia #1 50%',
      '*Responsável:* Nome Exemplo',
      '*Cargo:* Proprietário(a) / Sócio(a)',
      '*WhatsApp:* (48) 99999-8888',
      '*Segmento:* Loja de decoração e interiores',
      '*Já comercializa cortinas de tecido:* Não, mas temos interesse',
      '*Instalação:* Equipe própria',
      '*Cidade ou região:* Criciúma e região',
    ].join('\n'),
  );
});

test('o texto de "Outro" só vai junto quando "Outro" está marcado', () => {
  const text = (v: Partial<PartnerFormValues>) =>
    new URL(partnerWhatsappHref({ ...valid, ...v })).searchParams.get('text');
  expect(text({ cargo: 'Outro', cargoOutro: 'Arquiteta' })).toContain('*Cargo:* Outro (Arquiteta)');
  expect(text({ cargo: 'Outro', cargoOutro: '' })).toContain('*Cargo:* Outro\n');
  expect(text({ cargoOutro: 'Arquiteta' })).not.toContain('Arquiteta');
});
