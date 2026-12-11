# Capability: Internationalization review

Internationalized work is defective when:
- text shown to people is written in the code instead of coming from the message catalog;
- a plural form is chosen by comparing a count with one instead of by the plural categories of the locale;
- a date, time, number or currency is formatted with a fixed pattern instead of the data of the locale;
- a page declares no language, a locale is not identified by a BCP 47 tag, or a locale is supported that the input does not declare;
- a sentence is built by joining message fragments instead of being one message with named placeholders;
- the layout breaks when translated text grows, or keeps its direction for a right-to-left locale the input declares.
