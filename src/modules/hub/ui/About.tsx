import { getTranslations, type Locale } from '@modules/i18n';
import { Section } from '@shared/ui/Section';

export function About({ locale }: { locale: Locale }) {
  const t = getTranslations(locale);

  return (
    <Section id="about" eyebrow={t('about.eyebrow')} title={t('about.title')}>
      <div className="flex max-w-prose flex-col gap-4 text-lg text-pretty">
        <p>{t('about.body')}</p>
        <p>{t('about.personal')}</p>
      </div>
    </Section>
  );
}
