import { useLocale } from 'next-intl';
import { localize } from '@/content/localize';
import type { Hero } from '@/content/schemas/heroSchema';
import styles from '@/modules/hero/components/Hero.module.css';

type HeroCaptionsProps = {
  stops: Hero['stops'];
};

/** One text per stop of the camera. Below the scene when nothing moves. */
export function HeroCaptions({ stops }: HeroCaptionsProps) {
  const locale = useLocale();

  return (
    <div data-hero-captions className={`${styles.captions} page-gutter`}>
      {stops.map((stop) => (
        <article key={stop.id} data-hero-caption={stop.id} className={styles.caption}>
          <h2>{localize(stop.title, locale)}</h2>
          <p>{localize(stop.subtitle, locale)}</p>
          <ul>
            {stop.points.map((point) => (
              <li key={point.label.en}>
                <b>{localize(point.label, locale)}:</b> {localize(point.text, locale)}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
