import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { localize } from '@/content/localize';
import type { Timeline } from '@/content/schemas/timelineSchema';
import { countMonths } from '@/modules/career/countMonths';
import { getCompanyPeriod } from '@/modules/career/getCompanyPeriod';
import { Badges } from '@/shared/components/Badges';

type CompanyRolesProps = {
  company: Timeline['career'][number];
};

/** A company, the time in it, and every role Steven has had there joined by one line. */
export function CompanyRoles({ company }: CompanyRolesProps) {
  const t = useTranslations('career');
  const format = useFormatter();
  const locale = useLocale();
  const companyPeriod = getCompanyPeriod(company.roles);

  /** The page is static: "today" is the day of the last build */
  function formatDuration(start: string, end: string | null): string {
    const currentMonth = new Date().toISOString().slice(0, 7);
    const total = countMonths(start, end ?? currentMonth);
    const years = Math.floor(total / 12);
    const months = total % 12;
    const parts = [years > 0 && t('years', { years }), months > 0 && t('months', { months })];

    return format.list(parts.filter((part) => part !== false));
  }

  function formatMonth(month: string): string {
    return format.dateTime(new Date(`${month}-01T00:00:00Z`), { month: 'long', year: 'numeric', timeZone: 'UTC' });
  }

  return (
    <article>
      <header className="grid items-baseline gap-x-8 gap-y-1 desktop:grid-cols-[1fr_auto]">
        <h3 className="text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)]">{company.organization}</h3>
        <p className="text-lg font-medium">{formatDuration(companyPeriod.start, companyPeriod.end)}</p>
        <p className="text-text-muted desktop:col-span-full">{localize(company.place, locale)}</p>
      </header>
      <div className="relative mt-6 pl-9">
        <span aria-hidden className="absolute top-2.5 bottom-2 left-1.5 w-0.5 bg-border-strong" />
        <span aria-hidden data-career-line className="absolute top-2.5 bottom-2 left-1.5 w-0.5 origin-top bg-accent" />
        <ol className="grid gap-[clamp(2.25rem,4vw,3.25rem)]">
          {company.roles.map((role) => (
            <li key={role.start} className="relative">
              <span
                aria-hidden
                className="absolute top-1.5 -left-9 size-3.5 rounded-full border-2 border-border-strong bg-(--blue-hour)"
              />
              <span
                aria-hidden
                data-career-light
                className="absolute top-1.5 -left-9 size-3.5 rounded-full bg-accent"
              />
              <h4 className="text-[1.375rem] leading-tight tracking-[-0.02em]">{localize(role.title, locale)}</h4>
              <p className="mt-1 font-medium text-accent">
                {t('period', { start: formatMonth(role.start), end: role.end ? formatMonth(role.end) : t('today') })},{' '}
                {formatDuration(role.start, role.end)}
              </p>
              <p className="mt-3 max-w-[54ch] text-lg leading-normal">{localize(role.summary, locale)}</p>
              <ul className="mt-3 grid max-w-[58ch] gap-1.5 text-text/85">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight.en}
                    className="relative pl-5 before:absolute before:top-[0.76em] before:left-0 before:h-0.5 before:w-2 before:bg-border-strong"
                  >
                    {localize(highlight, locale)}
                  </li>
                ))}
              </ul>
              {role.tools.length > 0 && (
                <div className="mt-4">
                  <Badges names={role.tools} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
