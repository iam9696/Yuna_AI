# Technology: Recharts

Constraints for charts built with Recharts:
- A chart has its own `width` and `height`, or is wrapped in a `ResponsiveContainer` placed in a parent with a defined height.
- Series and axes take their values from `dataKey`: a field name present in every item of `data`, or a function of the item.
- By default `XAxis` treats values as categories; an X axis over numbers or times sets `type="number"`.
- A custom tooltip goes into `Tooltip` as `content` and draws from the `active`, `payload` and `label` it is given.
