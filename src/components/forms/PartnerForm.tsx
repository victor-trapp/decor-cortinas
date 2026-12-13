'use client';

import { useId, useState, type ReactNode } from 'react';
import { Controller, useForm, useWatch, type FieldError } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { site } from '@/config/site';
import { formatBrazilianPhone } from '@/lib/phone';
import {
  cargoOptions,
  comercializaOptions,
  instalacaoOptions,
  partnerSchema,
  segmentoOptions,
  submitPartnerApplication,
  type PartnerFormValues,
  type SubmitResult,
} from '@/lib/partner-form';

type FieldProps = {
  id: string;
  label: string;
  error?: FieldError;
  hint?: string;
  children: (describedBy: string | undefined) => ReactNode;
};

function Field({ id, label, error, hint, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = `${id}-error`;
  const describedBy = [hintId, error ? errorId : undefined].filter(Boolean).join(' ') || undefined;
  return (
    <div className="field-row">
      <label htmlFor={id} className="field-row__label">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="field-row__hint">
          {hint}
        </p>
      )}
      {children(describedBy)}
      <p id={errorId} className="field-row__error" role={error ? 'alert' : undefined}>
        {error?.message}
      </p>
    </div>
  );
}

type ChoiceGroupProps = {
  name: 'cargo' | 'segmento' | 'comercializa' | 'instalacao';
  legend: string;
  options: readonly string[];
  error?: FieldError;
  register: ReturnType<typeof useForm<PartnerFormValues>>['register'];
  children?: ReactNode;
};

function ChoiceGroup({ name, legend, options, error, register, children }: ChoiceGroupProps) {
  const errorId = `${name}-error`;
  return (
    <fieldset
      className="choice-group"
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="field-row__label">{legend}</legend>
      <div className="choice-group__options">
        {options.map((option) => (
          <label key={option} className="choice">
            <input type="radio" value={option} {...register(name)} />
            <span>{option}</span>
          </label>
        ))}
      </div>
      {children}
      <p id={errorId} className="field-row__error" role={error ? 'alert' : undefined}>
        {error?.message}
      </p>
    </fieldset>
  );
}

const messages: Record<SubmitResult, string> = {
  sent: 'Recebemos o cadastro da sua empresa. Obrigado pelo interesse na parceria DECOR.',
  error: 'Não foi possível enviar agora. Confira sua conexão e tente de novo em alguns minutos.',
  'not-configured': `Nada foi enviado: este formulário ainda não está conectado a um destino. Enquanto isso, fale com a DECOR pelo Instagram ${site.instagram.handle}.`,
};

export function PartnerForm() {
  const uid = useId();
  const [result, setResult] = useState<SubmitResult | null>(null);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    mode: 'onTouched',
    defaultValues: {
      empresa: '',
      responsavel: '',
      whatsapp: '',
      cidade: '',
      cargoOutro: '',
      segmentoOutro: '',
    },
  });

  const cargo = useWatch({ control, name: 'cargo' });
  const segmento = useWatch({ control, name: 'segmento' });

  const onSubmit = handleSubmit(async (values) => {
    setResult(null);
    const outcome = await submitPartnerApplication(values);
    setResult(outcome);
    if (outcome === 'sent') reset();
  });

  if (result === 'sent') {
    return (
      <div className="form-done" role="status">
        <p className="statement">{messages.sent}</p>
      </div>
    );
  }

  const id = (name: string) => `${uid}-${name}`;

  return (
    <form className="partner-form" noValidate onSubmit={onSubmit} aria-describedby={id('privacy')}>
      <fieldset className="form-group">
        <legend className="form-group__legend">Identificação e contato</legend>
        <Field id={id('empresa')} label="Nome da empresa" error={errors.empresa}>
          {(describedBy) => (
            <input
              id={id('empresa')}
              type="text"
              autoComplete="organization"
              aria-invalid={errors.empresa ? true : undefined}
              aria-describedby={describedBy}
              {...register('empresa')}
            />
          )}
        </Field>
        <Field id={id('responsavel')} label="Nome do responsável" error={errors.responsavel}>
          {(describedBy) => (
            <input
              id={id('responsavel')}
              type="text"
              autoComplete="name"
              aria-invalid={errors.responsavel ? true : undefined}
              aria-describedby={describedBy}
              {...register('responsavel')}
            />
          )}
        </Field>
        <ChoiceGroup
          name="cargo"
          legend="Qual é o seu cargo na empresa?"
          options={cargoOptions}
          error={errors.cargo}
          register={register}
        >
          {cargo === 'Outro' && (
            <Field id={id('cargoOutro')} label="Qual cargo? (opcional)" error={errors.cargoOutro}>
              {(describedBy) => (
                <input
                  id={id('cargoOutro')}
                  type="text"
                  autoComplete="organization-title"
                  aria-describedby={describedBy}
                  {...register('cargoOutro')}
                />
              )}
            </Field>
          )}
        </ChoiceGroup>
        <Field
          id={id('whatsapp')}
          label="WhatsApp para contato"
          hint="Com DDD, por exemplo (48) 99999-9999."
          error={errors.whatsapp}
        >
          {(describedBy) => (
            <Controller
              name="whatsapp"
              control={control}
              render={({ field }) => (
                <input
                  id={id('whatsapp')}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  aria-invalid={errors.whatsapp ? true : undefined}
                  aria-describedby={describedBy}
                  name={field.name}
                  ref={field.ref}
                  value={field.value}
                  onBlur={field.onBlur}
                  onChange={(event) => field.onChange(formatBrazilianPhone(event.target.value))}
                />
              )}
            />
          )}
        </Field>
      </fieldset>

      <fieldset className="form-group">
        <legend className="form-group__legend">Perfil da empresa</legend>
        <ChoiceGroup
          name="segmento"
          legend="Qual é o principal segmento da sua empresa?"
          options={segmentoOptions}
          error={errors.segmento}
          register={register}
        >
          {segmento === 'Outro' && (
            <Field
              id={id('segmentoOutro')}
              label="Qual segmento? (opcional)"
              error={errors.segmentoOutro}
            >
              {(describedBy) => (
                <input
                  id={id('segmentoOutro')}
                  type="text"
                  aria-describedby={describedBy}
                  {...register('segmentoOutro')}
                />
              )}
            </Field>
          )}
        </ChoiceGroup>
        <ChoiceGroup
          name="comercializa"
          legend="Sua empresa já comercializa cortinas de tecido?"
          options={comercializaOptions}
          error={errors.comercializa}
          register={register}
        />
        <ChoiceGroup
          name="instalacao"
          legend="Como sua empresa realiza a instalação dos produtos?"
          options={instalacaoOptions}
          error={errors.instalacao}
          register={register}
        />
        <Field
          id={id('cidade')}
          label="Em qual cidade ou região sua empresa atua?"
          error={errors.cidade}
        >
          {(describedBy) => (
            <input
              id={id('cidade')}
              type="text"
              autoComplete="address-level2"
              aria-invalid={errors.cidade ? true : undefined}
              aria-describedby={describedBy}
              {...register('cidade')}
            />
          )}
        </Field>
      </fieldset>

      <div className="partner-form__submit">
        <p id={id('privacy')} className="partner-form__privacy">
          {site.partnerForm.privacyNotice}
        </p>
        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          <span className="btn__label">{isSubmitting ? 'Enviando…' : 'Enviar cadastro'}</span>
          <ArrowRight
            className="btn__icon"
            data-direction="right"
            aria-hidden="true"
            strokeWidth={1.25}
          />
        </button>
        <p className="partner-form__status" role="status" aria-live="polite">
          {result ? messages[result] : ''}
          {result === 'not-configured' && (
            <>
              {' '}
              <a href={site.instagram.url} rel="noopener noreferrer" target="_blank">
                Abrir o Instagram
              </a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
