import { ButtonLink } from '@/components/ui/ButtonLink';

export default function NotFound() {
  return (
    <section className="container not-found" aria-labelledby="not-found-title">
      <h1 id="not-found-title">Esta página não existe.</h1>
      <p className="lead">O endereço pode ter mudado. Os ambientes que vestimos continuam aqui.</p>
      <div className="actions">
        <ButtonLink href="/">Voltar ao início</ButtonLink>
        <ButtonLink href="/projetos/" variant="secondary">
          Ver projetos
        </ButtonLink>
      </div>
    </section>
  );
}
