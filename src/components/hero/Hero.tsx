import { HeroContent } from '@/src/components/hero/HeroContent';
import { HeroVisual } from '@/src/components/hero/HeroVisual';
import { Section } from '@/src/components/shared/Section';

export function Hero() {
  return (
    <Section
      id="hero"
      className="relative min-h-screen pt-0 pb-0 border-b md:min-h-auto border-border dark:border-border/70"
    >
      <div className="flex flex-col items-center py-4 justify-between gap-8 lg:gap-12 md:flex-row md:items-center">
        <HeroContent />
        <HeroVisual />
      </div>
    </Section>
  );
}
