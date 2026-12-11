# Technology: next-intl review

Code that uses next-intl 4 is defective when:
- an async Server Component calls `useTranslations`, or a Client Component reads messages outside a `NextIntlClientProvider`;
- a localized route imports `Link` from `next/link`, or `redirect`, `usePathname` or `useRouter` from `next/navigation`, instead of the ones from `createNavigation(routing)`;
- the locale segment is used without checking it against `routing.locales`, or an unknown locale does not end in `notFound()`;
- a statically rendered page or layout under the locale segment calls next-intl before `setRequestLocale(locale)`, or `generateStaticParams` leaves out a locale;
- a message breaks ICU MessageFormat syntax, or a plural or select has no `other` branch;
- markup in a message is injected with `dangerouslySetInnerHTML` instead of rendered with `t.rich`.
