import { homeContent } from '@/content/home';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/config/site';
import { CurtainReveal } from '@/components/motion/CurtainReveal';
import { HomeHero } from '@/components/sections/HomeHero';
import { HomeHistory } from '@/components/sections/HomeHistory';
import { HomeStructure } from '@/components/sections/HomeStructure';
import { HomeJourneys } from '@/components/sections/HomeJourneys';
import { HomePortfolio } from '@/components/sections/HomePortfolio';
import { HomeLocation } from '@/components/sections/HomeLocation';
import { ClosingJourneys } from '@/components/sections/ClosingJourneys';

export const metadata = pageMetadata({ description: site.description, path: '/' });

export default function HomePage() {
  const { closing } = homeContent;
  return (
    <>
      {/* Fora das seções: ao recarregar no meio da página, a cortina cobre tudo, não só a abertura. */}
      <CurtainReveal />
      <HomeHero />
      <HomeHistory />
      <HomeStructure />
      <HomeJourneys />
      <HomePortfolio />
      <HomeLocation />
      <ClosingJourneys
        id="closing-title"
        title={closing.title}
        text={closing.text}
        quote={{ label: closing.quote.label, journey: 'orcamento', audience: 'Para sua casa' }}
        partner={{
          label: closing.partner.label,
          href: closing.partner.href,
          audience: 'Para sua empresa',
        }}
      />
    </>
  );
}
