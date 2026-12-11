# Technology: next-intl

Constraints for messages and localized routes with next-intl 4 on the Next.js App Router:
- An async Server Component reads messages with `await getTranslations()`; a Client Component reads them with `useTranslations` under a `NextIntlClientProvider`.
- Internal links, redirects and route reads use `Link`, `redirect`, `usePathname` and `useRouter` from `createNavigation(routing)`, not those of `next/link` and `next/navigation`.
- The locale segment (`[locale]`) is checked against `routing.locales`, and an unknown value ends in `notFound()`.
- A page or layout under the locale segment that renders statically calls `setRequestLocale(locale)` before any next-intl call, and the layout returns every locale from `generateStaticParams`.
- Messages use ICU MessageFormat: `{name}` for an argument, `{count, plural, one {# file} other {# files}}` and `{value, select, … other {…}}`, with `#` for the number inside a plural; every plural and select carries an `other` branch.
- Markup inside a message is rendered with `t.rich` and a function per tag (`t.rich('key', { b: (chunks) => <b>{chunks}</b> })`), never with `dangerouslySetInnerHTML`.
