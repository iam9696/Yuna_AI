# Technology: Recharts review

A chart written with Recharts is defective when:
- it has no `width` and `height` and no `ResponsiveContainer`, or its `ResponsiveContainer` sits in a parent with no defined height;
- a `dataKey` names a field that the items of `data` do not have;
- an X axis over numeric or time values keeps the default category type instead of `type="number"`;
- a custom tooltip is not passed through `content`, or ignores the `active`, `payload` and `label` it receives.
