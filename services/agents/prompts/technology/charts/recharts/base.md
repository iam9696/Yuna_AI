# Technology: Recharts

Constraints for charts written with Recharts:
- Each chart gets `width` and `height`, or sits inside a `ResponsiveContainer` whose parent has a defined height.
- Each series and axis reads its values through `dataKey`, the name of a field of each item in `data` or a function of the item.
- `XAxis` is a category axis by default; an X axis over numeric or time values declares `type="number"`.
- A custom tooltip is passed to `Tooltip` through `content` and renders from the `active`, `payload` and `label` it receives.
