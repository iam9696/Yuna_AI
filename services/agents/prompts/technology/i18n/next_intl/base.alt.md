# Technology: next-intl

Constraints for messages and localized routes using next-intl 4 with the Next.js App Router:
- Async Server Components get their messages through `await getTranslations()`; Client Components get them through `useTranslations`, inside a `NextIntlClientProvider`.
- `Link`, `redirect`, `usePathname` and `useRouter` for internal navigation come from `createNavigation(routing)`; the versions in `next/link` and `next/navigation` are not used.
- The value of the locale segment (`[locale]`) is matched against `routing.locales`, and one that is not there leads to `notFound()`.
- Each statically rendered page or layout under the locale segment calls `setRequestLocale(locale)` ahead of any next-intl call, and the layout's `generateStaticParams` returns all the locales.
- Message text follows ICU MessageFormat: an argument is `{name}`, a plural is `{count, plural, one {# file} other {# files}}` and a select is `{value, select, … other {…}}`, and `#` stands for the number within a plural; no plural or select lacks its `other` branch.
- Markup in a message goes through `t.rich`, with one function per tag (`t.rich('key', { b: (chunks) => <b>{chunks}</b> })`); `dangerouslySetInnerHTML` is never used for it.
